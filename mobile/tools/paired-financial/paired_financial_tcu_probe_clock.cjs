/* Fixture programmes publish lastSuccessAt=AS_OF. Catalogue offer rows default
 * asOf to wall-clock Date; after 48h they go stale and discovery.requirements
 * empties while the reviewed expected fixture still requires ['S4']. */
const STALE_MS = 48 * 60 * 60 * 1000;

function freshnessState(lastSuccessAt, asOf) {
  const now = Date.parse(asOf);
  const lastSuccess = Date.parse(lastSuccessAt);
  if (!Number.isFinite(now) || !Number.isFinite(lastSuccess)) return 'unknown';
  if (lastSuccess > now) return 'unknown';
  if (now - lastSuccess > STALE_MS) return 'stale';
  return 'current';
}

function installFixtureClock(asOf) {
  const asOfMs = Date.parse(asOf);
  if (!Number.isFinite(asOfMs)) throw new Error('invalid fixture asOf');
  const WallClockDate = Date;
  class FixtureDate extends WallClockDate {
    constructor(...args) {
      super(...(args.length ? args : [asOfMs]));
    }
    static now() {
      return asOfMs;
    }
  }
  global.Date = FixtureDate;
  return () => { global.Date = WallClockDate; };
}

module.exports = { STALE_MS, freshnessState, installFixtureClock };
