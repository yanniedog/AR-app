/** Lossless projection for dense CDR rate arrays only. Sparse or malformed
 * records retain v1 with explicit original and exported indices. In v2, a
 * checked zero-based position is the original CDR position and the exported
 * index is exactly one higher. Column positions are part of the wire version.
 * A set bit consumes one value, including null or an empty string. */
export type PackedOfferEvidence = {
  schemaVersion: 2;
  sourceSha256: string;
  path: string;
  count: number;
  entries: unknown[];
  invalidRatePointers?: never;
};

const quote = ['rate', 'comparisonRate', 'currency', 'applicationType', 'applicationFrequency',
  'calculationFrequency', 'additionalValue', 'depositRateType', 'lendingRateType'] as const;
const band = ['minimumValue', 'maximumValue', 'currency', 'unitOfMeasure', 'rateApplicationMethod'] as const;

function fields(values: unknown, columns: readonly string[]) {
  if (!Array.isArray(values) || values.length < 1 || values.length > columns.length + 1) return null;
  const mask: unknown = values[0];
  if (typeof mask !== 'number' || !Number.isSafeInteger(mask) || mask < 0 || mask >= 2 ** columns.length) return null;
  let offset = 1;
  const result: Record<string, string | null> = {};
  for (let i = 0; i < columns.length; i++) {
    if (!(mask & (1 << i))) continue;
    const value: unknown = values[offset++];
    if (value !== null && typeof value !== 'string') return null;
    result[columns[i]] = value;
  }
  return offset === values.length ? result : null;
}

/** Return only the selected record. The ordinary v1 field and provenance
 * checks still apply. Never interpret a partial v2 object as legacy data. */
export function unpackSelectedOffer(input: Record<string, unknown>, index: number, family: 'deposit' | 'lending') {
  const { path, entries } = input;
  const collection = '/' + family + 'Rates';
  if (input.schemaVersion !== 2 || (path !== collection && path !== '/data' + collection)
      || Object.keys(input).some(k => !['schemaVersion', 'sourceSha256', 'path', 'count', 'entries'].includes(k))
      || !Array.isArray(entries) || entries.length > 2048 || input.count !== entries.length
      || !Number.isSafeInteger(index) || index < 1 || index > entries.length) return null;
  // A fresh transport digest alone cannot detect an upstream swap or omission.
  for (const [position, row] of entries.entries()) {
    if (!Array.isArray(row) || row.length !== 4 || row[0] !== position || !Array.isArray(row[1])
        || !Array.isArray(row[3]) || row[3].length > 2048 || row[2] !== row[3].length) return null;
    for (const [i, tier] of row[3].entries()) {
      if (!Array.isArray(tier) || tier[0] !== i || tier.length < 2 || tier.length > band.length + 2) return null;
    }
  }
  const [, rate, , bands] = entries[index - 1];
  const values = fields(rate, quote);
  if (!values) return null;
  const rateSourcePointer = path + '/' + (index - 1);
  const tiers = [];
  for (let i = 0; i < bands.length; i++) {
    const tier = fields(bands[i].slice(1), band);
    if (!tier) return null;
    tiers.push({ tierSourcePointer: rateSourcePointer + '/tiers/' + i, ...tier });
  }
  return { rateFamily: family, rateIndex: index, rateSourcePointer, tiers, ...values };
}
