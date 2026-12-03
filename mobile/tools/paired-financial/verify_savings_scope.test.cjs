'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const { validate, paths } = require('./verify_savings_scope.cjs');

const prior = `export function ProductDetail() {
  const enabled = !saving;
  return <AppText testID={selectedOfferRateId}>{publicResolution ? publicRateText(publicResolution) : formatRate(presentation.primary)}</AppText>;
}`;
const candidate = prior
  .replace(
    'return <AppText',
    `const formattedHero = publicResolution ? publicRateText(publicResolution) : formatRate(presentation.primary);
  const heroRate = exactRateRequested && section === 'Savings' && row.rate !== ''
    && (!publicResolution || publicResolution.status === 'exact') ? uiPublishedDepositRate(row, formattedHero) : formattedHero;
  return <AppText`,
  )
  .replace(
    '{publicResolution ? publicRateText(publicResolution) : formatRate(presentation.primary)}',
    '{heroRate}',
  );

test('precision belongs to the visible selected Savings hero', () => {
  validate(paths.hero, prior, candidate);
  for (const changed of [
    candidate.replace("section === 'Savings'", "section !== 'Mortgage'"),
    candidate.replace('formatRate(presentation.primary)', 'changeHoldings(presentation.primary)'),
    candidate.replace(' : formattedHero;', " : '100%';"),
    candidate.replace("row.rate !== ''", "row.rate !== '' || section === 'TD'"),
    candidate.replace('formatRate(presentation.primary)', 'formatRate(presentation.other)'),
    candidate.replace('!saving', '~saving'),
    candidate.replace('const enabled', 'let enabled'),
    candidate.replace('selectedOfferRateId', 'otherOfferId'),
    candidate.replace('return <AppText', 'changeHoldings(); return <AppText'),
  ])
    assert.throws(() => validate(paths.hero, prior, changed));
});

test('missing legacy navigation fallback and unrelated route module code are refused', () => {
  const initial =
    "export default function LegacyEntry() { return <LegacyRatesRoute defaults={{ availability: 'unlisted' }} />; }";
  const route = `export default function Catalogue() {
    const { section, view, productKey } = useLocalSearchParams();
    return (view === 'published' || view === 'tiers') && section === 'Savings'
      ? <PublishedDeposits section={section} /> : <LegacyRatesRoute defaults={{ availability: 'unlisted' }} />;
  }`;
  validate(paths.route, initial, route);
  for (const changed of [
    route.replace("'unlisted'", "'all'"),
    route.replace("'Savings'", "'TD'"),
    "import other from '../lib/other';\n" + route,
    route + '\ndoOtherWork();',
  ])
    assert.throws(() => validate(paths.route, initial, changed));
});
