import type { CorePayload, Manifest } from '../types';
import type { CoreIntegrityContext } from './sectionIntegrity';

// Generated from the actual access, LVR, cohort and detail checks. A change to
// these rules expires old projections, even on same-day payload corrections.
export const BROWSE_COMPILER_SHA = 'bfed28bb13f8df755d299ffad8e3422112c186436af7f76b68fe1a0e32e03318';
export interface BrowseProjection {
  compiler_sha256: string;
  core_sha256: string;
  details_sha256: string;
  count: number;
  bits: string;
  page_bits: string;
}

/** Two bits per product in first occurrence order. Neither product names nor
 * upstream broadly_available flags establish access. Only a selected revision
 * can supply this index, and the full details pass always supersedes it. */
export type BrowseManifest = Manifest & { browse_v1?: BrowseProjection };

interface BrowseSets { allowed: Set<string>; linked: ReadonlySet<string> }
// Reuse the same pass across the store and Rates. A new immutable edition
// invalidates both decisions, including a details-only correction.
const decoded = new WeakMap<CorePayload, { projection: BrowseProjection; sets: BrowseSets }>();

function validBits(bits: string, count: number): boolean {
  return typeof bits === 'string' && bits.length === 2 * Math.ceil(count / 8) && /^[0-9a-f]+$/.test(bits) &&
    (count % 8 === 0 || (parseInt(bits.slice(-2), 16) >> (count % 8)) === 0);
}

export function projectedProducts(core: CorePayload, integrity: CoreIntegrityContext | null | undefined,
  manifest: BrowseManifest): BrowseSets | null {
  const projection = manifest.browse_v1;
  if (!projection || manifest.payload_revision?.schema_version !== 1 || core.schema_version !== 1 ||
      core.run_date !== manifest.run_date || integrity?.core !== core || integrity.runDate !== core.run_date ||
      integrity.quarantines?.countImpacts?.rates !== 0 || integrity.coreSha256 !== manifest.files.core.sha256 ||
      projection.compiler_sha256 !== BROWSE_COMPILER_SHA ||
      projection.core_sha256 !== manifest.files.core.sha256 || projection.details_sha256 !== manifest.files.details.sha256 ||
      !/^[0-9a-f]{64}$/.test(projection.core_sha256) || !/^[0-9a-f]{64}$/.test(projection.details_sha256)) return null;
  const { count, bits, page_bits: pages } = projection;
  if (!Number.isSafeInteger(count) || count < 1 || count > 16384 ||
      !validBits(bits, count) || !validBits(pages, count)) return null;
  const cached = decoded.get(core);
  if (cached?.projection === projection) return cached.sets;
  const seen = new Set<string>(), allowed = new Set<string>(), linked = new Set<string>();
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
      if ((parseInt(pages.slice(offset, offset + 2), 16) >> (index & 7)) & 1) linked.add(key);
    }
  }
  if (seen.size !== count) return null;
  const sets = { allowed, linked };
  decoded.set(core, { projection, sets });
  return sets;
}
