import { observedBehaviourWindow } from '../src/data/observedBankBehaviour';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { core, details, manifest } from '../test-support/selected-rate/28.json';
import { rankBankBehaviour } from '../src/data/bankBehaviourRanking';
import { filterBankInsightsForSuitability, normalizeBankInsightsPayload } from '../src/data/bankInsights';
import type { BankInsightsPayload } from '../src/data/bankInsightsTypes';
import type { RbaCalendar } from '../src/data/rbaCalendar';
import { selectMandatoryEligibility } from '../src/data/mandatoryEligibility';
import { hasMandatoryRequirements, installMandatoryEligibility } from '../src/data/eligibilityGate';
import { EMPTY_PROFILE } from '../src/data/profile';
import { visibleAccountRows } from '../src/data/format';
import type { CorePayload, DetailsPayload, SectionKey } from '../src/types';
import { currentBehaviourMatchCount, helpfulBehaviourDirection } from '../src/data/customerBankBehaviour';

function retained<T>(key: 'bank_history' | 'rba_calendar'): T {
  const bytes = readFileSync(join(__dirname, '../test-support/selected-rate', '28-' + key.replace('_', '-') + '.json.gz'));
  expect(bytes.length).toBe(manifest.files[key].bytes);
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(manifest.files[key].sha256);
  return JSON.parse(gunzipSync(bytes).toString());
}
const actual = normalizeBankInsightsPayload(retained<BankInsightsPayload>('bank_history'))!;
const calendar = retained<RbaCalendar>('rba_calendar');
const sections: SectionKey[] = ['Mortgage','Savings','TD'];

describe('customer bank behaviour on the retained markerless November 2026 edition', () => {
  test('real markerless source refuses unsupported RBA response ranks and only plots explicit event records', () => {
    expect(retained<BankInsightsPayload>('bank_history').eventLedgerComplete).toBeUndefined();
    expect(actual.eventLedgerComplete).toBe(false);
    for (const section of sections) {
      expect(rankBankBehaviour(actual,calendar,section,'hike')).toEqual([]);
      expect(rankBankBehaviour(actual,calendar,section,'cut')).toEqual([]);
      const observed = observedBehaviourWindow(actual,calendar,section,'hike')!;
      expect(observed.decision).toBe('2026-11-03');
      expect(observed.through).toBe('2026-11-28');
      expect(observed.events.length).toBeGreaterThan(0);
      expect(observed.providers).toBe(new Set(observed.events.map(e=>e.provider)).size);
      expect(observed.providers).toBeLessThanOrEqual(Object.values(actual.banks).filter(s=>s[section]!=null).length);
      for (const event of observed.events) {
        const original=actual.events.filter(e=>e.provider===event.provider && e.date===event.date && e.section===section);
        expect(original).toHaveLength(1);
        expect(event.avg_bps).toBe(original[0].avg_bps);
        expect(event.benefit).toBe((section==='Mortgage'?-1:1)*original[0].avg_bps);
        expect(event.days).toBeGreaterThanOrEqual(0);
        expect(event.days).toBeLessThanOrEqual(observed.days);
      }
      const cut=observedBehaviourWindow(actual,calendar,section,'cut');
      expect(cut?.events).toEqual([]);
    }
    expect(helpfulBehaviourDirection('Mortgage')).toBe('cut');
    expect(helpfulBehaviourDirection('Savings')).toBe('hike');
    expect(helpfulBehaviourDirection('TD')).toBe('hike');
  });
  test('actual retained rates prove current requirement matches are not historical offer matches', () => {
    // This selected-rate fixture is a genuine four-row TD excerpt, not a full
    // catalogue or population. The two observed monthly rows share one product.
    const edition = core as unknown as CorePayload;
    const lookup = (details as unknown as DetailsPayload).products;
    const rows = edition.sections.TD.rates;
    expect(rows).toHaveLength(4);
    const monthly = rows.filter(row => row.interest_payment === 'monthly');
    expect(monthly).toHaveLength(2);
    expect(new Set(monthly.map(row => row.product_key)).size).toBe(1);
    try {
      installMandatoryEligibility(selectMandatoryEligibility(edition, EMPTY_PROFILE, lookup));
      expect(hasMandatoryRequirements()).toBe(false);
      expect(filterBankInsightsForSuitability(actual, edition, true, lookup)).toEqual(actual);
      // Select a genuine published payment option, not a manufactured offer.
      installMandatoryEligibility(selectMandatoryEligibility(edition, { ...EMPTY_PROFILE, interestPayments: ['monthly'] }, lookup));
      expect(hasMandatoryRequirements()).toBe(true);
      expect(visibleAccountRows(rows, true, lookup)).toEqual(monthly);
      expect(currentBehaviourMatchCount(rows, true, lookup, true)).toBe(1);
      expect(currentBehaviourMatchCount(rows, true, lookup, false)).toBeNull();
      const standard = visibleAccountRows(rows, false, lookup);
      expect(standard.every(row => monthly.includes(row))).toBe(true);
      expect(currentBehaviourMatchCount(rows, false, lookup, true)).toBe(new Set(standard.map(row => row.product_key)).size);
      const matchedHistory = filterBankInsightsForSuitability(actual, edition, true, lookup);
      expect(matchedHistory).not.toBeNull();
      expect(matchedHistory).not.toEqual(actual);
      expect(matchedHistory!.events).toEqual([]);
      const matchedPairs=Object.entries(matchedHistory!.banks).flatMap(([provider,sections])=>Object.keys(sections).map(section=>[provider,section]));
      expect(matchedPairs).toEqual([[monthly[0].provider,'TD']]);
      const matchSeries=matchedHistory!.banks[monthly[0].provider]?.TD;
      expect(matchSeries?.count.filter(value=>value!==null)).toEqual([monthly.length]);
      expect(rankBankBehaviour(matchedHistory!, calendar, 'TD', 'hike')).toEqual([]);
      // An exact empty section of this retained excerpt is not a complete
      // catalogue; no bank eligibility or production absence is inferred.
      expect(visibleAccountRows(edition.sections.Mortgage.rates, true, lookup)).toEqual([]);
      expect(currentBehaviourMatchCount(edition.sections.Mortgage.rates, true, lookup, true)).toBe(0);
    } finally {
      installMandatoryEligibility(selectMandatoryEligibility(edition, EMPTY_PROFILE, lookup));
    }
  });

});
