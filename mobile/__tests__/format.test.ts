import { assessAccess, countSuitabilityExclusions, nameRestrictsAccess } from '../src/data/access';
import {
  bpsBetween,
  formatBalanceRange,
  formatRankedFraction,
  formatRate,
  formatRateChangeDate,
  formatRateDigits,
  formatTerm,
  humanizeEnum,
  isBroadlyAvailable,
  isConditionalDepositRate,
  isNonStandard,
  toFraction,
  visibleAccountRows,
} from '../src/data/format';
import { setSuitabilityAllowed } from '../src/data/suitabilityGate';
import type { RateRow } from '../src/types';

describe('format', () => {
  test('toFraction normalizes fractions and percents', () => {
    expect(toFraction('0.0634')).toBeCloseTo(0.0634);
    expect(toFraction('6.34')).toBeCloseTo(0.0634);
    expect(toFraction('')).toBeNull();
    expect(toFraction('0')).toBe(0);
    expect(toFraction('  ')).toBeNull();
    expect(toFraction('-0.01')).toBe(-0.01);
    expect(toFraction('-1.234567')).toBe(-1.234567);
    expect(toFraction(String(0.04 + 3 / 1000))).toBe(0.04 + 3 / 1000);
    expect(toFraction('0.05\n')).toBeNull();
    expect(formatRate('-0.01')).toBe('-1.00%');
    expect(toFraction('1e308')).toBeNull();
    expect(toFraction('0x10')).toBeNull();
    expect(toFraction(undefined)).toBeNull();
  });

  test('formatRate renders a percentage', () => {
    expect(formatRate('0.0634')).toBe('6.34%');
    expect(formatRate('0.045', 2)).toBe('4.50%');
    expect(formatRate(null)).toBe('—');
    expect(formatRate(4.35)).toBe('4.35%');
    expect(formatRate(0)).toBe('0%');
  });

  test('rate formatter shares three significant figures regardless of legacy precision arguments', () => {
    expect(formatRate('0.045', -4)).toBe('4.50%');
    expect(formatRate('0.045', Number.NaN)).toBe('4.50%');
    const formatter = jest.spyOn(Intl, 'NumberFormat');
    formatRate('0.045', 13.9);
    formatRankedFraction(0.045, 13);
    formatRateDigits('0.045', 13.1);

    expect(formatter).not.toHaveBeenCalled();
    formatter.mockRestore();
  });

  test('formatRateChangeDate uses local calendar days before falling back to a date', () => {
    const hobartMorning = new Date(2026, 6, 31, 0, 30);
    expect(formatRateChangeDate('2026-07-31', hobartMorning)).toBe('today');
    expect(formatRateChangeDate('2026-07-30', hobartMorning)).toBe('yesterday');
    expect(formatRateChangeDate('2026-07-27', hobartMorning)).toBe('4 days ago');
    expect(formatRateChangeDate('2026-07-20', hobartMorning)).toBe(
      new Date(2026, 6, 20).toLocaleDateString('en-AU', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    );
  });

  test('formatRankedFraction preserves published 0%', () => {
    expect(formatRankedFraction(0)).toBe('0%');
    expect(formatRankedFraction(0.045)).toBe('4.50%');
    expect(formatRankedFraction(null)).toBe('—');
    expect(formatRankedFraction(-0.01)).toBe('-1.00%');
  });

  test('formatRateDigits omits percent suffix', () => {
    expect(formatRateDigits('0.0634')).toBe('6.34');
    expect(formatRateDigits(4.35)).toBe('4.35');
  });

  test('bpsBetween', () => {
    expect(bpsBetween(0.0579, 0.0574)).toBe(5);
    expect(bpsBetween(null, 0.05)).toBeNull();
  });

  test('humanizeEnum', () => {
    expect(humanizeEnum('PRINCIPAL_AND_INTEREST')).toBe('Principal & interest');
    expect(humanizeEnum('OWNER_OCCUPIED')).toBe('Owner occupied');
    expect(humanizeEnum('OFFSET')).toBe('Offset account');
    expect(humanizeEnum('EXTRA_REPAYMENTS')).toBe('Early / extra repayments');
    expect(humanizeEnum('REDRAW')).toBe('Redraw facility');
    expect(humanizeEnum('')).toBe('');
  });

  test('known bundle-rate enums have concise labels without admitting arbitrary source copy', () => {
    expect(humanizeEnum('BUNDLE_DISCOUNT_FIXED')).toBe('Fixed · bundle');
    expect(humanizeEnum('BUNDLE_DISCOUNT_VARIABLE')).toBe('Variable · bundle');
    expect(humanizeEnum('BUNDLE_DISCOUNT_OTHER')).toBe('BUNDLE_DISCOUNT_OTHER');
    expect(humanizeEnum('Bundle discount offers special pricing')).toBe('Unknown');
  });

  test('formatBalanceRange', () => {
    expect(formatBalanceRange('0', '50000')).toBe('$0–$50k');
    expect(formatBalanceRange('0', '49999')).toBe('$0–$49.999k');
    expect(formatBalanceRange('0.01', '49999.99')).toBe('$0.01–$49,999.99');
    expect(formatBalanceRange('0', '250000.99')).toBe('$0–$250,000.99');
    expect(formatBalanceRange('1', '1000000')).toBe('$1–$1m');
    expect(formatBalanceRange('0', '3000000')).toBe('$0–$3m');
    expect(formatBalanceRange('0', '1500000')).toBe('$0–$1.5m');
    expect(formatBalanceRange('99.50', '12501.25')).toBe('$99.50–$12,501.25');
    expect(formatBalanceRange('250000', '')).toBe('$250k+');
    expect(formatBalanceRange('', '')).toBe('');
  });

  test('preserves adjacent thresholds and finite limits in deposit disclosures', () => {
    expect(formatBalanceRange('4999.99', '999999999.99')).toBe('$4,999.99–$999,999,999.99');
    expect(formatBalanceRange('5000', null)).toBe('$5k+');
    expect(formatBalanceRange('0.00', 0)).toBe('$0–$0');
    expect(formatBalanceRange(null, '999999999999.99')).toBe('Up to $999,999,999,999.99');
    expect(formatBalanceRange('000.010', '.02')).toBe('$0.01–$0.02');
    expect(formatBalanceRange('25000', '25000.01')).toBe('$25k–$25,000.01');
  });

  test.each([
    ['1000', '0'], ['800000.01', '800000'], ['25000', '24999.99'],
    ['1', 'invalid'], [' ', '10'], ['-1', '10'], ['0', '0x10'],
    [NaN, 0], [0, Infinity], ['0', '9007199254740993'], ['0', '0.0000001'],
    ['999999999999.99001', '999999999999.99'], ['0', '1e+12'],
  ])('marks unusable deposit bounds %s to %s as unverified', (low, high) => {
    expect(formatBalanceRange(low, high)).toBe('Unverified');
  });

  test('formatTerm', () => {
    expect(formatTerm({ term_months: 12 } as RateRow)).toBe('1 yr');
    expect(formatTerm({ term_months: 6 } as RateRow)).toBe('6 mo');
    expect(formatTerm({} as RateRow)).toBe('');
  });

  test('formatTerm parses ISO duration in term (month-valued fixed terms)', () => {
    // ribbon_fixed_term mirrors the number regardless of unit, so term is authoritative.
    expect(formatTerm({ term: 'P36M', ribbon_fixed_term: '36' } as RateRow)).toBe('3 yrs');
    expect(formatTerm({ term: 'P3Y', ribbon_fixed_term: '3' } as RateRow)).toBe('3 yrs');
    expect(formatTerm({ term: 'P12M' } as RateRow)).toBe('1 yr');
    expect(formatTerm({ term: 'P18M' } as RateRow)).toBe('18 mo');
  });

  test('isNonStandard', () => {
    expect(isNonStandard({ account_class: 'non_standard' } as RateRow)).toBe(true);
    expect(isNonStandard({ account_class: 'standard' } as RateRow)).toBe(false);
    expect(isNonStandard({} as RateRow)).toBe(false);
  });

  test('isNonStandard matches curated RACQ and Westpac green/sustainable loans', () => {
    const racqGreen = {
      provider: 'RACQ Bank',
      product_name: 'Green Home Loan',
      account_class: 'standard',
    } as RateRow;
    const racqGreenInv = {
      provider: 'RACQ Bank',
      product_name: 'Green Home Loan Investment',
      account_class: '',
    } as RateRow;
    const westpacSustainable = {
      provider: 'Westpac',
      product_name: 'Sustainable Upgrades Investment Loan',
      account_class: 'standard',
    } as RateRow;
    expect(isNonStandard(racqGreen)).toBe(true);
    expect(isNonStandard(racqGreenInv)).toBe(true);
    expect(isNonStandard(westpacSustainable)).toBe(true);
    expect(
      isNonStandard({
        provider: 'Westpac Banking Corporation',
        product_name: 'Sustainable Upgrades Investment',
        account_class: 'standard',
      } as RateRow),
    ).toBe(true);
    expect(
      isNonStandard({
        provider: 'Westpac',
        product_name: 'Sustainable Upgrades Home Loan',
        account_class: 'standard',
      } as RateRow),
    ).toBe(true);
    expect(
      isNonStandard({
        provider: 'Greater Bank',
        product_name: 'Green Home Loan',
        account_class: 'standard',
      } as RateRow),
    ).toBe(false);
  });

  test('nameRestrictsAccess flags narrowly available product names', () => {
    expect(nameRestrictsAccess('Police Bank Staff Home Loan')).toBe(true);
    expect(nameRestrictsAccess('Nurses & Midwives Health Saver')).toBe(true);
    expect(nameRestrictsAccess('Teachers Union Members Saver')).toBe(true);
    expect(nameRestrictsAccess('Business Cash Management Account')).toBe(true);
    expect(nameRestrictsAccess('Student Everyday Account')).toBe(true);
    // Mainstream retail names stay broadly available.
    expect(nameRestrictsAccess('Basic Variable Home Loan')).toBe(false);
    expect(nameRestrictsAccess('Online Saver')).toBe(false);
    // Retail "Education Saver" (a savings product) is not occupation-restricted.
    expect(nameRestrictsAccess('Education Saver')).toBe(false);
    expect(nameRestrictsAccess('Darling Downs Education Saver')).toBe(false);
    // ...but an explicit educator occupation restriction still flags.
    expect(nameRestrictsAccess('Educators Rewards Saver')).toBe(true);
    expect(nameRestrictsAccess('Essential Workers Home Loan')).toBe(true);
    expect(nameRestrictsAccess('Youth Saver')).toBe(true);
    expect(nameRestrictsAccess('QLD Residents Home Loan')).toBe(true);
    expect(nameRestrictsAccess('Existing Customers Only Home Loan')).toBe(true);
    expect(nameRestrictsAccess('Pensioner Saver')).toBe(true);
    expect(nameRestrictsAccess('')).toBe(false);
    expect(nameRestrictsAccess(null)).toBe(false);
  });

  test('countSuitabilityExclusions tallies non-standard and access categories', () => {
    const counts = countSuitabilityExclusions([
      { account_class: 'standard', product_name: 'Basic Variable Home Loan' },
      { account_class: 'non_standard', product_name: 'FX Term Deposit' },
      { account_class: 'standard', product_name: 'Staff Home Loan' },
      { account_class: 'standard', product_name: 'Educators Rewards Saver' },
      { account_class: 'standard', product_name: 'Education Saver' },
    ]);
    expect(counts.total).toBe(3);
    expect(counts.nonStandard).toBe(1);
    expect(counts.byAccess.staff).toBe(1);
    expect(counts.byAccess.occupation).toBe(1);
    expect(counts.byAccess.business).toBeUndefined();
  });

  test('countSuitabilityExclusions treats non-standard rows with null or empty names as exclusions', () => {
    const counts = countSuitabilityExclusions([
      { account_class: 'non_standard', product_name: null },
      { account_class: 'non_standard', product_name: '' },
    ]);
    expect(counts.total).toBe(2);
    expect(counts.nonStandard).toBe(2);
    expect(Object.keys(counts.byAccess)).toHaveLength(0);
  });

  test('countSuitabilityExclusions tallies multiple access categories for a single product', () => {
    const counts = countSuitabilityExclusions([
      { account_class: 'standard', product_name: 'Staff Educators Business Rewards Saver' },
    ]);
    expect(counts.total).toBe(1);
    expect(counts.nonStandard).toBe(0);
    expect(counts.byAccess.staff).toBe(1);
    expect(counts.byAccess.occupation).toBe(1);
    expect(counts.byAccess.business).toBe(1);
  });

  test('countSuitabilityExclusions counts access-restricted standard accounts', () => {
    const counts = countSuitabilityExclusions([
      { account_class: 'standard', product_name: 'Staff Home Loan' },
      { account_class: 'standard', product_name: 'Educators Rewards Saver' },
    ]);
    expect(counts.total).toBe(2);
    expect(counts.nonStandard).toBe(0);
    expect(counts.byAccess.staff).toBe(1);
    expect(counts.byAccess.occupation).toBe(1);
  });

  test('countSuitabilityExclusions handles empty input', () => {
    const counts = countSuitabilityExclusions([]);
    expect(counts.total).toBe(0);
    expect(counts.nonStandard).toBe(0);
    expect(Object.keys(counts.byAccess)).toHaveLength(0);
  });

  test('isBroadlyAvailable excludes non-standard, curated, and access-restricted rows', () => {
    const mainstream = {
      provider: 'Bank A',
      product_name: 'Basic Variable Home Loan',
      account_class: 'standard',
    } as RateRow;
    const backendNonStandard = {
      provider: 'Bank A',
      product_name: 'FX Term Deposit',
      account_class: 'non_standard',
    } as RateRow;
    const curated = {
      provider: 'RACQ Bank',
      product_name: 'Green Home Loan',
      account_class: 'standard',
    } as RateRow;
    const staffOnly = {
      provider: 'Police Bank',
      product_name: 'Staff Home Loan',
      account_class: 'standard',
    } as RateRow;
    const occupationLenderGenericTitle = {
      provider: 'Police Bank',
      product_name: 'RateSaver Home Loan',
      account_class: 'standard',
      product_key: 'amb|ratesaver',
    } as RateRow;
    const essentialWorkers = {
      provider: 'Police Bank',
      product_name: 'Essential Workers Home Loan',
      account_class: 'standard',
      product_key: 'pb|essential',
    } as RateRow;
    expect(isBroadlyAvailable(mainstream)).toBe(true);
    expect(isBroadlyAvailable(backendNonStandard)).toBe(false);
    expect(isBroadlyAvailable(curated)).toBe(false);
    expect(isBroadlyAvailable(staffOnly)).toBe(false);
    expect(isBroadlyAvailable(occupationLenderGenericTitle)).toBe(false);
    expect(isBroadlyAvailable(essentialWorkers)).toBe(false);
    // Detail-only occupation (BOQ Specialist medical copy) still hides once details load.
    expect(
      isBroadlyAvailable(
        {
          provider: 'BOQ Specialist',
          product_name: 'Basic Home Loan',
          account_class: 'standard',
          product_key: 'boq|basic',
        } as RateRow,
        {
          eligibility: [
            {
              label: 'OTHER',
              info: 'Product is offered to medical, dental, veterinary & accounting professionals only',
            },
          ],
        },
      ),
    ).toBe(false);
    // Defensive: never throws on null/undefined rows.
    expect(isBroadlyAvailable(null)).toBe(false);
    expect(isBroadlyAvailable(undefined)).toBe(false);
  });

  test('isBroadlyAvailable excludes youth, region, and package-gated products under standard-only', () => {
    const youth = {
      provider: 'Bank A',
      product_name: 'Youth Saver',
      account_class: 'standard',
      product_key: 'a|youth',
    } as RateRow;
    const region = {
      provider: 'Bank A',
      product_name: 'QLD Residents Home Loan',
      account_class: 'standard',
      product_key: 'a|qld',
    } as RateRow;
    const packageOnly = {
      provider: 'Bank A',
      product_name: 'Offset Plus',
      account_class: 'standard',
      product_key: 'a|pkg',
    } as RateRow;
    const lvrOnly = {
      provider: 'Bank A',
      product_name: 'Variable OO Home Loan',
      account_class: 'standard',
      product_key: 'a|lvr',
    } as RateRow;
    expect(isBroadlyAvailable(youth)).toBe(false);
    expect(isBroadlyAvailable(region)).toBe(false);
    expect(
      isBroadlyAvailable(packageOnly, {
        eligibility: [{ label: 'OTHER', info: 'Existing customers only' }],
      }),
    ).toBe(false);
    // Core product-structure dimensions alone remain broadly available.
    expect(
      isBroadlyAvailable(lvrOnly, {
        eligibility: [
          { label: 'MIN_AGE', value: '18' },
          { label: 'RESIDENCY_STATUS', info: 'Australian resident' },
        ],
      }),
    ).toBe(true);
    expect(visibleAccountRows([youth, region, lvrOnly], false).map((r) => r.product_key)).toEqual(['a|lvr']);
    expect(visibleAccountRows([youth, region, lvrOnly], true).map((r) => r.product_key)).toEqual([
      'a|youth',
      'a|qld',
      'a|lvr',
    ]);
  });

  test('broadly applicable mode excludes conditional bonus and introductory rate rows', () => {
    const base = {
      provider: 'Bank A',
      product_key: 'a|saver',
      product_name: 'Saver',
      rate: '0.04',
      ribbon_deposit_kind: 'base',
      account_class: 'standard',
    } as RateRow;
    const bonus = {
      ...base,
      rate: '0.05',
      ribbon_deposit_kind: 'bonus',
    };
    const intro = {
      ...base,
      product_key: 'a|intro',
      taxonomy_path: 'SAVINGS.SAVINGS_ACCT.INTRODUCTORY.FLAT',
    };
    const terminalTaxonomyRows = ['BONUS', 'INTRO', 'INTRODUCTORY'].map(
      (token) =>
        ({
          ...base,
          product_key: `a|${token.toLowerCase()}`,
          taxonomy_path: `SAVINGS.SAVINGS_ACCT.${token}`,
        }) as RateRow,
    );

    expect(isConditionalDepositRate(base)).toBe(false);
    expect(isConditionalDepositRate(bonus)).toBe(true);
    expect(isConditionalDepositRate(intro)).toBe(true);
    expect(terminalTaxonomyRows.every(isConditionalDepositRate)).toBe(true);
    expect(isBroadlyAvailable(bonus)).toBe(false);
    expect(isBroadlyAvailable(intro)).toBe(false);
    expect(visibleAccountRows([base, bonus, intro], false)).toEqual([base]);
    expect(visibleAccountRows([base, bonus, intro], true)).toEqual([base, bonus, intro]);

    // A product-level suitability hit for the base row must not leak its bonus row.
    setSuitabilityAllowed(new Set(['a|saver', 'a|intro']));
    try {
      expect(visibleAccountRows([base, bonus, intro], false)).toEqual([base]);
    } finally {
      setSuitabilityAllowed(null);
    }
  });

  test('orange restricted badge and standard-only filter share assessAccess', () => {
    const row = {
      provider: 'Regional Bank',
      product_name: 'Community Saver',
      account_class: 'standard',
      product_key: 'rb|cs',
    } as RateRow;
    const detail = {
      eligibility: [{ label: 'OTHER', info: 'Only available in South Australia' }],
    };
    const access = assessAccess(row.product_name, detail, row.provider);
    expect(access.badge).toBe('Region-restricted');
    expect(isBroadlyAvailable(row, detail)).toBe(false);
    expect(visibleAccountRows([row], false, { 'rb|cs': detail })).toEqual([]);
  });
  it('keeps full precision for millions that are not whole thousands', () => {
    expect(String(formatBalanceRange('0', '1000500'))).toBe('$0–$1,000.5k');
  });
});
