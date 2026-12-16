import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import fixture from './prepare-android-upgrade.cjs';

const pinned = JSON.parse(readFileSync(new URL('../test-support/selected-rate/28-dates-index.json', import.meta.url)));

function publication(dates) {
  const head = pinned.revision_heads['2026-11-28'];
  return { ...pinned, dates, count: dates.length, min_date: dates[0], latest_date: dates.at(-1),
    revision_heads: Object.fromEntries(dates.map(day => [day, { ...head,
      manifest_url: head.manifest_url.replace('2026-11-28', day) }])) };
}

test('the pinned candidate continues to require a real one-day upgrade', () => {
  const result = fixture.upgradeEditions(pinned, { pinned: true });
  assert.equal(result.elapsedDays, 1);
  assert.equal(result.previousDate, '2026-11-27');
  assert.equal(result.today, '2026-11-28');
  assert.throws(() => fixture.upgradeEditions(publication(['2026-12-14', '2026-12-16']), { pinned: true }),
    /consecutive days/);
});

test('live upgrades use the last two publications even when an older pair is consecutive', () => {
  const raw = publication(['2026-12-13', '2026-12-14', '2026-12-16']);
  const { previousDate, today, elapsedDays } = fixture.upgradeEditions(raw, { pinned: false });
  assert.deepEqual([previousDate, today, elapsedDays], ['2026-12-14', '2026-12-16', 2]);
  const restored = publication(['2026-12-14', '2026-12-15', '2026-12-16']);
  assert.equal(fixture.upgradeEditions(restored, { pinned: false }).previousDate, '2026-12-15');
});

test('an inconsistent live index or a missing known revision cannot be treated as a gap', () => {
  const raw = publication(['2026-12-14', '2026-12-15', '2026-12-16']);
  const incomplete = structuredClone(raw);
  delete incomplete.revision_heads['2026-12-15'];
  for (const value of [incomplete, { ...raw, count: 2 }, { ...raw, latest_date: '2026-12-15' },
    publication(['2026-12-16', '2026-12-14']), publication(['2026-12-14', '2026-12-14', '2026-12-16']),
    publication(['2026-12-16']), publication(['2026-02-30', '2026-03-01'])]) {
    assert.throws(() => fixture.upgradeEditions(value, { pinned: false }), /published/);
  }
});
