/* Fixture programmes publish lastSuccessAt=AS_OF. Catalogue offer rows default
 * asOf to wall-clock Date; after 48h they go stale and discovery.requirements
 * empties while the reviewed expected fixture still requires ['S4']. */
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
  // Preserve Date() without new (returns a string) as well as new Date().
  const callable = new Proxy(FixtureDate, {
    apply(_target, _thisArg, args) {
      return new WallClockDate(...(args.length ? args : [asOfMs])).toString();
    },
  });
  global.Date = callable;
  return () => { global.Date = WallClockDate; };
}

module.exports = { installFixtureClock };
