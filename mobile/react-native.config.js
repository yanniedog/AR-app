const { crashlyticsEnabled, FIREBASE_NATIVE_PACKAGES } = require('./crashlytics-build-mode.cjs');
module.exports = crashlyticsEnabled() ? {} : {
  // SDK 54 respects these platform-level React Native autolinking exclusions.
  dependencies: Object.fromEntries(FIREBASE_NATIVE_PACKAGES.map(name => [name, {
    platforms: { android: null, ios: null },
  }])),
};
