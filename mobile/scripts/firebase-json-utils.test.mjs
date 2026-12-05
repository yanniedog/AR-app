import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

import {
  assertRealGoogleServices,
  isPlaceholderGoogleServices,
  parseGoogleServicesJson,
  requiresRealGoogleServices,
} from './firebase-json-utils.mjs';

const example = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), '..', 'google-services.json.example'),
  'utf8',
);

test('example google-services.json is detected as placeholder', () => {
  const parsed = parseGoogleServicesJson(example, 'example');
  assert.equal(isPlaceholderGoogleServices(parsed), true);
});

test('Play and production profiles require real Firebase config', () => {
  assert.equal(requiresRealGoogleServices({ AR_APP_DISTRIBUTION_CHANNEL: 'play' }), true);
  assert.equal(requiresRealGoogleServices({ EAS_BUILD_PROFILE: 'production' }), true);
  assert.equal(requiresRealGoogleServices({ REQUIRE_REAL_FIREBASE: '1' }), true);
  assert.equal(requiresRealGoogleServices({ AR_APP_DISTRIBUTION_CHANNEL: 'sideload' }), false);
  assert.equal(requiresRealGoogleServices({}), false);
});

test('assertRealGoogleServices hard-fails placeholder under Play', () => {
  const parsed = parseGoogleServicesJson(example, 'example');
  assert.throws(
    () => assertRealGoogleServices(parsed, 'example', { AR_APP_DISTRIBUTION_CHANNEL: 'play' }),
    /placeholder google-services\.json is not allowed/,
  );
  assert.doesNotThrow(() => assertRealGoogleServices(parsed, 'example', { AR_APP_DISTRIBUTION_CHANNEL: 'sideload' }));
});
