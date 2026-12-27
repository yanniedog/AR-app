import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';
import snapshot from './archivedCdrProductHistory.snapshot.json';

/** Separate, source-specific observation archive. Never a RateRow, current offer,
 * market statistic, cohort, alert, published history, quote or eligibility proof.
 * This private review candidate has no publication authority. */
export const ARCHIVED_CDR_SNAPSHOT_SHA = 'cf258e0824a4f1688ad7e63dd6297bc419a2de01ade5c7fecfff2a9b54a5c846';
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const RATE = /^\d{1,3}(?:\.\d{1,8})?$/;
const DAY = 86400000;
const MAX_PRODUCTS = 1000, MAX_SERIES = 2000, MAX_POINTS = 20000, MAX_BYTES = 2 * 1024 * 1024;
export type ArchivedBonusCondition = { comparison: 'calendar_month_closing_vs_opening_balance'; requiredIncreaseAud: '300.00'; excludeInterestPaidDuringMonth: true };
export const ARCHIVE_ID = 'cdr-archive-hsbc-acsaud-aud-2026-02-01-2026-04-30';
export type ArchivedCdrPoint = { date: string; ratePercent: string; evidence: 'run_corroborated' | 'direct_http_only' };
type ArchivedCdrSeriesCommon = { rateTier: null; calculationFrequency: 'P1D'; applicationFrequency: 'P1M'; points: ArchivedCdrPoint[] };
export type ArchivedCdrSeries = ArchivedCdrSeriesCommon & (
  | { kind: 'base'; condition: null }
  | { kind: 'conditional_bonus'; condition: ArchivedBonusCondition }
);
export type ArchivedCdrProduct = { productKey: string; provider: string; productId: string; category: string; section: 'Savings'; currency: 'AUD'; maximumBalanceAud: string; archiveId: string; sourceAttribution: { provider: 'HSBC'; sourceType: 'public_cdr_product_data' }; feeStatus: 'conflicting_legacy_vs_source_description'; series: ArchivedCdrSeries[] };
type Archive = { schema: 'archived_cdr_product_history_v2'; coverage: 'verified_archived_source_subset'; products: ArchivedCdrProduct[] };
function record(x: unknown): x is Record<string, unknown> { return !!x && typeof x === 'object' && !Array.isArray(x); }
function exact(x: Record<string, unknown>, fields: string[]) { return Object.keys(x).length === fields.length && fields.every(k => Object.hasOwn(x, k)); }
function text(x: unknown): x is string { return typeof x === 'string' && x.trim().length > 0 && x.length <= 2048; }
function bonusCondition(x: unknown): x is ArchivedBonusCondition { return record(x) && exact(x,['comparison','requiredIncreaseAud','excludeInterestPaidDuringMonth']) && x.comparison==='calendar_month_closing_vs_opening_balance' && x.requiredIncreaseAud==='300.00' && x.excludeInterestPaidDuringMonth===true; }
function sourceAttribution(x: unknown): boolean { return record(x) && exact(x,['provider','sourceType']) && x.provider==='HSBC' && x.sourceType==='public_cdr_product_data'; }
export function archivedCdrDay(date: string): number | null {
  if (!DATE.test(date)) return null;
  const n = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(n) && new Date(n).toISOString().slice(0, 10) === date ? n / DAY : null;
}
function canonical(x: unknown): string {
  if (Array.isArray(x)) return `[${x.map(canonical).join(',')}]`;
  if (record(x)) return `{${Object.keys(x).sort().map(k => `${JSON.stringify(k)}:${canonical(x[k])}`).join(',')}}`;
  return JSON.stringify(x);
}
/** Validate the independently selected reviewed projection, not the source receipt.
 * Hash is a fixed release pin, not authority to build new observations. */
