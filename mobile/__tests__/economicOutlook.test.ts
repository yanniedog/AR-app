import {
  absPeriodToIsoDate,
  buildEconomicOutlookFromCsv,
  cashRateTargetSteps,
  economicSignal,
  EconomicOutlookUnavailableError,
  type EconomicOutlookPayload,
  loadEconomicOutlook,
  parseAbsCpiCsv,
  parseCashForecastCsv,
  parseCashRateTargetCsv,
  parseRbaSeriesCsv,
  preferNewerSeries,
  resetEconomicOutlookRuntimeCacheForTests,
  slowRefreshMessage,
} from '../src/data/economicOutlook';
import { debugLog } from '../src/lib/debugLog';
import * as yieldModule from '../src/lib/yieldToUi';
import { cache } from '../src/data/cache';
import { getLocalAppHealthAuditGeneration, isLocalAppHealthAudit } from '../src/lib/appHealthTransportGuard';

jest.mock('../src/lib/appHealthTransportGuard', () => ({
  isLocalAppHealthAudit: jest.fn(() => false),
  getLocalAppHealthAuditGeneration: jest.fn(() => 0),
}));

function seriesCsv(seriesId: string, values: [string, number][], publication = '30-Apr-2026') {
  return multiSeriesCsv([{ id: seriesId, values }], publication);
}

/** Multi-column RBA table fixture (one publication date shared across columns). */
function multiSeriesCsv(
  columns: { id: string; values: [string, number][] }[],
  publication = '30-Apr-2026',
) {
  const dates = [...new Set(columns.flatMap((column) => column.values.map(([date]) => date)))].sort(
    (a, b) => {
      const toIso = (value: string) => {
        const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
        if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
        const named = /^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/.exec(value);
        if (!named) return value;
        const month = {
          jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
          jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
        }[named[2].toLowerCase()];
        return month ? `${named[3]}-${month}-${named[1].padStart(2, '0')}` : value;
      };
      return toIso(a).localeCompare(toIso(b));
    },
  );
  const byId = new Map(
    columns.map((column) => [column.id, new Map(column.values)] as const),
  );
  return [
    'TABLE',
    `Publication date,${columns.map(() => publication).join(',')}`,
    `Series ID,${columns.map((column) => column.id).join(',')}`,
    ...dates.map((date) =>
      `${date},${columns.map((column) => {
        const value = byId.get(column.id)?.get(date);
        return value == null ? '' : String(value);
      }).join(',')}`,
    ),
  ].join('\r\n');
}

function inflationCsv(values: [string, number][], publication?: string) {
  return multiSeriesCsv([
    { id: 'GCPIOCPMTMYP', values },
    {
      id: 'GCPIAGYP',
      values: values.map(([date, value]) => [date, Math.round((value + 0.4) * 10) / 10] as [string, number]),
    },
  ], publication);
}

function labourCsv(values: [string, number][], publication?: string) {
  return multiSeriesCsv([
    { id: 'GLFSURSA', values },
    {
      id: 'GLFSPRSA',
      values: values.map(([date, value]) => [date, Math.round((66 + value * 0.1) * 10) / 10] as [string, number]),
    },
    {
      id: 'GLFSEPTSYP',
      values: values.map(([date, value]) => [date, Math.round((2.2 + (value - 4) * 0.5) * 10) / 10] as [string, number]),
    },
  ], publication);
}

function expectationsCsv(values: [string, number][], publication?: string) {
  return multiSeriesCsv([
    { id: 'GMAREXPY', values },
    {
      id: 'GCONEXP',
      values: values.map(([date, value]) => [date, Math.round((value + 1.8) * 10) / 10] as [string, number]),
    },
  ], publication);
}

function wagesCsv(values: [string, number][], publication?: string) {
  return seriesCsv('GWPIYP', values, publication);
}

function cashRateCsv(values: [string, number][], publication = '28-Jul-2026') {
  return multiSeriesCsv([{ id: 'FIRMMCRTD', values }], publication);
}

function absHeadlineCsv(values: [string, number][]) {
  return [
    'DATAFLOW,MEASURE,INDEX,TSEST,REGION,FREQ,TIME_PERIOD,OBS_VALUE,UNIT_MEASURE',
    ...values.map(
      ([period, value]) =>
        `ABS:CPI(2.0.0),3,10001,10,50,M,${period},${value},PCT`,
    ),
  ].join('\n');
}

const cashCsv = [
  'J1 MARKET ECONOMISTS FORECASTS',
  'Publication date,08-May-2026,08-May-2026',
  'Series ID,JCRTQF,JCRFMED',
  '01/02/2026,01/06/2026,4.10',
  '01/05/2026,01/06/2026,4.20',
  '01/05/2026,01/12/2026,3.95',
].join('\n');

const defaultCashRateHistory = cashRateCsv([
  ['04-May-2022', 0.35],
  ['05-May-2022', 0.35],
  ['08-Jun-2022', 0.85],
  ['09-Jun-2022', 0.85],
  ['06-May-2026', 4.35],
  ['07-May-2026', 4.35],
]);

