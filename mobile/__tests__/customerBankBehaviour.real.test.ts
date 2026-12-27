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
import { currentBehaviourMatchCount, buildCustomerBehaviourPanel, customerBehaviourAmount, customerBehaviourPlot, helpfulBehaviourDirection, selectBehaviourPlotPoint } from '../src/data/customerBankBehaviour';

function retained<T>(key: 'bank_history' | 'rba_calendar'): T {
  const bytes = readFileSync(join(__dirname, '../test-support/selected-rate', '28-' + key.replace('_', '-') + '.json.gz'));
  expect(bytes.length).toBe(manifest.files[key].bytes);
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(manifest.files[key].sha256);
  return JSON.parse(gunzipSync(bytes).toString());
}
const actual = normalizeBankInsightsPayload(retained<BankInsightsPayload>('bank_history'))!;
const calendar = retained<RbaCalendar>('rba_calendar');
const categories: readonly [SectionKey, number, number][] = [['Mortgage', 78, 73], ['Savings', 82, 57], ['TD', 75, 37]];

describe('customer bank behaviour on the retained exact November 2026 edition', () => {
  for (const [section, observed, timed] of categories) {
    test(section + ' represents all observed lenders and never assigns a delay to an unknown response', () => {
      const rows = rankBankBehaviour(actual, calendar, section, 'hike');
      const total = Object.values(actual.banks).filter(s => s[section] != null).length;
      const model = buildCustomerBehaviourPanel(rows, total, section, 'hike');
      expect(rows).toHaveLength(observed);
      expect(model.comparable).toHaveLength(observed);
      expect(model.eligibleDates).toEqual(['2026-11-03']);
      expect(model.through).toBe('2026-11-28');
      expect(model.windowDays).toBe(25);
      expect(model.untimed).toBe(observed - timed);
      expect(model.missing + model.limited.length + model.comparable.length).toBe(total);
      expect(model.max - model.min).toBeGreaterThan(100);
      expect(model.helpful).toBe(section !== 'Mortgage');
      const plot = customerBehaviourPlot(model, 280);
      expect(plot.points.flatMap(point => point.rows.map(row => row.provider)).sort()).toEqual(rows.map(row => row.provider).sort());
      expect(plot.points.reduce((n, point) => n + (point.delay == null ? point.rows.length : 0), 0)).toBe(model.untimed);
      for (const point of plot.points) {
        expect(point.x).toBeGreaterThanOrEqual(plot.left);
        expect(point.x).toBeLessThanOrEqual(plot.right);
        if (point.delay == null) expect(point.y).toBe(plot.rail);
        else { expect(point.y).toBeGreaterThanOrEqual(plot.top); expect(point.y).toBeLessThanOrEqual(plot.bottom); }
      }
      const cluster = plot.points.find(p => p.rows.length > 1)!;
      expect(cluster).toBeDefined();
      const first = selectBehaviourPlotPoint(plot, cluster.x, cluster.y, null);
      expect(first).toBe(cluster.rows[0].provider);
      expect(selectBehaviourPlotPoint(plot, cluster.x, cluster.y, first)).toBe(cluster.rows[1].provider);
      expect(selectBehaviourPlotPoint(plot, -100, -100, first)).toBe(first);
      // The original October gap stays excluded; no invented cut-period observations.
      const cuts = rankBankBehaviour(actual, calendar, section, 'cut');
      expect(cuts).toEqual([]);
      expect(buildCustomerBehaviourPanel(cuts, total, section, 'cut').points).toEqual([]);
    });
  }
  test('actual positive and opposite changes retain direction-specific customer meaning', () => {
    const border = rankBankBehaviour(actual, calendar, 'Mortgage', 'hike').find(r => r.provider === 'Border Bank')!;
    expect(border.percent).toBe(113);
    expect(border.days).toBe(0);
    const first = rankBankBehaviour(actual, calendar, 'Mortgage', 'hike').find(r => r.provider === 'Bank First')!;
    expect([first.days, first.percent]).toEqual([22, 42]);
    expect(customerBehaviourAmount('Mortgage', 'hike', border.percent)).toBe(-113);
    expect(helpfulBehaviourDirection('Mortgage')).toBe('cut');
    expect(helpfulBehaviourDirection('Savings')).toBe('hike');
    expect(helpfulBehaviourDirection('TD')).toBe('hike');
    const rows = rankBankBehaviour(actual, calendar, 'TD', 'hike');
    const anz = rows.find(r => r.provider === 'ANZ')!;
    expect([anz.days, anz.percent, anz.responses, anz.amount]).toEqual([null, 0, 0, 'No material change']);

    const opposite = rows.find(r => r.percent < 0)!;
    expect(opposite).toBeDefined();
    const panel = buildCustomerBehaviourPanel(rows, rows.length, 'TD', 'hike');
    expect(panel.points.find(p => p.row.provider === opposite.provider)).toMatchObject({ amount: opposite.percent, delay: null });
    const sameObservedAmount = border.percent;
    // Check direction transforms on the actual observed amount, not an invented cut observation.
    expect(customerBehaviourAmount('Mortgage', 'cut', sameObservedAmount)).toBe(sameObservedAmount);
    expect(customerBehaviourAmount('Savings', 'cut', sameObservedAmount)).toBe(-sameObservedAmount);
    expect(customerBehaviourAmount('TD', 'cut', sameObservedAmount)).toBe(-sameObservedAmount);
  });
  test('actual chart centre is a meaningful chart tap in the pinned mortgage-rise data', () => {
    const rows = rankBankBehaviour(actual, calendar, 'Mortgage', 'hike');
    const model = buildCustomerBehaviourPanel(rows, rows.length, 'Mortgage', 'hike');
    for (const width of [240, 260, 280, 300, 320]) {
      const plot = customerBehaviourPlot(model, width);
      const selected = selectBehaviourPlotPoint(plot, width / 2, 185 / 2, null);
      expect(selected).not.toBeNull();
      expect(rows.some(row => row.provider === selected)).toBe(true);
    }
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
