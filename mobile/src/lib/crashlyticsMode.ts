// Expo inlines this public build flag. It is deliberately not a secret.
export const CRASH_REPORTS_AVAILABLE: boolean = process.env.EXPO_PUBLIC_AR_APP_CRASHLYTICS_ENABLED === '1';
