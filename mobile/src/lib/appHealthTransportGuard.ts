import { Platform } from 'react-native';
import { automaticDataUrl } from './automaticDataAccess';
import { APK_ARM_MANIFEST_URL, APK_MANIFEST_URL } from '../config';
import { StandardUrl as URL } from './standardUrl';
import { trustedExternalUrl, type TrustedExternalUrlRequest } from './trustedExternalUrl';
import {
  AppHealthNetworkPolicy,
  AppHealthNetworkPolicyError,
  canonicalOfficialPublicDataUrl,
  executeAppHealthRequest,
  type AppHealthNetworkSessionHandle,
} from './appHealth/networkPolicy';
import type {
  AppHealthAuditMode,
  AppHealthNetworkDecision,
  AppHealthNetworkPurpose,
  AppHealthNetworkSnapshot,
  AppHealthSourceContract,
} from './appHealth/types';

interface XhrPrototype {
  open: (method: string, url: string | URL, ...rest: unknown[]) => void;
  send: (body?: unknown) => void;
}

const guardedFetches = new WeakMap<typeof fetch, AppHealthAuditMode>();
let localAuditGeneration = 0;

/** Invalidates work begun before a local audit, even if it finishes after restore. */
export function getLocalAppHealthAuditGeneration(): number {
  return localAuditGeneration;
}

/** The payload transport must use guarded fetch so final redirects are checked. */
export function hasAppHealthFetchGuard(): boolean {
  return guardedFetches.has(globalThis.fetch);
}

/** Optional cache misses must not initiate downloads during an offline audit. */
export function isLocalAppHealthAudit(): boolean {
  return guardedFetches.get(globalThis.fetch) === 'local';
}

export interface AuditTransportTarget {
  fetch: typeof fetch;
  XMLHttpRequest?: { prototype: XhrPrototype };
}

export interface AppHealthTransportGuard {
  allowManifestAssets(urls: readonly string[]): number;
  allowExternalUrls(requests: readonly TrustedExternalUrlRequest[]): number;
  /** Grants only credential-free GETs of the compiled APK manifest channels. */
  beginAppUpdateMetadata(): () => void;
  snapshot(): AppHealthNetworkSnapshot;
  restore(): AppHealthNetworkSnapshot;
}

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === 'string') return input;
  if ('url' in input) return input.url;
  return String(input);
}

function canonical(value: string): string | null {
  try {
    const url = new URL(value);
    if ([...url.searchParams.entries()].length === 1 && /^\d+$/.test(url.searchParams.get('_') ?? '')) {
      url.search = '';
    }
    url.hostname = url.hostname.toLowerCase();
    return url.toString();
  } catch {
    return null;
  }
}

function purposeFor(url: string, contract: AppHealthSourceContract): AppHealthNetworkPurpose {
  const normalized = canonical(url);
  if (normalized && normalized === canonical(contract.manifestUrl)) return 'manifest';
  if (normalized && normalized === canonical(contract.datesIndexUrl)) return 'dates-index';
  return 'asset';
}

const officialInitKeys = new Set(['method', 'credentials', 'headers', 'signal', 'body']);

function safeOfficialDataInit(init?: RequestInit): boolean {
  if (!init || (Object.getPrototypeOf(init) !== Object.prototype && Object.getPrototypeOf(init) !== null)) return false;
  for (const key of Reflect.ownKeys(init)) {
    const descriptor = Object.getOwnPropertyDescriptor(init, key);
    if (typeof key !== 'string' || !officialInitKeys.has(key) ||
        !descriptor || !Object.hasOwn(descriptor, 'value')) return false;
  }
  if (init.method !== 'GET' || init.credentials !== 'omit' || init.body != null) return false;
  const headers = init.headers;
  if (headers == null) return true;
  if (typeof headers !== 'object' || (Object.getPrototypeOf(headers) !== Object.prototype && Object.getPrototypeOf(headers) !== null)) return false;
  const keys = Reflect.ownKeys(headers);
  if (!keys.length) return true;
  return keys.length === 1 && typeof keys[0] === 'string' && keys[0].toLowerCase() === 'accept'
    && Object.getOwnPropertyDescriptor(headers, keys[0])?.value === 'text/csv';
}

