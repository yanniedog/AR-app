import { cache } from './cache';
import { debugLog } from '../lib/debugLog';
import { yieldToUi } from '../lib/yieldToUi';
import { logOfficialDataFailure, parseOfficialData } from './officialDataFailure';
import { getLocalAppHealthAuditGeneration, isLocalAppHealthAudit } from '../lib/appHealthTransportGuard';
import {
  ABS_HEADLINE_CPI_URL,
  ECONOMIC_RECHECK_MS,
  ECONOMIC_SOURCE_KEYS,
  RBA_ECONOMIC_TABLE_URL,
  type CashRateForecast,
  type EconomicIndicator,
  type EconomicIndicatorId,
  type EconomicOutlookPayload,
  type EconomicPoint,
  type ParsedSeries,
  type RequiredSourceKey,
} from './economicOutlookTypes';
import {
  httpDateToIso,
  parseAbsCpiCsv,
  parseCashForecastCsv,
  parseCashRateTargetCsv,
  RbaCsvLineCache,
  parseRbaSeriesCsv,
} from './economicOutlookParse';
import {
  INDICATOR_DEFINITIONS,
  URLS,
  indicatorFromSources,
  indicatorIsStale,
} from './economicOutlookSignal';

export type {
  CashRateForecast,
  EconomicIndicator,
  EconomicIndicatorId,
  EconomicOutlookPayload,
  EconomicPoint,
  EconomicPressure,
  EconomicSignal,
} from './economicOutlookTypes';

export {
  ABS_CPI_RELEASE_URL,
  ABS_HEADLINE_CPI_URL,
  ECONOMIC_RECHECK_MS,
  RBA_ECONOMIC_TABLE_URL,
} from './economicOutlookTypes';

export {
  absPeriodToIsoDate,
  cashRateTargetSteps,
  parseAbsCpiCsv,
  parseCashForecastCsv,
  parseCashRateTargetCsv,
  parseRbaSeriesCsv,
  preferNewerSeries,
} from './economicOutlookParse';

export { buildEconomicOutlookFromCsv, economicSignal } from './economicOutlookSignal';


const SOURCE_KEYS = ECONOMIC_SOURCE_KEYS;

const SLOW_FETCH_MS = 8_000;
const SLOW_PARSE_MS = 400;