export function validateArchivedCdrProjection(value: unknown): value is Archive {
  if (!record(value) || !exact(value,['schema','coverage','products']) || value.schema !== 'archived_cdr_product_history_v2' || value.coverage !== 'verified_archived_source_subset' || !Array.isArray(value.products) || value.products.length < 1 || value.products.length > MAX_PRODUCTS) return false;
  const keys = new Set<string>(); let seriesCount = 0, pointCount = 0;
  for (const p of value.products) {
    if (!record(p) || !exact(p,['productKey','provider','productId','category','section','currency','maximumBalanceAud','archiveId','sourceAttribution','feeStatus','series']) || !text(p.productKey) || !text(p.provider) || !text(p.productId) || p.category !== 'TRANS_AND_SAVINGS_ACCOUNTS' || p.section !== 'Savings' || p.currency !== 'AUD' || typeof p.maximumBalanceAud !== 'string' || !/^\d{1,12}\.\d{2}$/.test(p.maximumBalanceAud) || Number(p.maximumBalanceAud)<=0 || p.archiveId !== ARCHIVE_ID || !sourceAttribution(p.sourceAttribution) || p.feeStatus !== 'conflicting_legacy_vs_source_description' || !Array.isArray(p.series) || !p.series.length || keys.has(p.productKey)) return false;
    const parts = p.productKey.split('|');
    if (parts.length !== 4 || parts[0] !== p.provider || parts[1] !== p.productId || parts[2] !== p.category || !text(parts[3])) return false;
    keys.add(p.productKey); const seriesKeys = new Set<string>();
    for (const s of p.series) {
      if (++seriesCount > MAX_SERIES || !record(s) || !exact(s,['kind','condition','rateTier','calculationFrequency','applicationFrequency','points']) || (s.kind !== 'base' && s.kind !== 'conditional_bonus') || seriesKeys.has(s.kind) || s.rateTier !== null || s.calculationFrequency !== 'P1D' || s.applicationFrequency !== 'P1M' || (s.kind === 'base' ? s.condition !== null : !bonusCondition(s.condition)) || !Array.isArray(s.points) || !s.points.length) return false;
      seriesKeys.add(s.kind); let previous = -Infinity;
      for (const pt of s.points) {
        if (++pointCount > MAX_POINTS || !record(pt) || !exact(pt,['date','ratePercent','evidence']) || typeof pt.date !== 'string' || typeof pt.ratePercent !== 'string' || !RATE.test(pt.ratePercent) || Number(pt.ratePercent) > 100 || (pt.evidence !== 'run_corroborated' && pt.evidence !== 'direct_http_only')) return false;
        const date = archivedCdrDay(pt.date);
        if (date === null || date <= previous) return false;
        previous = date;
      }
    }
  }
  return true;
}
export function acceptBundledArchivedCdr(value: unknown): Archive | null {
  if (!validateArchivedCdrProjection(value)) return null;
  const bytes = utf8ToBytes(canonical(value));
  return bytes.length <= MAX_BYTES && bytesToHex(sha256(bytes)) === ARCHIVED_CDR_SNAPSHOT_SHA ? value : null;
}

