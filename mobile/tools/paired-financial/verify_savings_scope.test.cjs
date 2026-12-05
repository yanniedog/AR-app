'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const { validate, paths } = require('./verify_savings_scope.cjs');

test('breadcrumb input admits only the optional string and plain binding', () => {
  const prior = 'function buildBreadcrumbs({ section }: { section: string; }) { return section; }';
  const updated = 'function buildBreadcrumbs({ section, catalogueView }: { section: string; catalogueView?: string; }) { return section; }';
  validate(paths.crumbs, prior, updated);
  for (const changed of [
    updated.replace('catalogueView }', "catalogueView = 'published' }"),
    updated.replace('catalogueView }', 'other: catalogueView }'),
    updated.replace('catalogueView?: string;', 'catalogueView: number;'),
  ])
    assert.throws(() => validate(paths.crumbs, prior, changed));
});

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
    route.replace('Catalogue()', 'Catalogue(view = "published")'),
    "import other from '../lib/other';\n" + route,
    route + '\ndoOtherWork();',
  ])
    assert.throws(() => validate(paths.route, initial, changed));
});

test('multiline call chains match enrolled forms after member-access normalize', () => {
  const base = `export function detailsOnlyCatalogue(core: CorePayload, details: DetailsPayload) {
  const rated = new Set(SECTION_KEYS.flatMap(section => core.sections[section].rates.map(row => row.product_key)));
  return Object.entries(details.products)
    .filter(([key]) => !rated.has(key) && mandatoryProductAllowed(key)).map(([key, detail]) => {
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    return { key, description, ...detailsDisplayIdentity(detail) };
  }).sort((a, b) => (a.name ?? a.key).localeCompare(b.name ?? b.key));
}`;
  const scoped = `export function detailsOnlyCatalogue(core: CorePayload, details: DetailsPayload, section?: 'Savings') {
  const rated = new Set(SECTION_KEYS.flatMap(sectionKey => core.sections[sectionKey].rates.map(row => row.product_key)));
  const entries = [];
  for (const [key, detail] of Object.entries(details.products)) {
    if (rated.has(key) || !mandatoryProductAllowed(key)) continue;
    const identity = detailsDisplayIdentity(detail);
    if (section && identity.productCategory !== 'TRANS_AND_SAVINGS_ACCOUNTS') continue;
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    entries.push({ key, description, ...identity });
  }
  return entries.sort((a, b) => (a.name ?? a.key).localeCompare(b.name ?? b.key));
}`;
  validate(paths.details, base, scoped);
});

test('details-only catalogue keeps its default non-Savings filtering', () => {
  const base = `export function detailsOnlyCatalogue(core: CorePayload, details: DetailsPayload) {
  const rated = new Set(SECTION_KEYS.flatMap(section => core.sections[section].rates.map(row => row.product_key)));
  return Object.entries(details.products).filter(([key]) => !rated.has(key) && mandatoryProductAllowed(key)).map(([key, detail]) => {
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    return { key, description, ...detailsDisplayIdentity(detail) };
  }).sort((a, b) => (a.name ?? a.key).localeCompare(b.name ?? b.key));
}`;
  const scoped = `export function detailsOnlyCatalogue(core: CorePayload, details: DetailsPayload, section?: 'Savings') {
  const rated = new Set(SECTION_KEYS.flatMap(sectionKey => core.sections[sectionKey].rates.map(row => row.product_key)));
  const entries = [];
  for (const [key, detail] of Object.entries(details.products)) {
    if (rated.has(key) || !mandatoryProductAllowed(key)) continue;
    const identity = detailsDisplayIdentity(detail);
    if (section && identity.productCategory !== 'TRANS_AND_SAVINGS_ACCOUNTS') continue;
    const standardized = getStandardizedDetail(detail);
    const description = typeof standardized?.identity.description === 'string'
      ? standardized.identity.description
      : typeof detail.description === 'string'
        ? detail.description
        : '';
    entries.push({ key, description, ...identity });
  }
  return entries.sort((a, b) => (a.name ?? a.key).localeCompare(b.name ?? b.key));
}`;
  validate(paths.details, base, scoped);
  for (const changed of [
    scoped.replace('SECTION_KEYS.flatMap(sectionKey =>', "SECTION_KEYS.flatMap(sectionKey => sectionKey !== 'Savings' ? [] : "),
    scoped.replace('if (section && identity', 'if (identity'),
    scoped.replace('rated.has(key) ||', 'rated.has(key) &&'),
  ])
    assert.throws(() => validate(paths.details, base, changed));
});

test('Savings catalogue control and attributes must match the shipped expressions', () => {
  const prior = `export function RatesWorkspace() {
  return <View><SearchBar value={uiRatesQuery(task)} onChangeText={setQuery} placeholder="Search" accessibilityLabel="Search rates or banks" /><Row id="a" /><Row id="b" />{x}</View>;
}`;
  const shipped = `export function RatesWorkspace() {
  return <View><Row> <View style={{ flex: 1 }}>
    <SearchBar value={uiRatesQuery(task)} onChangeText={setQuery} placeholder="Search" accessibilityLabel="Search rates or banks" /> </View>
    {depositProductCount !== null ? <Button variant="secondary" testID="open-deposit-catalogue"
    style={{ maxWidth: '48%', paddingHorizontal: 8, paddingVertical: 0 }}
    title={uiJoin('All published products', ' · ', uiCount(depositProductCount))}
    onPress={() => router.push({ pathname: '/catalogue', params: { section, view: 'published' } })} /> : null} </Row>
    <Row id="a" testID={section === 'Savings' ? 'product-unlisted:' + encodeURIComponent(item.key) : undefined} />
    <Row id="b" key={section === 'Savings' && availability === 'unlisted' ? \`unlisted-\${section}-\${pagination.page}-\${pageSize}\` : undefined} />{x}</View>;
}`;
  validate(paths.workspace, prior, shipped);
  assert.throws(() => validate(paths.workspace, prior, prior), /number of reviewed Savings search rows/);
  for (const changed of [
    shipped.replace('/> : null}', "/> : <Button testID=\"details\" title=\"Product details\" onPress={() => router.push({ pathname: '/catalogue', params: { section, view: 'published' } })} />}"),
    shipped.replace('/> : null}', '/> : undefined}'),
    shipped.replace('onChangeText={setQuery}', 'onChangeText={ignoreQuery}'),
    shipped.replace("maxWidth: '48%'", "maxWidth: '80%'"),
    shipped.replace("view: 'published'", "view: 'tiers'"),
    shipped.replace("'All published products'", "'All products'"),
    shipped.replace('depositProductCount !== null', 'depositProductCount !== undefined'),
    shipped.replace("section === 'Savings' ? 'product-unlisted:'", "section !== 'Mortgage' ? 'product-unlisted:'"),
    shipped.replace("section === 'Savings' && availability", "section === 'Savings' || availability"),
  ])
    assert.throws(() => validate(paths.workspace, prior, changed));
});