/** Monotonic where available, so wall-clock changes cannot distort refresh timings. */
function monotonicNow(): number {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

/** Warning text when a refresh phase is slow enough to explain a stalled Economy lens. */
export function slowRefreshMessage(
  fetchMs: number,
  parseMs: number,
  slowest?: { label: string; ms: number } | null,
): string | null {
  if (fetchMs <= SLOW_FETCH_MS && parseMs <= SLOW_PARSE_MS) return null;
  const detail = slowest && parseMs > SLOW_PARSE_MS ? ` (slowest ${slowest.label} ${Math.round(slowest.ms)} ms)` : '';
  return `slow refresh: fetch ${fetchMs} ms, parse ${parseMs} ms${detail}`;
}

/** Tables this large are parsed after handing the thread back, so one refresh does not hold it for seconds. */
const LARGE_TABLE_CHARS = 50_000;

function tableLabel(url: string): string {
  return url.split('?')[0].split('/').pop() || url;
}

export class EconomicOutlookUnavailableError extends Error {
  constructor() {
    super('Economic signals are not saved on this device. Refresh this section when online.');
    this.name = 'EconomicOutlookUnavailableError';
  }
}

function localEconomicOutlook(cached: EconomicOutlookPayload | null): EconomicOutlookPayload {
  if (!cached) throw new EconomicOutlookUnavailableError();
  // Reading saved observations cannot establish a new successful source check.
  return cached;
}

function normalizeCachedOutlook(
  cached: EconomicOutlookPayload | null,
): EconomicOutlookPayload | null {
  if (!cached?.indicators?.length) return null;
  const checkedAt = cached.checkedAt || cached.fetchedAt;
  const indicators = cached.indicators.map((indicator) => {
    const definition = INDICATOR_DEFINITIONS.find((item) => item.id === indicator.id);
    const frequency = indicator.frequency ?? definition?.frequency ?? 'quarterly';
    return {
      ...indicator,
      observationDate: indicator.observationDate ?? indicator.points.at(-1)?.date,
      sourceUrl: indicator.sourceUrl || (definition ? URLS[definition.source] : RBA_ECONOMIC_TABLE_URL),
      checkedAt: indicator.checkedAt || checkedAt,
      frequency,
      status: indicatorIsStale(indicator.publicationDate, frequency) ? 'stale' as const : 'current' as const,
      sourceAgency: indicator.sourceAgency ?? 'rba',
    };
  });
  return {
    ...cached,
    schema_version: 2,
    checkedAt,
    refreshStatus: cached.refreshStatus ?? 'current',
    indicators,
  };
}

function newestIndicator(
  fresh: EconomicIndicator,
  cached: EconomicIndicator | undefined,
  missingQuarterlyHistory: boolean,
): EconomicIndicator {
  if (!cached) return fresh;
  const freshDate = fresh.points.at(-1)?.date ?? '';
  const cachedDate = cached.points.at(-1)?.date ?? '';
  if (freshDate < cachedDate) return cached;
  // A temporary G1 failure can shorten the incoming ABS series at its old end.
  if (missingQuarterlyHistory && fresh.points.length && cached.points[0]?.date < fresh.points[0].date) {
    const cachedSource: EconomicPoint['cpiSource'] = cached.sourceAgency === 'abs' ? 'abs-monthly' : 'rba-quarterly';
    const firstFreshDate = fresh.points[0].date;
    const byDate = new Map<string, EconomicPoint>();
    for (const point of cached.points) {
      const cpiSource = point.cpiSource ?? cachedSource;
      // Cached monthly readings inside the fresh range are replaced; quarterly ones stay.
      if (point.date >= firstFreshDate && cpiSource !== 'rba-quarterly') continue;
      byDate.set(point.date, { ...point, cpiSource });
    }
    for (const point of fresh.points) {
      const quarterly = byDate.get(point.date);
      byDate.set(point.date, {
        ...point,
        cpiSource: 'abs-monthly',
        ...(quarterly ? { quarterlyCpiValue: quarterly.value } : {}),
      });
    }
    fresh = { ...fresh, points: [...byDate.values()].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0)) };
  }
  if (freshDate > cachedDate) return fresh;
  // Same observation: never demote a cached ABS read to an RBA fallback (e.g. ABS
  // refresh failed). Prefer fresh ABS over cached RBA; otherwise keep the newer publication.
  if (cached.sourceAgency === 'abs' && fresh.sourceAgency !== 'abs') {
    return cached;
  }
  if (fresh.sourceAgency === 'abs' && cached.sourceAgency === 'abs' && !fresh.publicationDate) {
    if (fresh.points.at(-1)?.value !== cached.points.at(-1)?.value) return fresh;
    return {
      ...fresh,
      publicationDate: cached.publicationDate,
      status: indicatorIsStale(cached.publicationDate, fresh.frequency) ? 'stale' : 'current',
    };
  }
  if (
    (fresh.sourceAgency === 'abs' && cached.sourceAgency !== 'abs')
    || fresh.publicationDate >= cached.publicationDate
  ) {
    return fresh;
  }
  return cached;
}

interface FetchedCsv {
  text: string;
  lastModified: string | null;
}