function csvForUrl(url: string, overrides?: {
  inflation?: string;
  labour?: string;
  wages?: string;
  expectations?: string;
  cashForecast?: string;
  cashRate?: string;
  absHeadline?: string;
}) {
  if (url.includes('data.api.abs.gov.au') || url.includes('ABS,CPI')) {
    return overrides?.absHeadline ?? absHeadlineCsv([
      ['2026-04', 4.2],
      ['2026-05', 4.0],
      ['2026-06', 3.8],
    ]);
  }
  if (url.includes('g1-data')) return overrides?.inflation ?? inflationCsv([['31/03/2026', 3.1]]);
  if (url.includes('g3-data')) return overrides?.expectations ?? expectationsCsv([['31/03/2026', 2.7]]);
  if (url.includes('h5-data')) {
    return overrides?.labour ?? labourCsv([
      ['31/10/2025', 4.0], ['30/11/2025', 4.0], ['31/12/2025', 4.0],
      ['31/01/2026', 4.1], ['28/02/2026', 4.1], ['31/03/2026', 4.1], ['30/04/2026', 4.1],
    ]);
  }
  if (url.includes('h4-data')) return overrides?.wages ?? wagesCsv([['31/03/2026', 3.2]]);
  if (url.includes('j1-cash-rate')) return overrides?.cashForecast ?? cashCsv;
  if (url.includes('f1-data')) return overrides?.cashRate ?? defaultCashRateHistory;
  throw new Error(`unexpected economic URL ${url}`);
}

function mockCsvResponse(url: string, overrides?: Parameters<typeof csvForUrl>[1]): Response {
  return {
    ok: true,
    headers: { get: () => null },
    text: async () => csvForUrl(url, overrides),
  } as unknown as Response;
}

function fullOutlookCsv(fetchedAt = '2026-07-16T00:00:00.000Z') {
  return buildEconomicOutlookFromCsv({
    inflation: inflationCsv([['31/03/2026', 3.1]]),
    labour: labourCsv([
      ['31/10/2025', 4.0], ['30/11/2025', 4.0], ['31/12/2025', 4.0],
      ['31/01/2026', 4.1], ['28/02/2026', 4.1], ['31/03/2026', 4.1], ['30/04/2026', 4.1],
    ]),
    wages: wagesCsv([['31/03/2026', 3.2]]),
    expectations: expectationsCsv([['31/03/2026', 2.7]]),
    cashForecast: cashCsv,
    cashRate: defaultCashRateHistory,
  }, fetchedAt);
}

