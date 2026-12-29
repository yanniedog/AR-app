"""Reporting regression on three genuine released public App Explorer audits."""
from collections import Counter
from contextlib import redirect_stdout
from copy import deepcopy
import gzip
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from rate_evidence import log_bank_findings

HERE = Path(__file__).parent
FIXTURE = HERE / 'testdata/rate-payment-conflicts-51779738943-51787584721.json.gz'
EXPECTED = {
    '51779738943': ('78b2e90def38fcdf4454e97a778cf064c77285f68ff92d37115bec0159dc1bf6', 35, 11, 24),
    '51783798924': ('e86ee7edf9cc8dbf9f7d57655f0d9dbeaebcdf658cc246b515971cc0026a961c', 11, 11, 0),
    '51787584721': ('ff7308f03f097268fca1fcad4e3f4881882622e3c3945cc316f5047cd999ef64', 35, 11, 24),
}


class ActualPaymentConflictReporting(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        raw = gzip.decompress(FIXTURE.read_bytes())
        if hashlib.sha256(raw).hexdigest() != '543753dbe91cd52811d5c6e788c48357a38ec953a2b033e3ae331e252f9ee339':
            raise ValueError('Retained public audit projection digest changed')
        cls.reports = json.loads(raw)['reports']

    def test_exact_released_audits_preserve_raw_rank_and_retail_partition(self):
        self.assertEqual({x['source']['run'] for x in self.reports}, set(EXPECTED))
        for case in self.reports:
            rid = case['source']['run']
            digest, raw_count, unresolved, corroborated = EXPECTED[rid]
            with self.subTest(released_audit=rid):
                self.assertEqual(case['source']['sha256'], digest)
                banks = case['report']['banks']
                before = deepcopy(banks)
                raw_groups, payment_groups = Counter(), Counter()
                first = {}
                for bank in banks:
                    for issue in bank.get('differences', []):
                        key = bank['section'], bank['provider'], issue['state'], issue.get('paymentReason')
                        raw_groups[key] += 1
                        first.setdefault(key, tuple(issue.get(k) for k in ('published', 'payment', 'term')))
                        if issue['state'] == 'source_payment_conflict':
                            final = 'retail_payment_corroborated' if 'retailPaymentEvidence' in issue else issue['state']
                            payment_groups[(*key, final)] += 1
                expected_other = [(key, n, first[key]) for key, n in raw_groups.most_common(30)
                                  if key[2] != 'source_payment_conflict']
                buf = io.StringIO()
                with redirect_stdout(buf):
                    log_bank_findings(banks)
                logged = [json.loads(line) for line in buf.getvalue().splitlines()]
                self.assertEqual(banks, before)
                providers = {}
                for bank in banks:
                    key = bank['section'], bank['provider']
                    counts = bank.get('counts', {}) if bank['state'] == 'read' else {bank['state']: 1}
                    providers.setdefault(key, Counter()).update({name: n for name, n in counts.items()
                                                                 if n and name != 'value_present'})
                expected_provider = [{'section': key[0], 'provider': key[1], 'states': dict(counts)}
                                     for key, counts in sorted(providers.items(),
                                                                key=lambda x: -sum(x[1].values()))[:40] if counts]
                self.assertEqual([x for x in logged if 'states' in x], expected_provider)
                actual_other = [((x['section'], x['provider'], x['sourceState'], x.get('paymentReason')),
                                 x['rows'], tuple(x.get(k) for k in ('published', 'payment', 'term')))
                                for x in logged if 'rows' in x and x['sourceState'] != 'source_payment_conflict']
                self.assertEqual(actual_other, expected_other)
                observed = Counter()
                for x in logged:
                    if x.get('sourceState') == 'source_payment_conflict':
                        observed[(x['section'], x['provider'], x['sourceState'], x.get('paymentReason'), x['state'])] += x['rows']
                self.assertEqual(observed, payment_groups)
                self.assertEqual(sum(x.get('sourceState') == 'source_payment_conflict' for x in logged), len(payment_groups))
                self.assertEqual(sum(observed.values()), raw_count)
                self.assertEqual(sum(n for k, n in observed.items() if k[-1] == 'source_payment_conflict'), unresolved)
                self.assertEqual(sum(n for k, n in observed.items() if k[-1] == 'retail_payment_corroborated'), corroborated)
                self.assertEqual(sum(n for k, n in observed.items() if k[1] == 'BCU Bank' and k[-1] == 'source_payment_conflict'), 1)
                self.assertEqual(case['report']['bankRowStates']['source_payment_conflict'], unresolved)
                self.assertEqual(case['report']['bankRowStates'].get('retail_payment_corroborated', 0), corroborated)

    def test_summary_uses_actual_aggregate_with_explicit_evidence_scope(self):
        for case in self.reports:
            with self.subTest(released_audit=case['source']['run']), tempfile.TemporaryDirectory() as tmp:
                (Path(tmp) / 'rate-evidence.json').write_text(json.dumps(case['report']), encoding='utf-8')
                output = subprocess.check_output(['node', str(HERE / 'rate-summary.mjs'), tmp], timeout=20).decode()
                counts = ', '.join(f"{k.replace('_', ' ')} {v}" for k, v in case['report']['bankRowStates'].items())
                expected = 'Bank rate evidence within rate type and published term (CDR plus exact retail corroboration): ' + counts
                self.assertIn(expected, output.splitlines())
                self.assertNotIn('CDR values within rate type and published term:', output)

    def test_raw_rank_precedes_split_without_fabricating_mixed_evidence(self):
        # Observe the proven raw ranking input on the genuine released reports,
        # in a fresh interpreter so an existing parent profiler is untouched.
        result = subprocess.run(
            [sys.executable, '-E', '-B', str(Path(__file__).resolve()), '--observe-raw-rank'],
            check=True, capture_output=True, text=True, timeout=20,
        )
        actual = json.loads(result.stdout)
        self.assertEqual([x['run'] for x in actual], [x['source']['run'] for x in self.reports])
        for case, observation in zip(self.reports, actual):
            with self.subTest(released_audit=case['source']['run']):
                expected = Counter()
                for bank in case['report']['banks']:
                    for issue in bank.get('differences', []):
                        expected[(bank['section'], bank['provider'], issue['state'], issue.get('paymentReason'))] += 1
                # Counter.most_common resolves ties by insertion order.
                # Match the raw groups, not split final payment partitions.
                expected_items = [[list(key), count] for key, count in expected.items()]
                self.assertEqual(observation['rank_inputs'], [expected_items])


def _observe_raw_rank():
    """Child-process-only runtime observation of the exact genuine fixture."""
    if sys.getprofile() is not None:
        raise RuntimeError('Raw-rank observer requires a fresh unprofiled interpreter')
    ActualPaymentConflictReporting.setUpClass()
    observations = []
    for case in ActualPaymentConflictReporting.reports:
        rank_inputs = []

        def observe(frame, event, _arg):
            if (event == 'call' and frame.f_code is Counter.most_common.__code__
                    and frame.f_locals.get('n') == 30):
                rank_inputs.append(list(frame.f_locals['self'].items()))

        try:
            sys.setprofile(observe)
            with redirect_stdout(io.StringIO()):
                log_bank_findings(case['report']['banks'])
        finally:
            sys.setprofile(None)
        observations.append({'run': case['source']['run'], 'rank_inputs': rank_inputs})
    return observations


if __name__ == '__main__':
    if sys.argv[1:] != ['--observe-raw-rank']:
        raise SystemExit('Only the isolated raw-rank observer entrypoint is supported')
    print(json.dumps(_observe_raw_rank()))
