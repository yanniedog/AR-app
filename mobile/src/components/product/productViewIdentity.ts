import type { Manifest } from '../../types';
import { hashText } from '../../lib/productTermsEngine/validation';

// For resetting view state only. Published LVR bands can have decimal bounds
// and derived rows can omit a quote. Financial receipts use their own encoder.
export function productViewIdentity(manifest: Manifest | null, ...selection: unknown[]): string {
  return hashText(JSON.stringify([manifest, ...selection]));
}
