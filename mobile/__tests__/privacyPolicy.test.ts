import {
  LENDER_ARTWORK_TERMS,
  OPERATOR_TERMS,
  OPTIONAL_DIAGNOSTICS_TERMS,
  PLAY_DATA_SAFETY_FLOWS,
  PRIVACY_RUNTIME_POLICY,
  PUBLISHER_IDENTITY,
} from '../src/lib/privacyPolicy';
import { legalDocumentText } from '../src/lib/uiCopy';

describe('privacy disclosure contract', () => {
  it('matches the fail-closed runtime policy', () => {
    expect(PRIVACY_RUNTIME_POLICY).toEqual(expect.objectContaining({
      crashReportsRequireConsent: true,
      crashReportsUseFixedCategoriesOnly: true,
      appHealthAutomaticUpload: true,
      debugLogAutomaticUpload: false,
      sessionReplayCollected: false,
      publisherLegalName: 'EyeX Pty Ltd',
      privacyPolicyUrl: 'https://www.australianrates.com/privacy',
    }));
    expect(OPTIONAL_DIAGNOSTICS_TERMS).toContain('Only after you opt in');
    expect(OPTIONAL_DIAGNOSTICS_TERMS).toContain('fixed technical error categories');
    expect(OPTIONAL_DIAGNOSTICS_TERMS).toContain('Public upload enabled by default');
    expect(OPTIONAL_DIAGNOSTICS_TERMS).toContain('complete retained audit report, errors, traces, timing and readiness evidence');
    expect(OPTIONAL_DIAGNOSTICS_TERMS).toContain('Session replay is not collected');
    expect(OPTIONAL_DIAGNOSTICS_TERMS).not.toContain('performance-audit summary');
  });

  it('discloses verified remote lender artwork without implying user inputs are sent', () => {
    expect(LENDER_ARTWORK_TERMS).toContain('integrity-checked rates data');
    expect(LENDER_ARTWORK_TERMS).toContain('IP address');
    expect(LENDER_ARTWORK_TERMS).toContain('does not include your searches');
    expect(LENDER_ARTWORK_TERMS).toContain('app-health audit');
  });

  it('names EyeX Pty Ltd and the mobile Data Safety flows for Play', () => {
    expect(PUBLISHER_IDENTITY.legalName).toBe('EyeX Pty Ltd');
    expect(PUBLISHER_IDENTITY.operatingAs).toBe('Australian Rates');
    expect(PUBLISHER_IDENTITY.acn).toBe('669 458 306');
    expect(OPERATOR_TERMS).toContain('EyeX Pty Ltd');
    expect(OPERATOR_TERMS).toContain('operates Australian Rates');
    expect(OPERATOR_TERMS).toContain(PUBLISHER_IDENTITY.privacyPolicyUrl);
    expect(OPERATOR_TERMS).toContain('Firebase Crashlytics');
    expect(OPERATOR_TERMS).toContain('private GitHub issue tracker');
    expect(OPERATOR_TERMS).toContain('paste.rs');
    expect(OPERATOR_TERMS).toContain('lender logos');
    expect(PLAY_DATA_SAFETY_FLOWS.crashlytics).toContain('Crashlytics');
    expect(PLAY_DATA_SAFETY_FLOWS.crashlytics).toContain('private GitHub issue tracker');
    expect(PLAY_DATA_SAFETY_FLOWS.auditUploads).toContain('paste.rs');
    expect(PLAY_DATA_SAFETY_FLOWS.lenderLogos).toContain('HTTPS');
    expect(legalDocumentText('operator')).toBe(OPERATOR_TERMS);
  });
});
