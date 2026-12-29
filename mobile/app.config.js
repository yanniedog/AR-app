const { crashlyticsEnabled, FIREBASE_NATIVE_PACKAGES } = require('./crashlytics-build-mode.cjs');

/** Keep the package-installer capability out of Google Play builds. */
function normalizeIosInstallUrl(value) {
  const candidate = value?.trim();
  if (!candidate) return undefined;
  try {
    const parsed = new URL(candidate);
    const hostname = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === 'https:'
      && parsed.username === ''
      && parsed.password === ''
      && parsed.port === ''
      && parsed.hash === ''
      && (hostname === 'apps.apple.com' || hostname === 'testflight.apple.com')
    ) return parsed.toString();
  } catch {
    // Fall through to one actionable release-configuration error.
  }
  throw new Error(
    'AR_APP_IOS_INSTALL_URL must be an https://apps.apple.com or https://testflight.apple.com URL',
  );
}

module.exports = ({ config }) => {
  if (Object.prototype.hasOwnProperty.call(config.extra ?? {}, 'payloadDecKeyHex')) {
    throw new Error('Payload keys must be imported on the device, never bundled in app configuration');
  }
  const playManaged = process.env.AR_APP_DISTRIBUTION_CHANNEL === 'play';
  const releaseVersion = (
    process.env.AR_APP_EAS_RELEASE_VERSION ?? process.env.AR_APP_RELEASE_VERSION
  )?.trim();
  const releaseVersionCodeRaw = (
    process.env.AR_APP_EAS_ANDROID_VERSION_CODE ?? process.env.AR_APP_ANDROID_VERSION_CODE
  )?.trim();
  const iosInstallUrl = normalizeIosInstallUrl(process.env.AR_APP_IOS_INSTALL_URL);
  if (Boolean(releaseVersion) !== Boolean(releaseVersionCodeRaw)) {
    throw new Error(
      'AR_APP_RELEASE_VERSION and AR_APP_ANDROID_VERSION_CODE must be provided together',
    );
  }
  const releaseVersionCode = releaseVersionCodeRaw ? Number(releaseVersionCodeRaw) : null;
  if (releaseVersion && !/^\d+\.\d+\.\d+$/.test(releaseVersion)) {
    throw new Error('AR_APP_RELEASE_VERSION must be a numeric semantic version');
  }
  if (releaseVersionCode != null && (!Number.isInteger(releaseVersionCode) || releaseVersionCode < 1)) {
    throw new Error('AR_APP_ANDROID_VERSION_CODE must be a positive integer');
  }
  // Android versionCode is Play-AAB specific. iOS production builds keep
  // AR_APP_DISTRIBUTION_CHANNEL=play but must not require Android release vars.
  const easPlatform = String(process.env.EAS_BUILD_PLATFORM ?? '').trim().toLowerCase();
  if (
    playManaged
    && easPlatform === 'android'
    && (!releaseVersion || releaseVersionCode == null)
  ) {
    throw new Error(
      'Play Android builds require AR_APP_EAS_RELEASE_VERSION and AR_APP_EAS_ANDROID_VERSION_CODE '
      + '(seeded ≥ sideload head). Do not invoke the production EAS Android profile without them.',
    );
  }
  const permissions = new Set(config.android?.permissions ?? []);
  if (playManaged) permissions.delete('REQUEST_INSTALL_PACKAGES');
  else permissions.add('REQUEST_INSTALL_PACKAGES');
  const fontScalePlugin = './plugins/with-main-activity-font-scale';
  const enabled = crashlyticsEnabled();
  const plugins = [...(config.plugins ?? []), './plugins/with-external-link-queries', './plugins/with-rba-trust-anchor']
    .filter(plugin => enabled || !FIREBASE_NATIVE_PACKAGES.includes(Array.isArray(plugin) ? plugin[0] : plugin));
  const android = { ...config.android };
  const ios = { ...config.ios };
  if (!enabled) {
    delete android.googleServicesFile;
    delete ios.googleServicesFile;
  }
  if (!plugins.some(plugin => (Array.isArray(plugin) ? plugin[0] : plugin) === fontScalePlugin)) {
    plugins.push(fontScalePlugin);
  }
  return {
    ...config,
    plugins,
    ios,
    ...(releaseVersion ? { version: releaseVersion } : {}),
    android: {
      ...android,
      ...(releaseVersionCode != null ? { versionCode: releaseVersionCode } : {}),
      permissions: [...permissions],
    },
    extra: {
      ...config.extra,
      selfUpdateEnabled: !playManaged,
      ...(iosInstallUrl ? { iosInstallUrl } : {}),
    },
  };
};
