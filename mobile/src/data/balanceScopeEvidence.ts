import type { RateRow } from '../types';
import { Decimal } from '../lib/productTermsEngine/decimal';

type Status = 'verified' | 'conflict' | 'unverified';
export type BalanceBoundKind = 'inclusive' | 'exclusive' | 'open' | 'unknown';
export interface BalanceScopeEvidence {
  schemaVersion: 1;
  status: Status;
  minimumStatus: Status;
  maximumStatus: Status;
  cdr: {
    minimum: string | null; maximum: string | null;
    minimumKind: BalanceBoundKind; maximumKind: BalanceBoundKind;
    sourceSha256: string | null; sourcePointer?: string | null; observedOn?: string;
  };
  retail?: {
    minimum: string; maximum: string | null;
    maximumKind: 'inclusive' | 'open'; precision: 'cent' | 'whole_dollar';
    url: string; sha256: string; page: number; observedOn: string;
  };
}

// Bank schedules in the 2026-12-03 r000001 core (c8d3d4a8…3516fb).
// Positions vary by account. Require the complete product key, rate index,
// published percentage fraction and both listed bounds before applying the legacy hold.
const legacyTiers = new Map<string, readonly string[]>([
  ['Traditional Credit Union|TCU001|TRANS_AND_SAVINGS_ACCOUNTS|S1 Everyday Account', ['0.0001|1|999.99', '0.02|1000|0']],
  ['Traditional Credit Union|TCU002|TRANS_AND_SAVINGS_ACCOUNTS|S2 Budget Account', ['0.0001|1|999.99', '0.02|1000|0']],
  ['Traditional Credit Union|TCU0024|TRANS_AND_SAVINGS_ACCOUNTS|S24 Business Transaction Account', ['0.02|250000|499999.99', '0.0225|500000|0', '0.0001|1|19999.99', '0.0025|20000|49999.99', '0.005|50000|99999.99', '0.01|100000|249999.99']],
  ['Traditional Credit Union|TCU0028|TRANS_AND_SAVINGS_ACCOUNTS|S28 Benevolent Account', ['0.0225|500000|0', '0.0025|20000|49999.99', '0.005|50000|99999.99', '0.01|100000|249999.99', '0.0001|1|19999.99', '0.02|250000|499999.99']],
  ['Traditional Credit Union|TCU003|TRANS_AND_SAVINGS_ACCOUNTS|S3 Christmas Club Account', ['0.0225|1000|0', '0.01|1|999.99']],
  ['Traditional Credit Union|TCU004|TRANS_AND_SAVINGS_ACCOUNTS|S4 Family/Clan/Group Account', ['0.0001|1|999.99', '0.0225|1000|0']],
  ['Traditional Credit Union|TCU006|TRANS_AND_SAVINGS_ACCOUNTS|S6 Student Account', ['0.0001|1|999.99', '0.02|1000|0']],
  ['Traditional Credit Union|TCU009|TRANS_AND_SAVINGS_ACCOUNTS|S9 Child account', ['0.0001|1|999.99', '0.02|1000|0']]
]);

export function hasBalanceScope(row: Partial<RateRow>): boolean {
  if (row.balance_scope_evidence !== undefined) return true;
  if (row.provider !== 'Traditional Credit Union' || row.rate_type !== 'VARIABLE' || !row.product_key || !row.rate_index) return false;
  return legacyTiers.get(row.product_key)?.[row.rate_index - 1] === [row.rate, row.balance_min, row.balance_max].join('|');
}

export function balanceScopeForRow(row: Partial<RateRow>): BalanceScopeEvidence | undefined {
  if (row.balance_scope_evidence !== undefined || !hasBalanceScope(row)) return row.balance_scope_evidence;
  return {
    schemaVersion: 1, status: 'unverified', minimumStatus: 'unverified', maximumStatus: 'unverified',
    cdr: { minimum: String(row.balance_min), maximum: String(row.balance_max), minimumKind: 'unknown', maximumKind: 'unknown', sourceSha256: null },
  };
}

function amount(value: unknown): Decimal | null {
  return typeof value === 'string' && value.length <= 72 && /^(?:0|[1-9]\d*)(?:\.\d{1,24})?$/.test(value)
    ? Decimal.parse(value) : null;
}

const cent = Decimal.parse('0.01');

/** The retail ceiling is inclusive. An adjacent exclusive CDR ceiling differs by a cent. */
export function verifiedBalanceScope(row: Partial<RateRow>): boolean {
  const e = row.balance_scope_evidence;
  if (!e || e.schemaVersion !== 1 || e.status !== 'verified' || e.minimumStatus !== 'verified'
    || e.maximumStatus !== 'verified' || !e.cdr || !e.retail
    || !['cent', 'whole_dollar'].includes(e.retail.precision) || !/^https:\/\//.test(e.retail.url)
    || !/^\d{4}-\d{2}-\d{2}$/.test(e.retail.observedOn) || !Number.isSafeInteger(e.retail.page) || e.retail.page < 1
    || e.cdr.observedOn !== e.retail.observedOn || !/^\/(?:data\/)?depositRates\/\d+\/tiers\/0$/.test(e.cdr.sourcePointer ?? '')
    || !/^[a-f0-9]{64}$/.test(e.cdr.sourceSha256 ?? '') || !/^[a-f0-9]{64}$/.test(e.retail.sha256)) return false;
  for (const [listed, source] of [[row.balance_min, e.cdr.minimum], [row.balance_max, e.cdr.maximum]] as const) {
    if (listed == null || listed === '') continue;
    const bound = amount(String(listed)), reported = amount(source);
    if (!bound || !reported || bound.compare(reported) !== 0) return false;
  }
  const low = amount(e.cdr.minimum), retailLow = amount(e.retail.minimum);
  if (e.cdr.minimumKind !== 'inclusive' || !low || !retailLow || low.compare(retailLow) !== 0) return false;
  if (e.cdr.maximumKind === 'open') return e.cdr.maximum === null && e.retail.maximumKind === 'open' && e.retail.maximum === null;
  const high = amount(e.cdr.maximum), retailHigh = amount(e.retail.maximum);
  if (!high || !retailHigh || e.retail.maximumKind !== 'inclusive' || retailHigh.compare(low) < 0) return false;
  return e.cdr.maximumKind === 'inclusive' ? high.compare(retailHigh) === 0
    : e.cdr.maximumKind === 'exclusive' && e.retail.precision === 'cent' && high.sub(cent).compare(retailHigh) === 0;
}

/** Undefined keeps ordinary editions on their existing applicability path. */
export function sourcedBalanceMatch(row: Partial<RateRow>, balance: string | number): boolean | undefined {
  if (!hasBalanceScope(row)) return undefined;
  if (!verifiedBalanceScope(row)) return false;
  const principal = amount(String(balance));
  const retail = row.balance_scope_evidence!.retail!;
  return principal !== null && principal.compare(amount(retail.minimum)!) >= 0
    && (retail.maximumKind === 'open' || principal.compare(amount(retail.maximum)!) <= 0);
}