// Dedicated archive identity; never matched to a current product or current edition.
const WINDOW_START = '2026-02-01', WINDOW_END = '2026-04-30';
export type ArchiveCoverage = {
  start: string; end: string; totalDays: number; observedDays: number;
  runDays: number; httpDays: number; runPoints: number; httpPoints: number;
  missingDays: number; missingRanges: { start: string; end: string }[];
  runRanges: { start: string; end: string }[]; httpRange: { start: string; end: string };
};
export type ArchivedBrowseProduct = { archiveId: string; name: string; product: ArchivedCdrProduct; coverage: ArchiveCoverage };
const dateString = (day: number) => new Date(day * DAY).toISOString().slice(0,10);
function coverageForProduct(p: ArchivedCdrProduct): ArchiveCoverage | null {
  const start = archivedCdrDay(WINDOW_START)!, end = archivedCdrDay(WINDOW_END)!;
  const days = new Map<number, ArchivedCdrPoint['evidence']>();
  let runPoints = 0, httpPoints = 0;
  if (p.series.length !== 2 || p.series[0].kind !== 'base' || p.series[1].kind !== 'conditional_bonus') return null;
  for (const s of p.series) {
    if (s.points.length !== 27) return null;
    for (const pt of s.points) {
      const day = archivedCdrDay(pt.date)!;
      if (day < start || day > end || (days.has(day) && days.get(day) !== pt.evidence)) return null;
      days.set(day,pt.evidence);
      if (pt.evidence==='run_corroborated') runPoints++; else httpPoints++;
    }
  }
  if (days.size!==27 || runPoints!==48 || httpPoints!==6) return null;
  const runDays=[...days].filter(([,e])=>e==='run_corroborated').map(([d])=>d).sort((a,b)=>a-b);
  const httpDays=[...days].filter(([,e])=>e==='direct_http_only').map(([d])=>d).sort((a,b)=>a-b);
  const expectedRunDays=[archivedCdrDay('2026-03-05')!,archivedCdrDay('2026-03-07')!,...Array.from({length:22},(_,i)=>archivedCdrDay('2026-04-01')!+i)];
  if (runDays.length!==24 || httpDays.length!==3 ||
      runDays.some((d,i)=>d!==expectedRunDays[i]) ||
      httpDays.some((d,i)=>d!==archivedCdrDay('2026-03-29')!+i)) return null;
  const missingRanges: ArchiveCoverage['missingRanges']=[];
  let missingStart: number | null=null;
  for(let day=start;day<=end+1;day++) {
    if(day<=end && !days.has(day)) { if(missingStart===null) missingStart=day; }
    else if(missingStart!==null) { missingRanges.push({start:dateString(missingStart),end:dateString(day-1)}); missingStart=null; }
  }
  return {start:WINDOW_START,end:WINDOW_END,totalDays:end-start+1,observedDays:days.size,
    runDays:runDays.length,httpDays:httpDays.length,runPoints,httpPoints,missingDays:end-start+1-days.size,
    missingRanges,runRanges:runDays.reduce<ArchiveCoverage['runRanges']>((ranges,day)=>{
      const last=ranges.at(-1);
      if(last && day===archivedCdrDay(last.end)!+1) last.end=dateString(day);
      else ranges.push({start:dateString(day),end:dateString(day)});
      return ranges;
    },[]),
    httpRange:{start:dateString(httpDays[0]),end:dateString(httpDays.at(-1)!)}};
}
let verified: readonly ArchivedBrowseProduct[] | null | undefined;
export function archivedBrowseProducts(): readonly ArchivedBrowseProduct[] {
  if (verified === undefined) {
    const archive = acceptBundledArchivedCdr(snapshot);
    verified = null;
    if (archive?.products.length===1) {
      const p=archive.products[0];
      const coverage=coverageForProduct(p);
      if(coverage && p.archiveId===ARCHIVE_ID &&
        p.productKey==='HSBC|ACSAUD|TRANS_AND_SAVINGS_ACCOUNTS|HSBC Bonus Savings Account - AUD') {
        const name=p.productKey.split('|')[3];
        verified=[{archiveId:p.archiveId,name,product:p,coverage}];
      }
    }
  }
  return verified ?? [];
}
export function archivedBrowseProduct(key: unknown): ArchivedBrowseProduct | null {
  // No repeated parameters, coercion, aliases, current product IDs or approximate keys.
  if(typeof key!=='string' || key!==ARCHIVE_ID) return null;
  return archivedBrowseProducts().find(p=>p.archiveId===key) ?? null;
}
export function runBackedArchiveSegments(points: readonly ArchivedCdrPoint[]): ArchivedCdrPoint[][] {
  const result: ArchivedCdrPoint[][]=[];
  let segment: ArchivedCdrPoint[]=[];
  for (const point of points) {
    if (point.evidence!=='run_corroborated') { segment=[]; continue; }
    const prior=segment.at(-1);
    if (!prior || archivedCdrDay(point.date)!-archivedCdrDay(prior.date)! !== 1) {
      segment=[]; result.push(segment);
    }
    segment.push(point);
  }
  return result;
}
export function archiveRateSpans(points: readonly ArchivedCdrPoint[]): {start:string;end:string;ratePercent:string;evidence:ArchivedCdrPoint['evidence']}[] {
  const spans: {start:string;end:string;ratePercent:string;evidence:ArchivedCdrPoint['evidence']}[]=[];
  for(const point of points) {
    const last=spans.at(-1);
    if(last && last.ratePercent===point.ratePercent && last.evidence===point.evidence &&
       archivedCdrDay(point.date)!-archivedCdrDay(last.end)! === 1) last.end=point.date;
    else spans.push({start:point.date,end:point.date,ratePercent:point.ratePercent,evidence:point.evidence});
  }
  return spans;
}
