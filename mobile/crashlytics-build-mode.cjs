const FIREBASE_NATIVE_PACKAGES = Object.freeze(['@react-native-firebase/app', '@react-native-firebase/crashlytics']);
function crashlyticsEnabled() { return process.env.EXPO_PUBLIC_AR_APP_CRASHLYTICS_ENABLED === '1'; }
function assertPausedConfiguration() {
  if (crashlyticsEnabled()) throw new Error('Crashlytics is enabled');
  const app = require('./app.json').expo;
  const config = require('./app.config.js')({ config: app });
  const plugins = config.plugins.map(plugin => Array.isArray(plugin) ? plugin[0] : plugin);
  if (FIREBASE_NATIVE_PACKAGES.some(name => plugins.includes(name)) ||
      config.android?.googleServicesFile || config.ios?.googleServicesFile) {
    throw new Error('Paused Crashlytics configuration still references Firebase');
  }
  const linking = require('./react-native.config.js');
  for (const name of FIREBASE_NATIVE_PACKAGES) {
    const platforms = linking.dependencies?.[name]?.platforms;
    if (platforms?.android !== null || platforms?.ios !== null) throw new Error('Firebase native module is not excluded');
  }
}
module.exports = { FIREBASE_NATIVE_PACKAGES, crashlyticsEnabled, assertPausedConfiguration };
