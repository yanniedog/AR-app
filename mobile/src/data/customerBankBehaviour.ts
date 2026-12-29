import type { ProductDetail, RateRow, SectionKey } from '../types';
import { visibleAccountRows } from './format';
import type { BankBehaviour } from './bankBehaviourRanking';

export type BehaviourDirection = 'hike' | 'cut';

/** Current verified catalogue matches, never evidence of historic eligibility. */
export function currentBehaviourMatchCount(rows: RateRow[], includeNonStandard: boolean,
  details: Record<string, ProductDetail> | null | undefined, evidenceReady: boolean): number | null {
  return evidenceReady ? new Set(visibleAccountRows(rows, includeNonStandard, details).map(row => row.product_key)).size : null;
}

/** The helpful RBA direction differs for borrowers and depositors. */
export function helpfulBehaviourDirection(section: SectionKey): BehaviourDirection {
  return section === 'Mortgage' ? 'cut' : 'hike';
}

/** Signed orientation of recorded same-direction pass-through, not a composite
 * rating or a claim about an existing contract. Positive is customer-favourable. */
export function customerBehaviourAmount(section: SectionKey, direction: BehaviourDirection, percent: number) {
  return (direction === helpfulBehaviourDirection(section) ? 1 : -1) * percent;
}

export function comparableBehaviourCoverage(row: BankBehaviour) {
  return row.eligibleDecisionDates.length > 0 &&
    row.decisionDates.length === row.eligibleDecisionDates.length &&
    row.decisionDates.every((date, i) => date === row.eligibleDecisionDates[i]);
}

export function buildCustomerBehaviourPanel(rows: readonly BankBehaviour[], providerCount: number, section: SectionKey, direction: BehaviourDirection) {
  const helpful = direction === helpfulBehaviourDirection(section);
  const comparable = rows.filter(comparableBehaviourCoverage);
  const limited = rows.filter(row => !comparableBehaviourCoverage(row));
  const eligibleDates = rows[0]?.eligibleDecisionDates ?? [];
  const through = rows[0]?.observedThrough ?? null;
  const windowDays = through && eligibleDates.length ? Math.max(1, Math.min(28, Math.round((Date.parse(through) - Date.parse(eligibleDates[eligibleDates.length - 1])) / 86_400_000))) : 28;
  // Zero or opposite net change has no interpretable same-direction delay
  // even if an earlier temporary move crossed the signal threshold.
  const points = comparable.map(row => ({
    row, amount: customerBehaviourAmount(section, direction, row.percent),
    delay: row.percent > 0 ? row.days : null,
  }));
  const min = Math.min(0, helpful ? 0 : -100, ...points.map(p => p.amount));
  const max = Math.max(0, helpful ? 100 : 0, ...points.map(p => p.amount));
  return { helpful, comparable, limited, points, min, max, eligibleDates, through, windowDays,
    missing: Math.max(0, providerCount - rows.length),
    untimed: points.filter(p => p.delay == null).length };
}

type BehaviourPanel = ReturnType<typeof buildCustomerBehaviourPanel>;
/** Exact observable coordinates, no jitter for identical data. */
export function customerBehaviourPlot(panel: BehaviourPanel, width: number) {
  const left = 44, right = width - 12, top = 16, bottom = 122, rail = 155;
  const x = (amount: number) => left + (amount - panel.min) / (panel.max - panel.min) * Math.max(1, right - left);
  const y = (delay: number | null) => delay == null ? rail :
    top + (panel.helpful ? delay : panel.windowDays - delay) / panel.windowDays * (bottom - top);
  const clusters = new Map<string, { x: number; y: number; amount: number; delay: number | null; rows: BankBehaviour[] }>();
  for (const point of panel.points) {
    const key = [point.amount, point.delay].join(':');
    const cluster = clusters.get(key);
    if (cluster) cluster.rows.push(point.row);
    else clusters.set(key, { x: x(point.amount), y: y(point.delay), amount: point.amount, delay: point.delay, rows: [point.row] });
  }
  const points = [...clusters.values()];
  for (const point of points) point.rows.sort((a, b) => a.provider.localeCompare(b.provider));
  return { points, left, right, top, bottom, rail, zero: x(0),
    full: x(panel.helpful ? 100 : -100) };
}

export function selectBehaviourPlotPoint(plot: ReturnType<typeof customerBehaviourPlot>, x: number, y: number, selected: string | null) {
  const hits = plot.points.map(point => ({ point, distance: Math.hypot(point.x - x, point.y - y) }))
    .filter(hit => hit.distance <= 24).sort((a, b) => a.distance - b.distance);
  if (!hits.length) return selected;
  const rows = hits[0].point.rows;
  const at = rows.findIndex(row => row.provider === selected);
  return rows[(at + 1) % rows.length].provider;
}