async function fetchCsv(url: string, timeoutMs = 15_000): Promise<FetchedCsv> {
  const startedInAudit = isLocalAppHealthAudit();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'GET',
      credentials: 'omit',
      headers: { Accept: 'text/csv' },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Official data request failed (${response.status})`);
    const text = await response.text();
    const lastModified = response.headers?.get?.('last-modified')
      ?? response.headers?.get?.('Last-Modified')
      ?? null;
    return { text, lastModified };
  } catch (error) {
    if (!startedInAudit) logOfficialDataFailure(url, 'request', error);
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchText(url: string, timeoutMs = 15_000): Promise<string> {
  return (await fetchCsv(url, timeoutMs)).text;
}

let inFlight: {
  promise: Promise<EconomicOutlookPayload>;
  force: boolean;
  auditGeneration: number;
} | null = null;
let requestSequence = 0;
let latestSuccessful: {
  sequence: number;
  payload: EconomicOutlookPayload;
} | null = null;
let commitQueue: Promise<void> = Promise.resolve();

/** Reset module-level request/cache state between deterministic unit tests. */
export function resetEconomicOutlookRuntimeCacheForTests(): void {
  inFlight = null;
  requestSequence = 0;
  latestSuccessful = null;
  commitQueue = Promise.resolve();
}

async function commitEconomicResult(
  sequence: number,
  payload: EconomicOutlookPayload,
  persist: boolean,
  auditGeneration: number,
  cached: EconomicOutlookPayload | null,
): Promise<EconomicOutlookPayload> {
  let accepted = payload;
  const commit = commitQueue.then(async () => {
    if (isLocalAppHealthAudit() || auditGeneration !== getLocalAppHealthAuditGeneration()) {
      accepted = localEconomicOutlook(latestSuccessful?.payload ?? cached);
      return;
    }
    if (latestSuccessful && latestSuccessful.sequence > sequence) {
      accepted = latestSuccessful.payload;
      return;
    }
    if (persist) {
      // Time only the write, not the wait behind an earlier commit.
      const writeStartedAt = monotonicNow();
      await cache.writeEconomicOutlook(payload);
      const writeMs = Math.round(monotonicNow() - writeStartedAt);
      if (writeMs > SLOW_PARSE_MS) debugLog.warn('economic-outlook', `slow save: ${writeMs} ms`);
    }
    // A native write already started before audit entry cannot be cancelled,
    // but its completion must not publish online observations into the chart.
    if (isLocalAppHealthAudit() || auditGeneration !== getLocalAppHealthAuditGeneration()) {
      accepted = localEconomicOutlook(latestSuccessful?.payload ?? cached);
      return;
    }
    latestSuccessful = { sequence, payload };
  });
  commitQueue = commit.catch(() => undefined);
  await commit;
  return accepted;
}

export async function loadEconomicOutlook(force = false): Promise<EconomicOutlookPayload> {
  // Do not join an earlier online request, or start requests only to have the
  // transport guard reject them. Local audits exercise saved observations only.
  if (isLocalAppHealthAudit()) {
    return localEconomicOutlook(normalizeCachedOutlook(
      latestSuccessful?.payload ?? await cache.readEconomicOutlook(),
    ));
  }
  const auditGeneration = getLocalAppHealthAuditGeneration();
  if (inFlight && inFlight.auditGeneration !== auditGeneration) inFlight = null;
  if (inFlight && (!force || inFlight.force)) return inFlight.promise;
  if (!force && latestSuccessful) {
    const checkedAt = latestSuccessful.payload.checkedAt || latestSuccessful.payload.fetchedAt;
    const age = Date.now() - Date.parse(checkedAt);
    if (
      latestSuccessful.payload.refreshStatus === 'current' &&
      Number.isFinite(age) &&
      age >= 0 &&
      age < ECONOMIC_RECHECK_MS
    ) {
      return latestSuccessful.payload;
    }
  }
  const sequence = ++requestSequence;
  const run = (async () => {
    const cached = normalizeCachedOutlook(await cache.readEconomicOutlook());
    const invalidatedByAudit = () => isLocalAppHealthAudit() || auditGeneration !== getLocalAppHealthAuditGeneration();
    if (invalidatedByAudit()) return localEconomicOutlook(latestSuccessful?.payload ?? cached);
    const cacheAge = cached
      ? Date.now() - Date.parse(cached.checkedAt ?? cached.fetchedAt)
      : Number.POSITIVE_INFINITY;
    if (
      !force &&
      cached?.refreshStatus === 'current' &&
      Number.isFinite(cacheAge) &&
      cacheAge < ECONOMIC_RECHECK_MS
    ) {
      return commitEconomicResult(sequence, cached, false, auditGeneration, cached);
    }

    const checkedAt = new Date().toISOString();
    const fetchStartedAt = monotonicNow();
    let parseMs = 0;
    let fetchElapsedMs = 0;
    const observeFetch = <T>(request: Promise<T>): Promise<T> => request.finally(() => {
      fetchElapsedMs = monotonicNow() - fetchStartedAt;
    });
    let slowest: { label: string; ms: number } | null = null;
    const timedParse = <T>(url: string, work: () => T): T => {
      const startedAt = monotonicNow();
      try {
        return work();
      } finally {
        const elapsed = monotonicNow() - startedAt;
        parseMs += elapsed;
        if (!slowest || elapsed > slowest.ms) slowest = { label: tableLabel(url), ms: elapsed };
      }
    };
    // An audit can start while the thread is yielded, so re-check before the parse begins.
    const beforeLargeParse = async (text: string): Promise<void> => {
      if (text.length <= LARGE_TABLE_CHARS) return;
      await yieldToUi(0);
      if (invalidatedByAudit()) throw new Error('Refresh cancelled by audit');
    };
    const [sourceEntries, forecastSettled, cashRateSettled, absHeadlineSettled] = await Promise.all([
      Promise.all(
        SOURCE_KEYS.map(async (source) => {
          try {
            return { source, text: await observeFetch(fetchText(URLS[source])), error: null as string | null };
          } catch (error) {
            return {
              source,
              text: null as string | null,
              error: String((error as Error)?.message ?? error),
            };
          }
        }),
      ),
      (async () => {
        try {
          const forecastText = await observeFetch(fetchText(URLS.cashForecast, 5_000));
          return {
            forecast: timedParse(URLS.cashForecast, () => parseOfficialData(URLS.cashForecast, () => parseCashForecastCsv(forecastText))),
            error: null as string | null,
          };
        } catch (error) {
          return {
            forecast: null as CashRateForecast | null,
            error: `Cash-rate forecast: ${String((error as Error)?.message ?? error)}`,
          };
        }
      })(),
      (async () => {
        try {
          return {
            history: await observeFetch(fetchText(URLS.cashRate)).then(async text => {
              await beforeLargeParse(text);
              return timedParse(URLS.cashRate, () => parseOfficialData(URLS.cashRate, () => parseCashRateTargetCsv(text)));
            }),
            error: null as string | null,
          };
        } catch (error) {
          return {
            history: null as EconomicPoint[] | null,
            error: `Cash-rate history: ${String((error as Error)?.message ?? error)}`,
          };
        }
      })(),
      (async () => {
        try {
          const fetched = await observeFetch(fetchCsv(ABS_HEADLINE_CPI_URL));
          const publicationDate = httpDateToIso(fetched.lastModified);
          return {
            series: timedParse(ABS_HEADLINE_CPI_URL, () => parseOfficialData(ABS_HEADLINE_CPI_URL, () => parseAbsCpiCsv(fetched.text, publicationDate))),
            error: null as string | null,
          };
        } catch (error) {
          return {
            series: null as ParsedSeries | null,
            error: `ABS headline CPI: ${String((error as Error)?.message ?? error)}`,
          };
        }
      })(),
    ]);
    // Responses may have started online before the local transport guard was
    // installed. Do not parse, persist or return those fresh observations.
    if (invalidatedByAudit()) return localEconomicOutlook(latestSuccessful?.payload ?? cached);
    const textBySource = new Map(
      sourceEntries
        .filter((entry): entry is { source: RequiredSourceKey; text: string; error: null } => !!entry.text)
        .map((entry) => [entry.source, entry.text] as const),
    );
    const sourceErrorByKey = new Map(
      sourceEntries
        .filter((entry) => entry.error)
        .map((entry) => [entry.source, entry.error!] as const),
    );

    const tableCache = new RbaCsvLineCache();
    const indicatorEntries: Array<{
      definition: (typeof INDICATOR_DEFINITIONS)[number];
      indicator: EconomicIndicator | null;
      error: string | null;
    }> = [];
    const quarterlyFailures: string[] = [];
    for (const definition of INDICATOR_DEFINITIONS) {
      const text = textBySource.get(definition.source);
      if (text) {
        try {
          await beforeLargeParse(text);
        } catch {
          return localEconomicOutlook(latestSuccessful?.payload ?? cached);
        }
      }
      try {
        const indicator = indicatorFromSources(definition, absHeadlineSettled.series, checkedAt, () => {
          if (!text) throw new Error(sourceErrorByKey.get(definition.source) ?? 'unavailable');
          return timedParse(URLS[definition.source], () => parseOfficialData(URLS[definition.source],
            () => parseRbaSeriesCsv(text, definition.seriesId, tableCache)));
        }, (failure) => {
          quarterlyFailures.push(
            `${definition.label}: quarterly table ${String((failure as Error)?.message ?? failure)}`,
          );
        });
        indicatorEntries.push({ definition, indicator, error: null });
      } catch (error) {
        indicatorEntries.push({
          definition,
          indicator: null,
          error: `${definition.label}: ${String((error as Error)?.message ?? error)}`,
        });
      }
    }

    const fetchMs = Math.max(0, Math.round(fetchElapsedMs));
    parseMs = Math.round(parseMs);
    const slowRefresh = slowRefreshMessage(fetchMs, parseMs, slowest);
    if (slowRefresh) debugLog.warn('economic-outlook', slowRefresh);
    const forecastEntry = forecastSettled;
    const cashRateEntry = cashRateSettled;

    const errors = indicatorEntries.flatMap((entry) => (entry.error ? [entry.error] : []));
    if (forecastEntry.error) errors.push(forecastEntry.error);
    if (cashRateEntry.error) errors.push(cashRateEntry.error);
    if (absHeadlineSettled.error) errors.push(absHeadlineSettled.error);
    errors.push(...quarterlyFailures);
    const refreshedCount = indicatorEntries.filter((entry) => entry.indicator).length;

    if (refreshedCount === 0) {
      if (force || !cached) {
        throw new Error(errors.join(' · ') || 'Official economic data could not be refreshed');
      }
      return commitEconomicResult(sequence, {
        ...cached,
        checkedAt,
        refreshStatus: 'offline' as const,
        refreshErrors: errors,
        // The indicators are offline, but a forecast request that succeeded without a
        // forecast still withdraws the cached one.
        cashRateForecast: forecastEntry.error ? cached.cashRateForecast : forecastEntry.forecast,
      }, !forecastEntry.error, auditGeneration, cached);
    }

    const cachedById = new Map(cached?.indicators.map((indicator) => [indicator.id, indicator]));
    const regressedIds = new Set<EconomicIndicatorId>();
    for (const entry of indicatorEntries) {
      if (!entry.indicator) continue;
      const previous = cachedById.get(entry.definition.id);
      const freshDate = entry.indicator.points.at(-1)?.date ?? '';
      const previousDate = previous?.points.at(-1)?.date ?? '';
      if (previous && freshDate < previousDate) {
        regressedIds.add(entry.definition.id);
        errors.push(`${entry.definition.label}: older official response ignored`);
      }
    }
    const indicators = indicatorEntries.flatMap((entry) => {
      const previous = cachedById.get(entry.definition.id);
      if (!entry.indicator) return previous ? [previous] : [];
      if (regressedIds.has(entry.definition.id) && previous) return [previous];
      const missingQuarterlyHistory = entry.indicator.points === absHeadlineSettled.series?.points;
      return [newestIndicator(entry.indicator, previous, missingQuarterlyHistory)];
    });
    const acceptedCount = refreshedCount - regressedIds.size;
    const cashRateHistory = cashRateEntry.history?.length
      ? cashRateEntry.history
      : cached?.cashRateHistory;
    const refreshStatus = acceptedCount === INDICATOR_DEFINITIONS.length
      && forecastEntry.forecast !== null && !forecastEntry.error
      && !cashRateEntry.error && !absHeadlineSettled.error && !quarterlyFailures.length
      ? 'current'
      : 'partial';
    const fresh: EconomicOutlookPayload = {
      schema_version: 2,
      fetchedAt: checkedAt,
      checkedAt,
      refreshStatus,
      refreshErrors: errors.length ? errors : undefined,
      indicators,
      // Reuse the cached forecast only when the request failed; a successful response
      // that no longer carries a forecast must not keep showing the old one as current.
      cashRateForecast: forecastEntry.error ? cached?.cashRateForecast ?? null : forecastEntry.forecast,
      cashRateHistory,
    };
    return commitEconomicResult(sequence, fresh, true, auditGeneration, cached);
  })();
  const tracked = run.finally(() => {
    if (inFlight?.promise === tracked) inFlight = null;
  });
  inFlight = { promise: tracked, force, auditGeneration };
  return tracked;
}
