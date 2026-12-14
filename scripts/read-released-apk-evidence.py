"""Read bounded JSON evidence from an Actions artifact without extracting files."""
import hashlib
import io
import json
import sys
import zipfile
from collections import Counter

from rate_movement_observations import released_witnesses

MAX_ARCHIVE = 64 * 1024 * 1024
MAX_REPORT = 32 * 1024 * 1024


def main():
    raw = sys.stdin.buffer.read(MAX_ARCHIVE + 1)
    if len(raw) > MAX_ARCHIVE or 'sha256:' + hashlib.sha256(raw).hexdigest() != sys.argv[1]:
        raise ValueError('artifact digest mismatch')
    with zipfile.ZipFile(io.BytesIO(raw)) as archive:
        def report(name):
            matches = [member for member in archive.infolist() if member.filename == name]
            if len(matches) != 1 or matches[0].file_size > MAX_REPORT:
                raise ValueError('missing, duplicate or oversized report')
            with archive.open(matches[0]) as stream:
                return json.load(stream)

        if len(sys.argv) > 2 and sys.argv[2] == 'paired':
            member = archive.getinfo('comparison.json')
            if not 0 < member.file_size <= 1024 * 1024:
                raise ValueError('paired receipt size invalid')
            def unique(pairs):
                data = dict(pairs)
                if len(data) != len(pairs):
                    raise ValueError('duplicate receipt property')
                return data
            if sum(entry.filename == member.filename for entry in archive.infolist()) != 1:
                raise ValueError('ambiguous paired receipt')
            with archive.open(member) as stream:
                print(json.dumps(json.load(stream, object_pairs_hook=unique), allow_nan=False))
            return
        receipt = report('run.json')
        evidence = report('rate-evidence.json')
        movement_proof = None
        if len(sys.argv) > 2 and sys.argv[2] == 'released-movement':
            movement_proof = released_witnesses(evidence, report('report.json')['steps'],
                                                lambda slug: report('ui/' + slug + '.nodes.json'))
        summaries = ('rowStates', 'movementStates', 'bankProductStates', 'bankRowStates', 'retailStates')
        coverage = {key: evidence.get(key) for key in summaries}
        coverage['quoteStates'] = dict(Counter(quote.get('state', 'unknown') for quote in evidence.get('quotes', [])))
        coverage['retailPagesWithErrors'] = sum(bool(page.get('error')) for page in evidence.get('retail', []))
        coverage['retailPagesMissingProducts'] = sum(bool(page.get('missingProducts')) for page in evidence.get('retail', []))
        stages_complete = (not evidence.get('error') and not evidence.get('bankError') and
                           all(isinstance(coverage[key], dict) for key in summaries) and
                           all(evidence.get(key) for key in ('banks', 'retail', 'quotes', 'sectionCoverage')))
        print(json.dumps(dict(receipt=receipt, evidence={
            'stagesComplete': bool(stages_complete),
            'movementProof': movement_proof,
            'coverage': coverage,
            'outcome': evidence.get('outcome'),
            'source': {key: evidence.get('source', {}).get(key) for key in ('sha256', 'tag')},
            'captureBinding': evidence.get('captureBinding'),
            'completeCheckpoints': bool(evidence.get('checkpoints')) and all(
                check.get('errors') == [] and bool(check.get('rows')) for check in evidence['checkpoints'])
                and ('marketLaunch' not in evidence or (
                    evidence['marketLaunch'].get('errors') == [] and
                    evidence['marketLaunch'].get('observedHeaders') == ['Market'] and
                    evidence['marketLaunch'].get('missingActions') == [])),
        })))


if __name__ == '__main__':
    main()
