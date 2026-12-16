import type { CorePayload, Manifest } from '../types';
import type { CoreIntegrityContext } from './sectionIntegrity';

// Generated from the actual access, LVR, cohort and detail checks. A change to
// these rules expires old projections, even on same-day payload corrections.
export const BROWSE_COMPILER_SHA = 'f3a4034cfec33f8ed3cfee6c3823b88b30c7f4caf825566408551fb14e8a9bef';
export interface BrowseProjection {
  compiler_sha256: string;
  core_sha256: string;
  details_sha256: string;
  count: number;
  bits: string;
}

/** One bit per product in first occurrence order. Neither product names nor
 * upstream broadly_available flags establish access. Only a selected revision
 * can supply this index, and the full details pass always supersedes it. */
export type BrowseManifest = Manifest & { browse_v1?: BrowseProjection };

export function projectedProducts(core: CorePayload, integrity: CoreIntegrityContext | null | undefined,
  manifest: BrowseManifest): Set<string> | null {
  const projection = manifest.browse_v1;
  if (!projection || manifest.payload_revision?.schema_version !== 1 || core.schema_version !== 1 ||
      core.run_date !== manifest.run_date || integrity?.core !== core || integrity.runDate !== core.run_date ||
      integrity.quarantines?.countImpacts?.rates !== 0 || integrity.coreSha256 !== manifest.files.core.sha256 ||
      projection.compiler_sha256 !== BROWSE_COMPILER_SHA ||
      projection.core_sha256 !== manifest.files.core.sha256 || projection.details_sha256 !== manifest.files.details.sha256 ||
      !/^[0-9a-f]{64}$/.test(projection.core_sha256) || !/^[0-9a-f]{64}$/.test(projection.details_sha256)) return null;
  const { count, bits } = projection;
  if (!Number.isSafeInteger(count) || count < 1 || count > 16384 || typeof bits !== 'string' ||
      bits.length !== 2 * Math.ceil(count / 8) || !/^[0-9a-f]+$/.test(bits) ||
      (count % 8 && parseInt(bits.slice(-2), 16) >> (count % 8))) return null;
  const seen = new Set<string>(), allowed = new Set<string>();
  for (const section of ['Mortgage', 'Savings', 'TD'] as const) {
    const rows = core.sections[section]?.rates;
    if (!Array.isArray(rows)) return null;
    for (const row of rows) {
      const key = row.product_key;
      if (typeof key !== 'string' || !key) return null;
      if (seen.has(key)) continue;
      const index = seen.size;
      if (index >= count) return null;
      seen.add(key);
      const offset = (index >> 3) * 2;
      if ((parseInt(bits.slice(offset, offset + 2), 16) >> (index & 7)) & 1) allowed.add(key);
    }
  }
  return seen.size === count ? allowed : null;
}
