import { CRASH_REPORTS_AVAILABLE } from './crashlyticsMode';

export const CRASHLYTICS_ERROR_CATEGORIES: Readonly<Record<string, string>> = {
  app: 'app-lifecycle',
  global: 'unhandled-runtime',
  'app-update': 'app-update',
  payload: 'payload',
  store: 'data-store',
  'tracked-rates': 'tracked-rates',
  history: 'history',
  'bank-insights': 'bank-insights',
};

// Kept in lockstep with the protected diagnostics workflow. Every event that
// may enter private maintainer triage carries this exact, non-user identifier.
export const DIAGNOSTICS_PRIVACY_NOTICE_VERSION = '2026-09-03';
export const CRASHLYTICS_PRIVACY_NOTICE_KEY = 'ar_diagnostics_privacy_notice';

/** Legal publisher for Play Console, About, and the public privacy URL. */
export const PUBLISHER_IDENTITY = Object.freeze({
  legalName: 'EyeX Pty Ltd',
  acn: '669 458 306',
  operatingAs: 'Australian Rates',
  supportEmail: 'support@australianrates.com',
  privacyPolicyUrl: 'https://www.australianrates.com/privacy',
  registeredOffice: '8 Bayley St, Glebe TAS 7000, Australia',
});

export const PRIVACY_RUNTIME_POLICY = Object.freeze({
  crashReportsRequireConsent: true,
  crashReportsUseFixedCategoriesOnly: true,
  appHealthAutomaticUpload: true,
  debugLogAutomaticUpload: false,
  sessionReplayCollected: false,
  lenderArtworkUsesVerifiedPayloadUrls: true,
  lenderArtworkRequestIncludesUserInputs: false,
  diagnosticsProcessor: CRASH_REPORTS_AVAILABLE ? 'Google Firebase Crashlytics' : 'None (crash reporting paused)',
  privateMaintainerTriageMayBeEnabled: CRASH_REPORTS_AVAILABLE,
  auditUploadHosts: Object.freeze(['paste.rs', 'paste.c-net.org'] as const),
  publisherLegalName: PUBLISHER_IDENTITY.legalName,
  privacyPolicyUrl: PUBLISHER_IDENTITY.privacyPolicyUrl,
});

/** Play Data Safety + public privacy page must disclose these mobile flows. */
export const PLAY_DATA_SAFETY_FLOWS = Object.freeze({
  crashlytics: CRASH_REPORTS_AVAILABLE
    ? 'Optional Google Firebase Crashlytics crash traces, device/app-build metadata, and fixed technical error categories (opt-in only). When private maintainer triage is enabled, an automatically redacted sample trace may also be copied to a private GitHub issue tracker that only maintainers can access.'
    : 'Crash reporting is paused in this build; no Firebase Crashlytics data is collected.',
  auditUploads:
    'App-health audits the user starts may upload a redacted report to paste.rs or paste.c-net.org (Public upload on by default; can be turned off before running).',
  lenderLogos:
    'When online, lender logos may be fetched over HTTPS from integrity-checked payload URLs; the image host receives ordinary connection metadata such as IP address, not searches, saved rates, profile, or calculator inputs.',
  accounts: 'No user accounts and no Google Sign-In in release builds.',
  sessionReplay: 'Session replay is not collected.',
});

export const OPERATOR_TERMS =
  `${PUBLISHER_IDENTITY.legalName} (ACN ${PUBLISHER_IDENTITY.acn}) operates ${PUBLISHER_IDENTITY.operatingAs}. ` +
  `Registered office: ${PUBLISHER_IDENTITY.registeredOffice}. ` +
  `Support: ${PUBLISHER_IDENTITY.supportEmail}. ` +
  `Public privacy policy: ${PUBLISHER_IDENTITY.privacyPolicyUrl}. ` +
  `Mobile data flows covered there and in-app: ${PLAY_DATA_SAFETY_FLOWS.crashlytics} ` +
  `${PLAY_DATA_SAFETY_FLOWS.auditUploads} ` +
  `${PLAY_DATA_SAFETY_FLOWS.lenderLogos} ` +
  `${PLAY_DATA_SAFETY_FLOWS.accounts} ${PLAY_DATA_SAFETY_FLOWS.sessionReplay}`;

export const OPTIONAL_DIAGNOSTICS_TERMS =
  (CRASH_REPORTS_AVAILABLE ?
  'Only after you opt in, Google Firebase Crashlytics can receive crash traces, device and app-build details, and fixed technical error categories. If private maintainer triage is enabled, an automatically redacted sample trace may also be copied to a private GitHub issue tracker that only maintainers can access and may be retained until that issue is closed or deleted. Automated redaction reduces, but cannot eliminate, the chance that a trace contains identifying details. ' : 'Crash reporting is paused in this build. ') +
  'Audits you start have Public upload enabled by default; you can turn it off before running. After completion, redacted audit diagnostics are sent to paste.rs or paste.c-net.org. These include the complete retained audit report, errors, traces, timing and readiness evidence. Searches, saved rates, profile and calculator inputs, routes, credentials and device identifiers are redacted. The general application journal is included in the audit report in deidentified before-audit and during-audit sections. Secrets, tokens, account numbers, URLs, and paths stay [REDACTED]. Debug log upload remains a separate explicit action. Session replay is not collected.' + (CRASH_REPORTS_AVAILABLE ? ' You can disable crash reports in Settings at any time.' : '');

export const LENDER_ARTWORK_TERMS =
  'When online, Australian Rates may load a lender logo from the public HTTPS address carried in the integrity-checked rates data. The image host receives ordinary connection metadata such as your IP address; the image request does not include your searches, saved rates, profile, or calculator inputs. During an app-health audit, and whenever artwork is unavailable, the app uses bundled artwork or a lender initial mark instead.';