describe('economic outlook', () => {
  beforeEach(() => {
    resetEconomicOutlookRuntimeCacheForTests();
    jest.mocked(isLocalAppHealthAudit).mockReturnValue(false);
    jest.mocked(getLocalAppHealthAuditGeneration).mockReturnValue(0);
  });
  afterEach(() => jest.restoreAllMocks());

  it('parses a named sparse RBA CSV series and publication date', () => {
    const parsed = parseRbaSeriesCsv(
      seriesCsv('TEST', [['31/12/2025', 3.2], ['31/03/2026', 2.9]]),
      'TEST',
    );
    expect(parsed.publicationDate).toBe('2026-04-30');
    expect(parsed.points).toEqual([
      { date: '2025-12-31', value: 3.2 },
      { date: '2026-03-31', value: 2.9 },
    ]);
  });

  it('normalises single-digit RBA observation and publication dates', () => {
    const parsed = parseRbaSeriesCsv(seriesCsv('TEST', [['1/6/2026', 3.1]], '5-May-2026'), 'TEST');
    expect(parsed.publicationDate).toBe('2026-05-05');
    expect(parsed.points).toEqual([{ date: '2026-06-01', value: 3.1 }]);
  });

  it('keeps only the latest economist survey vintage', () => {
    expect(parseCashForecastCsv(cashCsv)).toEqual({
      surveyDate: '2026-05-01',
      publicationDate: '2026-05-08',
      points: [
        { date: '2026-06-01', value: 4.2 },
        { date: '2026-12-01', value: 3.95 },
      ],
    });
  });

  it('parses ABS monthly CPI year-ended percentages and period dates', () => {
    expect(absPeriodToIsoDate('2026-06')).toBe('2026-06-30');
    expect(absPeriodToIsoDate('2026-Q2')).toBe('2026-06-30');
    const parsed = parseAbsCpiCsv(
      absHeadlineCsv([
        ['2026-04', 4.2],
        ['2026-05', 4.0],
        ['2026-06', 3.8],
      ]),
      '2026-07-29',
    );
    expect(parsed.sourceAgency).toBe('abs');
    expect(parsed.publicationDate).toBe('2026-07-29');
    expect(parsed.points.at(-1)).toEqual({ date: '2026-06-30', value: 3.8 });
  });

  it('prefers ABS headline CPI when it is newer than RBA G1', () => {
    const model = buildEconomicOutlookFromCsv({
      inflation: inflationCsv([['31/03/2026', 3.1]]),
      labour: labourCsv([['30/04/2026', 4.1]]),
      wages: wagesCsv([['31/03/2026', 3.2]]),
      expectations: expectationsCsv([['31/03/2026', 2.7]]),
      cashForecast: cashCsv,
      cashRate: defaultCashRateHistory,
      absHeadline: absHeadlineCsv([
        ['2026-05', 4.0],
        ['2026-06', 3.8],
      ]),
      absHeadlinePublicationDate: '2026-07-29',
    });
    const headline = model.indicators.find((item) => item.id === 'headline_inflation');
    expect(headline?.sourceAgency).toBe('abs');
    expect(headline?.frequency).toBe('monthly');
    expect(headline?.points[0]).toEqual({ date: '2026-03-31', value: 3.5, cpiSource: 'rba-quarterly' });
    expect(headline?.points.at(-1)).toEqual({ date: '2026-06-30', value: 3.8, cpiSource: 'abs-monthly' });
    expect(headline?.publicationDate).toBe('2026-07-29');
    expect(preferNewerSeries(
      parseAbsCpiCsv(absHeadlineCsv([['2026-06', 3.8]]), '2026-07-29'),
      parseRbaSeriesCsv(seriesCsv('GCPIAGYP', [['31/03/2026', 4.1], ['30/06/2026', 4.5]]), 'GCPIAGYP'),
    ).points).toEqual([{ date: '2026-03-31', value: 4.1, cpiSource: 'rba-quarterly' }, { date: '2026-06-30', value: 3.8, cpiSource: 'abs-monthly', quarterlyCpiValue: 4.5 }]);
  });

  it('retains and attributes monthly observations when quarterly G1 is later', () => {
    const selected = preferNewerSeries(parseAbsCpiCsv(absHeadlineCsv([['2026-02', 4.0]])),
      parseRbaSeriesCsv(seriesCsv('GCPIAGYP', [['31/03/2026', 4.1]]), 'GCPIAGYP'));
    expect(selected.sourceAgency).toBe('rba');
    expect(selected.points).toEqual([
      { date: '2026-02-28', value: 4.0, cpiSource: 'abs-monthly' },
      { date: '2026-03-31', value: 4.1, cpiSource: 'rba-quarterly' },
    ]);
  });

  it('falls back to RBA headline when ABS CPI is unavailable', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('data.api.abs.gov.au') || url.includes('ABS,CPI')) {
        throw new Error('ABS offline');
      }
      return mockCsvResponse(url);
    });

    const outlook = await loadEconomicOutlook(true);
    const headline = outlook.indicators.find((item) => item.id === 'headline_inflation');
    expect(headline?.sourceAgency).toBe('rba');
    expect(headline?.points.at(-1)?.date).toBe('2026-03-31');
    expect(outlook.refreshStatus).toBe('partial');
    expect(outlook.refreshErrors).toEqual(
      expect.arrayContaining([expect.stringContaining('ABS headline CPI')]),
    );
  });

  it.each(['unavailable', 'malformed'])('keeps monthly CPI when the quarterly table is %s', async mode => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async input => {
      const url = String(input);
      if (url.includes('g1-data') && mode === 'unavailable') throw Error('G1 unavailable');
      return mockCsvResponse(url, { inflation: 'invalid' });
    });
    const outlook = await loadEconomicOutlook(true);
    expect(outlook.indicators.find(item => item.id === 'headline_inflation')).toMatchObject({
      sourceAgency: 'abs', observationDate: '2026-06-30', publicationDate: '', status: 'stale',
    });
    expect(outlook.refreshStatus).toBe('partial');
  });

  it('reports partial coverage when G1 lacks the headline CPI column', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const underlyingOnly = multiSeriesCsv([
      { id: 'GCPIOCPMTMYP', values: [['31/03/2026', 3.1], ['30/06/2026', 3.2]] },
    ]);
    jest.spyOn(global, 'fetch').mockImplementation(async input => {
      const url = String(input);
      return mockCsvResponse(url, { inflation: underlyingOnly });
    });
    const outlook = await loadEconomicOutlook(true);
    expect(outlook.indicators.find(item => item.id === 'headline_inflation')).toMatchObject({ sourceAgency: 'abs' });
    expect(outlook.refreshStatus).toBe('partial');
    expect(outlook.refreshErrors).toEqual(
      expect.arrayContaining([expect.stringContaining('quarterly table')]),
    );
  });

  it('keeps cached quarterly readings inside the ABS range when quarterly G1 fails', async () => {
    const previous = fullOutlookCsv();
    const headline = previous.indicators.find(item => item.id === 'headline_inflation')!;
    Object.assign(headline, { sourceAgency: 'rba', publicationDate: '2026-07-22', frequency: 'quarterly',
      points: [
        { date: '2013-03-31', value: 2.6, cpiSource: 'rba-quarterly' },
        { date: '2026-05-15', value: 4.4, cpiSource: 'rba-quarterly' },
        { date: '2026-06-30', value: 4.5, cpiSource: 'rba-quarterly' },
      ] });
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(previous);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async input => {
      const url = String(input);
      if (url.includes('g1-data')) throw Error('G1 unavailable');
      return mockCsvResponse(url);
    });
    const outlook = await loadEconomicOutlook(true);
    const points = outlook.indicators.find(item => item.id === 'headline_inflation')!.points;
    expect(points[0]).toMatchObject({ date: '2013-03-31', value: 2.6 });
    expect(points).toEqual(expect.arrayContaining([
      expect.objectContaining({ date: '2026-05-15', value: 4.4, cpiSource: 'rba-quarterly' }),
    ]));
    expect(points.at(-1)).toMatchObject({ date: '2026-06-30', value: 3.8, cpiSource: 'abs-monthly', quarterlyCpiValue: 4.5 });
  });

  it('preserves the verified publication date across unchanged ABS responses without headers', async () => {
    const previous = fullOutlookCsv();
    const headline = previous.indicators.find(item => item.id === 'headline_inflation')!;
    Object.assign(headline, { sourceAgency: 'abs', publicationDate: '2026-07-22', frequency: 'monthly',
      points: [{ date: '2013-03-31', value: 2.6 }, { date: '2026-06-30', value: 3.8 }] });
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(previous);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async input => mockCsvResponse(String(input), { inflation: 'unavailable' }));
    const outlook = await loadEconomicOutlook(true);
    const updated = outlook.indicators.find(item => item.id === 'headline_inflation');
    expect(updated?.publicationDate).toBe('2026-07-22');
    expect(updated?.points[0]).toMatchObject({ date: '2013-03-31', value: 2.6 });
  });

  it('reuses a recent current model in memory on rapid screen refocus', async () => {
    const readSpy = jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const fetchSpy = jest.spyOn(global, 'fetch').mockImplementation(async (input) =>
      mockCsvResponse(String(input)),
    );

    const first = await loadEconomicOutlook(true);
    expect(fetchSpy).toHaveBeenCalledTimes(7);
    expect(fetchSpy.mock.calls.every(([, init]) => init?.method === 'GET' && init.credentials === 'omit'
      && JSON.stringify(init.headers) === JSON.stringify({ Accept: 'text/csv' }) && init.body == null)).toBe(true);
    readSpy.mockClear();
    fetchSpy.mockClear();
    const second = await loadEconomicOutlook(false);

    expect(second).toBe(first);
    expect(readSpy).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('keeps cached ABS headline when refresh falls back to RBA on the same observation', async () => {
    const cached = buildEconomicOutlookFromCsv({
      inflation: inflationCsv([['30/06/2026', 3.4]]),
      labour: labourCsv([['30/06/2026', 4.1]]),
      wages: wagesCsv([['30/06/2026', 3.2]]),
      expectations: expectationsCsv([['30/06/2026', 2.7]]),
      cashForecast: cashCsv,
      cashRate: defaultCashRateHistory,
      absHeadline: absHeadlineCsv([
        ['2026-05', 4.0],
        ['2026-06', 3.8],
      ]),
      absHeadlinePublicationDate: '2026-07-20',
    }, '2026-07-20T00:00:00.000Z');
    const cachedHeadline = cached.indicators.find((item) => item.id === 'headline_inflation');
    expect(cachedHeadline?.sourceAgency).toBe('abs');
    expect(cachedHeadline?.points.at(-1)).toEqual({ date: '2026-06-30', value: 3.8, cpiSource: 'abs-monthly', quarterlyCpiValue: 3.8 });

    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('data.api.abs.gov.au') || url.includes('ABS,CPI')) {
        throw new Error('ABS offline');
      }
      return mockCsvResponse(url, {
        // Same June observation as cached ABS, with a newer RBA publication stamp.
        inflation: inflationCsv([['30/06/2026', 3.4]], '29-Jul-2026'),
        labour: labourCsv([['30/06/2026', 4.1]], '29-Jul-2026'),
        wages: wagesCsv([['30/06/2026', 3.2]], '29-Jul-2026'),
        expectations: expectationsCsv([['30/06/2026', 2.7]], '29-Jul-2026'),
      });
    });

    const outlook = await loadEconomicOutlook(true);
    const headline = outlook.indicators.find((item) => item.id === 'headline_inflation');
    expect(headline?.sourceAgency).toBe('abs');
    expect(headline?.points.at(-1)).toEqual({ date: '2026-06-30', value: 3.8, cpiSource: 'abs-monthly', quarterlyCpiValue: 3.8 });
    expect(headline?.publicationDate).toBe('2026-07-20');
    expect(outlook.refreshErrors).toEqual(
      expect.arrayContaining([expect.stringContaining('ABS headline CPI')]),
    );
  });

  it('expresses directional pressure without manufacturing a probability', () => {
    expect(economicSignal('underlying_inflation', [{ date: '2026-03-31', value: 3.4 }]).direction).toBe('higher');
    expect(economicSignal('inflation_expectations', [{ date: '2026-03-31', value: 2.5 }]).direction).toBe('balanced');
    expect(
      economicSignal('unemployment', [
        { date: '2025-10-31', value: 3.9 },
        { date: '2025-11-30', value: 4.0 },
        { date: '2025-12-31', value: 4.0 },
        { date: '2026-01-31', value: 4.0 },
        { date: '2026-02-28', value: 4.1 },
        { date: '2026-03-31', value: 4.1 },
        { date: '2026-04-30', value: 4.2 },
      ]).direction,
    ).toBe('lower');
  });

  it('builds the policy-indicator model from sparse official tables', () => {
    const model = fullOutlookCsv();
    expect(model.indicators.map((indicator) => indicator.id)).toEqual([
      'underlying_inflation',
      'headline_inflation',
      'unemployment',
      'participation',
      'employment_growth',
      'wages',
      'inflation_expectations',
      'consumer_inflation_expectations',
    ]);
    expect(model.cashRateForecast?.points).toHaveLength(2);
    expect(model.cashRateHistory).toEqual([
      { date: '2022-05-04', value: 0.35 },
      { date: '2022-06-08', value: 0.85 },
      { date: '2026-05-06', value: 4.35 },
    ]);
  });

  it('retains full published history so long chart windows have observations', () => {
    const quarterly = Array.from({ length: 80 }, (_, index) => {
      const year = 2006 + Math.floor(index / 4);
      const month = [3, 6, 9, 12][index % 4];
      const day = month === 3 || month === 12 ? 31 : 30;
      return [
        `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`,
        2 + (index % 7) * 0.1,
      ] as [string, number];
    });
    const monthly = Array.from({ length: 120 }, (_, index) => {
      const date = new Date(Date.UTC(2016, index, 28));
      const dd = String(date.getUTCDate()).padStart(2, '0');
      const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
      return [`${dd}/${mm}/${date.getUTCFullYear()}`, 4 + (index % 5) * 0.1] as [string, number];
    });
    const model = buildEconomicOutlookFromCsv({
      inflation: inflationCsv(quarterly),
      labour: labourCsv(monthly),
      wages: wagesCsv(quarterly),
      expectations: expectationsCsv(quarterly),
      cashForecast: cashCsv,
      cashRate: defaultCashRateHistory,
    });
    expect(model.indicators.find((item) => item.id === 'underlying_inflation')?.points).toHaveLength(80);
    expect(model.indicators.find((item) => item.id === 'unemployment')?.points).toHaveLength(120);
  });

  it('compresses daily cash-rate target observations to decision steps', () => {
    expect(cashRateTargetSteps([
      { date: '2022-06-08', value: 0.85 },
      { date: '2022-05-05', value: 0.35 },
      { date: '2022-05-04', value: 0.35 },
      { date: '2022-06-09', value: 0.85 },
    ])).toEqual([
      { date: '2022-05-04', value: 0.35 },
      { date: '2022-06-08', value: 0.85 },
    ]);
    expect(parseCashRateTargetCsv(defaultCashRateHistory)).toEqual([
      { date: '2022-05-04', value: 0.35 },
      { date: '2022-06-08', value: 0.85 },
      { date: '2026-05-06', value: 4.35 },
    ]);
  });

  it('surfaces a forced refresh failure instead of silently returning cached data', async () => {
    const cached = fullOutlookCsv();
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    jest.spyOn(global, 'fetch').mockRejectedValue(new Error('offline'));

    await expect(loadEconomicOutlook(true)).rejects.toThrow('offline');
  });

  it('starts a forced refresh instead of joining a background refresh already in flight', async () => {
    const cached = buildEconomicOutlookFromCsv({
      inflation: inflationCsv([['31/03/2026', 3.1]]),
      labour: labourCsv([['30/04/2026', 4.1]]),
      wages: wagesCsv([['31/03/2026', 3.2]]),
      expectations: expectationsCsv([['31/03/2026', 2.7]]),
      cashForecast: cashCsv,
      cashRate: defaultCashRateHistory,
    }, '2020-01-01T00:00:00.000Z');
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const backgroundResolvers: (() => void)[] = [];
    const fetchMock = jest.spyOn(global, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (fetchMock.mock.calls.length > 7) return Promise.reject(new Error('forced offline'));
      return new Promise<Response>((resolve) => {
        backgroundResolvers.push(() => resolve(mockCsvResponse(url)));
      });
    });
    const waitForFetchCalls = async (count: number) => {
      for (let attempt = 0; attempt < 20 && fetchMock.mock.calls.length < count; attempt += 1) {
        await Promise.resolve();
      }
      expect(fetchMock).toHaveBeenCalledTimes(count);
    };

    const background = loadEconomicOutlook(false);
    await waitForFetchCalls(7);
    const forced = loadEconomicOutlook(true);
    await waitForFetchCalls(14);
    backgroundResolvers.forEach((resolve) => resolve());

    await expect(forced).rejects.toThrow('forced offline');
    await expect(background).resolves.toMatchObject({ refreshStatus: 'current' });
  });

  it('does not let an older background result overwrite a newer forced refresh', async () => {
    const cached = buildEconomicOutlookFromCsv({
      inflation: inflationCsv([['31/12/2025', 3.3]]),
      labour: labourCsv([['31/12/2025', 4.0]]),
      wages: wagesCsv([['31/12/2025', 3.4]]),
      expectations: expectationsCsv([['31/12/2025', 2.8]]),
      cashForecast: cashCsv,
      cashRate: defaultCashRateHistory,
    }, '2020-01-01T00:00:00.000Z');
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    const writeSpy = jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const backgroundResolvers: (() => void)[] = [];
    const responseFor = (url: string, latest: boolean) => {
      const date = latest ? '30/06/2026' : '31/03/2026';
      return mockCsvResponse(url, {
        inflation: inflationCsv([[date, latest ? 2.9 : 3.1]]),
        expectations: expectationsCsv([[date, 2.7]]),
        labour: labourCsv([[date, 4.1]]),
        wages: wagesCsv([[date, 3.2]]),
        absHeadline: absHeadlineCsv([
          [latest ? '2026-06' : '2026-03', latest ? 2.9 : 3.1],
        ]),
      });
    };
    const fetchMock = jest.spyOn(global, 'fetch').mockImplementation((input) => {
      const url = String(input);
      if (fetchMock.mock.calls.length > 7) return Promise.resolve(responseFor(url, true));
      return new Promise<Response>((resolve) => {
        backgroundResolvers.push(() => resolve(responseFor(url, false)));
      });
    });
    const waitForFetchCalls = async (count: number) => {
      for (let attempt = 0; attempt < 20 && fetchMock.mock.calls.length < count; attempt += 1) {
        await Promise.resolve();
      }
      expect(fetchMock).toHaveBeenCalledTimes(count);
    };

    const background = loadEconomicOutlook(false);
    await waitForFetchCalls(7);
    const forced = loadEconomicOutlook(true);
    await waitForFetchCalls(14);
    const forcedResult = await forced;
    backgroundResolvers.forEach((resolve) => resolve());
    const backgroundResult = await background;

    expect(forcedResult.indicators.find((item) => item.id === 'underlying_inflation')?.points.at(-1))
      .toEqual({ date: '2026-06-30', value: 2.9 });
    expect(backgroundResult).toBe(forcedResult);
    expect(writeSpy).toHaveBeenCalledTimes(1);
    expect(writeSpy.mock.calls[0][0]).toBe(forcedResult);
  });

  it('falls back to a stale cached outlook when a background refresh fails', async () => {
    const cached = fullOutlookCsv('2020-01-01T00:00:00.000Z');
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    jest.spyOn(global, 'fetch').mockRejectedValue(new Error('offline'));

    await expect(loadEconomicOutlook(false)).resolves.toMatchObject({
      fetchedAt: cached.fetchedAt,
      indicators: cached.indicators,
      refreshStatus: 'offline',
      refreshErrors: expect.arrayContaining([
        expect.stringContaining('Underlying inflation: offline'),
      ]),
    });
  });

  it.each([false, true])('uses stale observations without refreshing their timestamp in a local audit (force=%s)', async (force) => {
    const cached = fullOutlookCsv('2020-01-01T00:00:00.000Z');
    jest.mocked(isLocalAppHealthAudit).mockReturnValue(true);
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    const write = jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const fetchSpy = jest.spyOn(global, 'fetch');

    expect(await loadEconomicOutlook(force)).toMatchObject({
      fetchedAt: cached.fetchedAt, checkedAt: cached.checkedAt, indicators: cached.indicators,
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  });

  it('reports absent local observations before attempting any official source', async () => {
    jest.mocked(isLocalAppHealthAudit).mockReturnValue(true);
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    const fetchSpy = jest.spyOn(global, 'fetch');

    await expect(loadEconomicOutlook()).rejects.toBeInstanceOf(EconomicOutlookUnavailableError);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('rechecks local audit mode after reading the saved observations', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockImplementation(async () => {
      jest.mocked(isLocalAppHealthAudit).mockReturnValue(true);
      return null;
    });
    const fetchSpy = jest.spyOn(global, 'fetch');

    await expect(loadEconomicOutlook()).rejects.toBeInstanceOf(EconomicOutlookUnavailableError);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it.each([false, true])('discards online responses crossing a local audit (already ended=%s)', async (ended) => {
    const cached = fullOutlookCsv();
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    const write = jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    let release!: () => void;
    const pending = new Promise<void>((resolve) => { release = resolve; });
    const fetchSpy = jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      await pending;
      return mockCsvResponse(String(input));
    });
    const online = loadEconomicOutlook(true);
    for (let i = 0; i < 20 && !fetchSpy.mock.calls.length; i += 1) await Promise.resolve();
    expect(fetchSpy).toHaveBeenCalledTimes(7);
    jest.mocked(isLocalAppHealthAudit).mockReturnValue(true);
    jest.mocked(getLocalAppHealthAuditGeneration).mockReturnValue(1);
    const local = await loadEconomicOutlook();
    expect(local.checkedAt).toBe(cached.checkedAt);
    expect(fetchSpy).toHaveBeenCalledTimes(7);
    if (ended) jest.mocked(isLocalAppHealthAudit).mockReturnValue(false);
    release();
    const completed = await online;
    expect(completed).toEqual(local);
    expect(completed.checkedAt).toBe(cached.checkedAt);
    expect(write).not.toHaveBeenCalled();
  });

  it('rejects a queued online commit when an audit starts behind an earlier native write', async () => {
    const cached = fullOutlookCsv('2020-01-01T00:00:00.000Z');
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    let finishWrite!: () => void;
    const nativeWrite = new Promise<void>(resolve => { finishWrite = resolve; });
    const write = jest.spyOn(cache, 'writeEconomicOutlook').mockReturnValue(nativeWrite);
    const fetchSpy = jest.spyOn(global, 'fetch').mockImplementation(async input => mockCsvResponse(String(input)));
    const background = loadEconomicOutlook(false);
    for (let i = 0; i < 40 && !write.mock.calls.length; i += 1) await Promise.resolve();
    expect(write).toHaveBeenCalledTimes(1);
    let forcedSettled = false;
    const forced = loadEconomicOutlook(true).then(value => { forcedSettled = true; return value; });
    // Let all second-request responses settle while its serialized commit is blocked.
    for (let i = 0; i < 40; i += 1) await Promise.resolve();
    expect(fetchSpy).toHaveBeenCalledTimes(14);
    expect(forcedSettled).toBe(false);
    jest.mocked(isLocalAppHealthAudit).mockReturnValue(true);
    jest.mocked(getLocalAppHealthAuditGeneration).mockReturnValue(1);
    const local = await loadEconomicOutlook();
    finishWrite();
    expect(await background).toEqual(local);
    expect(await forced).toEqual(local);
    expect(write).toHaveBeenCalledTimes(1);
    expect((await loadEconomicOutlook()).checkedAt).toBe(cached.checkedAt);
  });

  it('keeps the policy indicators when the optional cash forecast fails', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('j1-cash-rate')) throw new Error('forecast unavailable');
      return mockCsvResponse(url);
    });

    const outlook = await loadEconomicOutlook(true);

    expect(outlook.indicators).toHaveLength(8);
    expect(outlook.cashRateForecast).toBeNull();
    expect(outlook.cashRateHistory?.at(-1)).toEqual({ date: '2026-05-06', value: 4.35 });
    expect(outlook.refreshStatus).toBe('partial');
    expect(outlook.refreshErrors).toEqual(
      expect.arrayContaining([expect.stringContaining('forecast unavailable')]),
    );
  });

  it('drops a cached forecast when the official forecast table no longer supplies one', async () => {
    const cached = fullOutlookCsv('2026-07-16T00:00:00.000Z');
    expect(cached.cashRateForecast).not.toBeNull();
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => mockCsvResponse(String(input), {
      cashForecast: 'Title,Unrelated series\nSeries ID,OTHER\n',
    }));

    const outlook = await loadEconomicOutlook(true);

    expect(outlook.cashRateForecast).toBeNull();
    expect(outlook.refreshStatus).toBe('partial');
  });

  it('persists a withdrawn forecast even when every indicator refresh fails', async () => {
    const cached = fullOutlookCsv('2026-07-16T00:00:00.000Z');
    let disk: EconomicOutlookPayload = cached;
    jest.spyOn(cache, 'readEconomicOutlook').mockImplementation(async () => disk);
    jest.spyOn(cache, 'writeEconomicOutlook').mockImplementation(async payload => { disk = payload; });
    const fetch = jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('j1-cash-rate')) return mockCsvResponse(url, { cashForecast: 'Title,Unrelated series\nSeries ID,OTHER\n' });
      throw new Error('offline');
    });

    const outlook = await loadEconomicOutlook(false);

    expect(outlook.refreshStatus).toBe('offline');
    expect(outlook.cashRateForecast).toBeNull();
    resetEconomicOutlookRuntimeCacheForTests();
    fetch.mockRejectedValue(new Error('offline'));
    expect((await loadEconomicOutlook(false)).cashRateForecast).toBeNull();
  });

  it('updates healthy official series when one required table fails', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-07-15T00:00:00.000Z'));
    const aged = buildEconomicOutlookFromCsv({
      inflation: inflationCsv([['31/12/2025', 3.3]]),
      labour: labourCsv([['31/12/2025', 4.0]]),
      wages: wagesCsv([['31/12/2025', 3.4]]),
      expectations: expectationsCsv([['31/12/2025', 2.8]]),
      cashForecast: cashCsv,
      cashRate: defaultCashRateHistory,
    }, '2026-01-01T00:00:00.000Z');
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(aged);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('h4-data')) throw new Error('wages unavailable');
      return mockCsvResponse(url, {
        inflation: inflationCsv([['31/03/2026', 3.1]]),
        expectations: expectationsCsv([['31/03/2026', 2.7]]),
        labour: labourCsv([['31/03/2026', 4.1]]),
      });
    });

    const outlook = await loadEconomicOutlook(false);

    expect(outlook.refreshStatus).toBe('partial');
    expect(outlook.indicators).toHaveLength(8);
    expect(outlook.indicators.find((item) => item.id === 'underlying_inflation')?.points.at(-1)?.date)
      .toBe('2026-03-31');
    expect(outlook.indicators.find((item) => item.id === 'wages')?.points.at(-1)?.date)
      .toBe('2025-12-31');
    expect(outlook.indicators.find((item) => item.id === 'wages')?.status).toBe('current');
    expect(outlook.refreshErrors).toEqual(
      expect.arrayContaining([expect.stringContaining('Wage growth: wages unavailable')]),
    );
  });

  it('does not replace a newer cached observation with an older official response', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-07-15T00:00:00.000Z'));
    const cached = buildEconomicOutlookFromCsv({
      inflation: inflationCsv([['30/06/2026', 3.0]]),
      labour: labourCsv([['30/06/2026', 4.1]]),
      wages: wagesCsv([['30/06/2026', 3.2]]),
      expectations: expectationsCsv([['30/06/2026', 2.7]]),
      cashForecast: cashCsv,
      cashRate: defaultCashRateHistory,
    }, '2026-07-01T00:00:00.000Z');
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      return mockCsvResponse(url, {
        inflation: inflationCsv([['31/03/2026', 3.1]]),
        expectations: expectationsCsv([['30/06/2026', 2.7]]),
        labour: labourCsv([['30/06/2026', 4.1]]),
        wages: wagesCsv([['30/06/2026', 3.2]]),
        // Older ABS than the cached June RBA observation must not regress cache.
        absHeadline: absHeadlineCsv([['2026-03', 3.1]]),
      });
    });

    const outlook = await loadEconomicOutlook(true);
    const inflation = outlook.indicators.find((item) => item.id === 'underlying_inflation');

    expect(outlook.refreshStatus).toBe('partial');
    expect(inflation?.points.at(-1)?.date).toBe('2026-06-30');
    expect(inflation?.status).toBe('current');
    expect(outlook.refreshErrors).toEqual(
      expect.arrayContaining([expect.stringContaining('older official response ignored')]),
    );
  });
  it('reports a slow refresh only above the fetch and parse thresholds', () => {
    expect(slowRefreshMessage(8_000, 400)).toBeNull();
    expect(slowRefreshMessage(8_001, 0)).toBe('slow refresh: fetch 8001 ms, parse 0 ms');
    expect(slowRefreshMessage(0, 401)).toBe('slow refresh: fetch 0 ms, parse 401 ms');
  });

  it('logs a warning when the online fetch phase is slow and stays quiet when it is fast', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const warn = jest.spyOn(debugLog, 'warn').mockImplementation(() => undefined);
    // A fake monotonic clock that only moves when a fetch "takes" time, so parsing always reads as 0 ms.
    let clock = 0;
    jest.spyOn(performance, 'now').mockImplementation(() => clock);
    const fetchSpy = jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      clock += 9_000;
      return mockCsvResponse(String(input));
    });

    await loadEconomicOutlook(true);
    const slow = warn.mock.calls.filter(([tag]) => tag === 'economic-outlook');
    expect(slow).toHaveLength(1);
    const match = /^slow refresh: fetch (\d+) ms, parse (\d+) ms$/.exec(String(slow[0][1]));
    expect(match).not.toBeNull();
    expect(Number(match![1])).toBeGreaterThan(8_000);
    expect(Number(match![2])).toBe(0);

    warn.mockClear();
    resetEconomicOutlookRuntimeCacheForTests();
    fetchSpy.mockImplementation(async (input) => mockCsvResponse(String(input)));
    await loadEconomicOutlook(true);
    expect(warn.mock.calls.filter(([tag]) => tag === 'economic-outlook')).toHaveLength(0);
  });

  it('keeps indicator parse time out of the fetch figure', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const warn = jest.spyOn(debugLog, 'warn').mockImplementation(() => undefined);
    let clock = 0;
    jest.spyOn(performance, 'now').mockImplementation(() => clock);
    let fetches = 0;
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      fetches += 1;
      if (fetches === 1) clock += 8_100;
      return mockCsvResponse(String(input));
    });
    const parseModule = jest.requireActual('../src/data/economicOutlookParse') as typeof import('../src/data/economicOutlookParse');
    const realParse = parseModule.parseRbaSeriesCsv;
    jest.spyOn(parseModule, 'parseRbaSeriesCsv').mockImplementation((text: string, seriesId: string) => {
      clock += 25;
      return realParse(text, seriesId);
    });

    await loadEconomicOutlook(true);
    const slow = warn.mock.calls.filter(([tag]) => tag === 'economic-outlook');
    expect(slow).toHaveLength(1);
    expect(String(slow[0][1])).toBe('slow refresh: fetch 8100 ms, parse 200 ms');
  });

  it('logs a slow save separately from fetch and parse', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    let clock = 0;
    jest.spyOn(performance, 'now').mockImplementation(() => clock);
    jest.spyOn(cache, 'writeEconomicOutlook').mockImplementation(async () => { clock += 700; });
    const warn = jest.spyOn(debugLog, 'warn').mockImplementation(() => undefined);
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => mockCsvResponse(String(input)));

    await loadEconomicOutlook(true);
    const messages = warn.mock.calls.filter(([tag]) => tag === 'economic-outlook').map(([, message]) => String(message));
    expect(messages).toEqual(['slow save: 700 ms']);
  });

  it('does not report time spent queued behind an earlier commit as a slow save', async () => {
    const cached = fullOutlookCsv('2020-01-01T00:00:00.000Z');
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    let clock = 0;
    jest.spyOn(performance, 'now').mockImplementation(() => clock);
    let finishFirstWrite!: () => void;
    const firstWrite = new Promise<void>((resolve) => { finishFirstWrite = resolve; });
    const write = jest.spyOn(cache, 'writeEconomicOutlook')
      .mockImplementationOnce(() => firstWrite)
      .mockImplementation(async () => undefined);
    const warn = jest.spyOn(debugLog, 'warn').mockImplementation(() => undefined);
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => mockCsvResponse(String(input)));

    const first = loadEconomicOutlook(false);
    for (let i = 0; i < 60 && !write.mock.calls.length; i += 1) await Promise.resolve();
    const second = loadEconomicOutlook(true);
    for (let i = 0; i < 60; i += 1) await Promise.resolve();
    clock += 5_000; // the second refresh is queued behind the first write for 5 s
    finishFirstWrite();
    await Promise.all([first, second]);
    expect(write).toHaveBeenCalledTimes(2);
    expect(warn.mock.calls.filter(([tag, message]) => tag === 'economic-outlook' && String(message).startsWith('slow save'))).toHaveLength(1);
    expect(warn).toHaveBeenCalledWith('economic-outlook', 'slow save: 5000 ms');
  });

  it('hands the thread back before parsing a large table but not a small one', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const yielded = jest.spyOn(yieldModule, 'yieldToUi').mockResolvedValue();
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => mockCsvResponse(String(input)));
    const smallOutlook = await loadEconomicOutlook(true);
    expect(yielded).not.toHaveBeenCalled();

    resetEconomicOutlookRuntimeCacheForTests();
    const padding = 'Note,'.concat('x'.repeat(60_000));
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      const body = csvForUrl(url);
      const large = url.includes('h5-data') || url.includes('f1-data');
      return {
        ok: true,
        headers: { get: () => null },
        text: async () => (large ? `${padding}\n${body}` : body),
      } as unknown as Response;
    });
    const parseModule = jest.requireActual('../src/data/economicOutlookParse') as typeof import('../src/data/economicOutlookParse');
    const cashParse = jest.spyOn(parseModule, 'parseCashRateTargetCsv');
    const largeOutlook = await loadEconomicOutlook(true);
    expect(largeOutlook.cashRateHistory).toEqual(smallOutlook.cashRateHistory);
    expect(largeOutlook.indicators.find(item => item.id === 'unemployment')?.points)
      .toEqual(smallOutlook.indicators.find(item => item.id === 'unemployment')?.points);
    expect(largeOutlook.refreshErrors).toEqual(smallOutlook.refreshErrors);
    expect(cashParse).toHaveBeenCalled();
    expect(yielded.mock.invocationCallOrder[0]).toBeLessThan(cashParse.mock.invocationCallOrder[0]);
    // f1 once for the cash rate history, h5 once per labour indicator (three).
    expect(yielded).toHaveBeenCalledTimes(4);
  });

  it('does not parse a large table when an audit starts during the yield', async () => {
    const cached = fullOutlookCsv();
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(cached);
    const write = jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    jest.spyOn(yieldModule, 'yieldToUi').mockImplementation(async () => {
      jest.mocked(isLocalAppHealthAudit).mockReturnValue(true);
    });
    const parseModule = jest.requireActual('../src/data/economicOutlookParse') as typeof import('../src/data/economicOutlookParse');
    const cashParse = jest.spyOn(parseModule, 'parseCashRateTargetCsv');
    const seriesParse = jest.spyOn(parseModule, 'parseRbaSeriesCsv');
    const padding = 'Note,'.concat('x'.repeat(60_000));
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      const body = csvForUrl(url);
      const large = url.includes('h5-data') || url.includes('f1-data');
      return {
        ok: true,
        headers: { get: () => null },
        text: async () => (large ? `${padding}\n${body}` : body),
      } as unknown as Response;
    });
    const result = await loadEconomicOutlook(true);
    expect(result.checkedAt).toBe(cached.checkedAt);
    expect(cashParse).not.toHaveBeenCalled();
    expect(seriesParse).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  });

  it('counts the cash-rate parser as parse time, not fetch time', async () => {
    jest.spyOn(cache, 'readEconomicOutlook').mockResolvedValue(null);
    jest.spyOn(cache, 'writeEconomicOutlook').mockResolvedValue();
    const warn = jest.spyOn(debugLog, 'warn').mockImplementation(() => undefined);
    let clock = 0;
    jest.spyOn(performance, 'now').mockImplementation(() => clock);
    jest.spyOn(global, 'fetch').mockImplementation(async (input) => mockCsvResponse(String(input)));
    const parseModule = jest.requireActual('../src/data/economicOutlookParse') as typeof import('../src/data/economicOutlookParse');
    const realParse = parseModule.parseCashRateTargetCsv;
    jest.spyOn(parseModule, 'parseCashRateTargetCsv').mockImplementation((text: string) => {
      clock += 600;
      return realParse(text);
    });

    await loadEconomicOutlook(true);
    const slow = warn.mock.calls.filter(([tag]) => tag === 'economic-outlook');
    expect(slow).toHaveLength(1);
    expect(String(slow[0][1])).toBe('slow refresh: fetch 0 ms, parse 600 ms (slowest f1-data.csv 600 ms)');
  });
});