const GITHUB_RELEASE_DELIVERY_HOSTS = new Set([
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

function acceptedFinalFetchUrl(
  requestedUrl: string,
  response: Response,
  contract: AppHealthSourceContract,
  updateManifest = false,
): boolean {
  const finalValue = typeof response.url === 'string' ? response.url : '';
  const requested = canonical(requestedUrl);
  if (!requested || !finalValue) return false;
  const finalCanonical = canonical(finalValue);
  const automatic = automaticDataUrl(requestedUrl);
  // Managed public bytes come directly from their exact Cloudflare service path.
  // A redirect to a release, proxy, sibling file or other host is not accepted.
  if (automatic) return finalCanonical === canonical(automatic);
  if (finalCanonical === requested) return true;
  try {
    const requestedParsed = new URL(requested);
    const finalParsed = new URL(finalValue);
    return (
      requestedParsed.hostname === 'github.com' &&
      (updateManifest || requestedParsed.pathname.startsWith(`/${contract.repo}/releases/download/`)) &&
      finalParsed.protocol === 'https:' &&
      !finalParsed.username &&
      !finalParsed.password &&
      !finalParsed.port &&
      !finalParsed.hash &&
      GITHUB_RELEASE_DELIVERY_HOSTS.has(finalParsed.hostname.toLowerCase())
    );
  } catch {
    return false;
  }
}

/**
 * Install one enforceable transport boundary for the whole audit window.
 * Fetch crosses the allowlist and verifies its final URL. XHR is blocked during
 * audits because React Native does not expose redirects before response data is
 * accepted by callers.
 */
export function installAppHealthTransportGuard(options: {
  target: AuditTransportTarget;
  mode: AppHealthAuditMode;
  contract: AppHealthSourceContract;
  declaredAssetUrls?: readonly string[];
}): AppHealthTransportGuard {
  const { target, mode, contract, declaredAssetUrls } = options;
  const updateManifestUrls = new Set([APK_MANIFEST_URL, APK_ARM_MANIFEST_URL]
    .flatMap(url => { const value = canonical(url); return value ? [value] : []; }));
  const policy = new AppHealthNetworkPolicy();
  const handle: AppHealthNetworkSessionHandle = policy.begin({
    mode,
    contract,
    declaredAssetUrls,
    appUpdateManifestUrls: [...updateManifestUrls],
  });
  const originalFetch = target.fetch;
  const externalRequests = new Map<string, TrustedExternalUrlRequest>();
  let approvedFetchDepth = 0;
  const guardedFetch: typeof fetch = async (input, init) => {
    const url = requestUrl(input);
    const isUpdateManifest = updateManifestUrls.has(canonical(url) ?? '');
    const permittedUpdateManifest = isUpdateManifest && typeof input === 'string' &&
      init?.method === 'GET' && init.credentials === 'omit' && init.body == null && init.headers == null;
    const external = externalRequests.get(url);
    const rangeHeaders = init?.headers as Record<string, string> | undefined;
    const permittedExternal = external && typeof input === 'string' && init?.credentials === 'omit' &&
      init.body == null && (
        (init.method === 'HEAD' && init.headers == null) ||
        // The link checker's one-byte confirmation of an unavailable HEAD.
        (init.method === 'GET' && rangeHeaders != null && !Array.isArray(rangeHeaders) &&
          Object.keys(rangeHeaders).length === 1 && rangeHeaders.Range === 'bytes=0-0'));
    const permittedOfficialData = typeof input === 'string' && canonicalOfficialPublicDataUrl(input) != null
      && safeOfficialDataInit(init);
    const purpose = permittedUpdateManifest ? 'app-update-manifest'
      : permittedExternal ? 'external-link' : permittedOfficialData ? 'official-public-data' : purposeFor(url, contract);
    const response = await executeAppHealthRequest(
      policy,
      handle,
      url,
      purpose,
      () => {
        if (permittedOfficialData || permittedExternal) {
          // React Native's XHR-backed fetch ignores redirect:'error' and
          // redirect:'manual'. Expo's native transport respects redirect mode
          // so cross-domain 3xx hops never resolve as an unallowlisted URL.
          const redirect = permittedOfficialData ? 'error' : 'manual';
          if (Platform.OS === 'web') {
            return Reflect.apply(originalFetch, target, [url, { ...init, redirect }]) as ReturnType<typeof fetch>;
          }
          // Load only on approved native redirect-controlled paths; local audits need no native transport.
          // eslint-disable-next-line @typescript-eslint/no-require-imports
          const { fetch: nativeFetch } = require('expo/fetch') as typeof import('expo/fetch');
          return nativeFetch(url, {
            method: permittedOfficialData ? 'GET' : init?.method,
            credentials: 'omit',
            headers: init?.headers,
            signal: init?.signal ?? undefined,
            redirect,
          });
        }
        // React Native implements fetch on top of XMLHttpRequest. Mark only
        // the synchronous XHR created by this already-authorized fetch call;
        // direct XHR remains blocked because its redirect cannot be verified.
        approvedFetchDepth += 1;
        try {
          const delivery = automaticDataUrl(url);
          const transported = delivery && typeof input !== 'string' && !(input instanceof URL)
            ? new Request(delivery, input) : (delivery ?? input);
          return Reflect.apply(originalFetch, target, [transported, init]) as ReturnType<typeof fetch>;
        } finally {
          approvedFetchDepth -= 1;
        }
      },
    );
    const finalExternal = external && typeof response.url === 'string'
      ? trustedExternalUrl({ ...external, url: response.url }) : null;
    // A manual/opaque redirect is inconclusive and is classified by the link
    // checker. A visible final destination must satisfy the original purpose.
    const acceptedExternal = external &&
      ((response.type === 'opaqueredirect' || (response.status >= 300 && response.status < 400)) ||
        (finalExternal?.ok === true));
    if (!(permittedOfficialData ? response.url === url && response.redirected !== true
      : permittedUpdateManifest ? acceptedFinalFetchUrl(url, response, contract, true)
      : external ? acceptedExternal : acceptedFinalFetchUrl(url, response, contract))) {
      policy.recordPolicyViolation(handle, {
        purpose, requestedUrl: url,
        finalUrl: typeof response.url === 'string' ? response.url : undefined,
        responseStatus: response.status,
      });
      throw new AppHealthNetworkPolicyError({ allowed: false, reason: 'not-allowlisted' });
    }
    return response;
  };
  guardedFetches.set(guardedFetch, options.mode);
  target.fetch = guardedFetch;
  if (mode === 'local' && target === globalThis) localAuditGeneration += 1;

  const xhrPrototype = target.XMLHttpRequest?.prototype;
  const originalOpen = xhrPrototype?.open;
  const originalSend = xhrPrototype?.send;
  const decisions = new WeakMap<object, AppHealthNetworkDecision>();
  const approvedFetchRequests = new WeakSet<object>();
  let guardedOpen: XhrPrototype['open'] | null = null;
  let guardedSend: XhrPrototype['send'] | null = null;
  if (xhrPrototype && originalOpen && originalSend) {
    guardedOpen = function guardedXhrOpen(this: object, method, url, ...rest) {
      if (approvedFetchDepth > 0) {
        approvedFetchRequests.add(this);
        return originalOpen.call(this, method, url, ...rest);
      }
      const rawUrl = String(url);
      decisions.set(this, policy.authorize(handle, rawUrl, purposeFor(rawUrl, contract)));
      return originalOpen.call(this, method, url, ...rest);
    };
    guardedSend = function guardedXhrSend(this: object, body) {
      if (approvedFetchRequests.delete(this)) {
        return originalSend.call(this, body);
      }
      const decision = decisions.get(this) ?? { allowed: false, reason: 'invalid-url' };
      if (!decision.allowed) throw new AppHealthNetworkPolicyError(decision);
      throw new AppHealthNetworkPolicyError(policy.blockAuthorizedTransport(handle, decision));
    };
    xhrPrototype.open = guardedOpen;
    xhrPrototype.send = guardedSend;
  }

  let restored: AppHealthNetworkSnapshot | null = null;
  let updateMetadataActive = false;
  const snapshot = () => policy.snapshot(handle) ?? restored ?? {
    mode,
    authorizationAttempts: 0,
    authorizedAttempts: 0,
    blockedAttempts: 0,
    transportCalls: 0,
    policyViolations: 0,
  };
  return {
    beginAppUpdateMetadata() {
      if (updateMetadataActive) throw new Error('An update metadata check is already active');
      updateMetadataActive = true;
      policy.setAppUpdateManifestAccess(handle, true);
      return () => {
        updateMetadataActive = false;
        policy.setAppUpdateManifestAccess(handle, false);
      };
    },
    allowManifestAssets(urls) {
      return policy.declareAssetUrls(handle, urls);
    },
    allowExternalUrls(requests) {
      const added = policy.declareExternalUrls(handle, requests);
      if (mode === 'live-source') {
        for (const request of requests) {
          const trusted = trustedExternalUrl(request);
          if (trusted.ok) externalRequests.set(trusted.url, request);
        }
      }
      return added;
    },
    snapshot,
    restore() {
      if (target.fetch === guardedFetch) target.fetch = originalFetch;
      if (xhrPrototype && guardedOpen && xhrPrototype.open === guardedOpen) {
        xhrPrototype.open = originalOpen!;
      }
      if (xhrPrototype && guardedSend && xhrPrototype.send === guardedSend) {
        xhrPrototype.send = originalSend!;
      }
      restored = policy.end(handle) ?? snapshot();
      return restored;
    },
  };
}
