import type { DetailsPayload } from '../types';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex } from '@noble/hashes/utils';
import { strToU8 } from 'fflate';
import { yieldToUi } from '../lib/yieldToUi';
import { payloadTextChunkEnd } from './payloadUtf8';

import type { OfferProductDetail } from './offerEvidence';
import { jsonContentHash } from '../lib/jsonContentHash';

// Native code already verified the compressed asset. Bind just the fields used
// to join each product's source evidence. Never serialize the whole catalogue.
const offerIdentities = new WeakMap<DetailsPayload, Map<string, string>>();
function offerDigest(detail: OfferProductDetail): string | null {
  if (!detail?.offerEvidence) return null;
  const { standardized } = detail;
  try {
    return jsonContentHash({
      offerEvidence: detail.offerEvidence,
      offerTerms: detail.offerTerms,
      offerEvidenceStatus: detail.offerEvidenceStatus,
      rateConditions: detail.rateConditions,
      provenance: standardized?.sourceProvenance,
      conditions: Array.isArray(standardized?.facts)
        ? standardized.facts.filter(fact => fact?.kind === 'condition') : undefined,
    });
  } catch { return null; }
}

function bindOffers(details: DetailsPayload) {
  const proofs = new Map<string, string>();
  for (const key of Object.keys(details.products ?? {})) {
    const digest = offerDigest(details.products[key]);
    if (digest) proofs.set(key, digest);
  }
  offerIdentities.set(details, proofs);
}

export function verifiedOfferDetail(details: DetailsPayload, key: string): OfferProductDetail | null {
  const proof = offerIdentities.get(details)?.get(key);
  const detail = details.products[key];
  return proof && proof === offerDigest(detail) ? detail : null;
}

// Provenance belongs to the parsed object, not merely the current store manifest.
const identities = new WeakMap<DetailsPayload, string>();
export function bindVerifiedDetails(details: DetailsPayload, assetSha256?: string | null): DetailsPayload {
  if (assetSha256 && /^[a-f0-9]{64}$/.test(assetSha256)) {
    identities.set(details, assetSha256);
    bindOffers(details);
  }
  return details;
}
export function verifiedDetailsSha(details: DetailsPayload): string | null { return identities.get(details) ?? null; }

async function detailsContentSha(text: string): Promise<string> {
  if (text.length < 1024 * 1024) {
    // The pure verified-details binding need not load the native crypto module.
    const Crypto = await import('expo-crypto');
    return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, text);
  }
  // Sending a whole daily catalogue through Expo Crypto adds a full-size Java
  // string and byte array after the download has already been verified.
  const digest = sha256.create();
  for (let start = 0; start < text.length;) {
    const end = payloadTextChunkEnd(text, start);
    digest.update(strToU8(text.slice(start, end)));
    start = end;
    if (start < text.length) await yieldToUi(0);
  }
  return bytesToHex(digest.digest());
}

export async function detailsCacheIdentity(text: string, assetSha256: string) {
  return { schemaVersion: 1, assetSha256, contentSha256: await detailsContentSha(text) };
}
export function cachedContentSha(identity: unknown, expectedSha?: string | null): string | null {
  const saved = identity as { schemaVersion?: unknown; assetSha256?: unknown; contentSha256?: unknown } | null;
  return expectedSha && saved?.schemaVersion === 1 && saved.assetSha256 === expectedSha &&
      typeof saved.contentSha256 === 'string' && /^[a-f0-9]{64}$/.test(saved.contentSha256) ? saved.contentSha256 : null;
}
export async function bindCachedDetails(details: DetailsPayload, text: string, identity: unknown, expectedSha?: string | null): Promise<DetailsPayload> {
  const contentSha = cachedContentSha(identity, expectedSha);
  if (contentSha && contentSha === await detailsContentSha(text)) bindVerifiedDetails(details, expectedSha);
  return details;
}
