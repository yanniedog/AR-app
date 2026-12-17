import { mortgageComparisonRows, mortgageComparisonRowsCooperatively } from '../src/data/mortgageComparison';
import type { RateRow } from '../src/types';
import capture from './fixtures/nab_lvr_app_contract_2026-10-14.json';

const loan = (capture.rates as RateRow[]).find(row => row.lvr_tier === 'lvr_70-80%')!;

const pairs = [
  [loan, { ...loan, lvr_min: null }],
  [loan, { ...loan, lvr_max: '' }],
  [{ ...loan, lvr_min: 70 }, { ...loan, lvr_min: '70' }],
  [{ ...loan, lvr_max: 80 }, { ...loan, lvr_max: '80' }],
  [{ ...loan, lvr_min: 70, lvr_min_inclusive: true }, { ...loan, lvr_min: 70, lvr_min_inclusive: 'true' }],
  [{ ...loan, lvr_max: 80, lvr_max_inclusive: false }, { ...loan, lvr_max: 80, lvr_max_inclusive: 'false' }],
] as unknown as [RateRow, RateRow][];

describe.each(['75', '65'])('mortgage scope at %s percent LVR', lvr => {
  test.each(pairs)('keeps invalid wire values separate in either order (pair %#)', async (valid, invalid) => {
    const inputs = { loanAmount: '', lvr };
    const independent = mortgageComparisonRows([valid], inputs);
    expect(independent.rows).toEqual([valid]);
    expect(mortgageComparisonRows([invalid], inputs).rows).toEqual([]);
    for (const rows of [[invalid, valid], [valid, invalid]]) {
      const sync = mortgageComparisonRows(rows, inputs);
      const full = await mortgageComparisonRowsCooperatively(rows, inputs, undefined, { yieldControl: async () => {} });
      expect(sync.rows).toEqual(independent.rows);
      expect(full?.rows).toEqual(independent.rows);
      expect(full?.unverified).toEqual(independent.unverified);
    }
  });
});
