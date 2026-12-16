import type { Manifest } from '../types';
import { canonical, hashText } from '../lib/productTermsEngine/validation';

function sortedObject(value: object, encode: (key: string, field: unknown) => string): string {
  return '{' + Object.keys(value).sort().map(key => JSON.stringify(key) + ':' + encode(key, Reflect.get(value, key))).join(',') + '}';
}

function canonicalManifest(value: object): string {
  return sortedObject(value, (name, field) => {
    if (name !== 'core_budget' || !field || typeof field !== 'object' || Array.isArray(field)) {
      return canonical(field, 1);
    }
    // The publisher rounds these ratios to four places. Python JSON retains
    // the .0 on whole floats, which JSON.parse loses. Every other field keeps
    // the strict integer rules shared with financial receipts.
    return sortedObject(field, (key, entry) => {
      if ((key === 'core_utilization' || key === 'utilization_target') &&
          typeof entry === 'number' && entry >= 0 && entry <= 1) {
        return Number.isInteger(entry) ? entry.toFixed(1) : String(entry);
      }
      return canonical(entry, 2);
    });
  });
}

/** Full adopted edition, including revision, timestamps and every routing URL. */
export function payloadManifestIdentity(manifest: Manifest | null): string {
  if (manifest === null) return hashText(canonical(null));
  return hashText(canonicalManifest(manifest));
}

/** Producer preimage: byte identities stay bound when publication URLs change. */
export function payloadBundleIdentity(manifest: Manifest): string {
  const value = Object.fromEntries(Object.entries(manifest).filter(([key]) =>
    !['generated_at', 'tag', 'payload_revision', 'files'].includes(key)));
  value.files = Object.fromEntries(Object.entries(manifest.files).map(([key, file]) =>
    [key, Object.fromEntries(Object.entries(file).filter(([field]) => field !== 'url'))]));
  const history = manifest.bank_rate_history_catalogue;
  // Unrelated capabilities still bind malformed optional metadata verbatim. Its
  // own loader validates the schema; only object descriptors have a routing URL.
  if (history && typeof history === 'object' && !Array.isArray(history)
      && history.file && typeof history.file === 'object' && !Array.isArray(history.file)) value.bank_rate_history_catalogue = {
    ...history,
    file: Object.fromEntries(Object.entries(history.file).filter(([field]) => field !== 'url')),
  };
  const publicRates = manifest.public_rate_catalogue;
  if (publicRates && typeof publicRates === 'object' && !Array.isArray(publicRates)) {
    // Routing changes during immutable publication; byte identities remain frozen.
    const withoutUrls = (file: unknown): unknown => file && typeof file === 'object' && !Array.isArray(file)
      ? Object.fromEntries(Object.entries(file).filter(([field]) => field !== 'url')) : file;
    value.public_rate_catalogue = { ...publicRates, index: withoutUrls(publicRates.index),
      shards: Array.isArray(publicRates.shards) ? publicRates.shards.map(withoutUrls) : publicRates.shards };
  }
  return hashText(canonicalManifest(value));
}
