import placeholders from './fixtures/published-descriptive-placeholders-20260915.json';
import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import fixture from './fixtures/bankwest-easy-saver-eligibility-20260913.json';
import mortgageFixture from './fixtures/the-mac-bridging-loan-details-20260914.json';
import type { ProductDetail } from '../src/types';
type Inspectable = ReactTestRenderer & { root: any; toJSON: () => unknown };

jest.mock('../src/components/icons/AppIcon', () => 'AppIcon');
jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: jest.fn() }) }));
jest.mock('../src/components/feedback', () => ({}));
jest.mock('../src/components/TouchTarget', () => ({}));
jest.mock('../src/components/product/ProductTermsDisclosure', () => ({ ProductTermsDisclosure: 'ProductTermsDisclosure' }));
jest.mock('../src/components/product/ProductEvidenceDisclosure', () => ({ ProductEvidenceDisclosure: 'ProductEvidenceDisclosure' }));
jest.mock('../src/data/store', () => ({ useStore: (select: (state: object) => unknown) => select({ manifest: null, details: null }) }));
jest.mock('../src/lib/nav', () => ({}));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => ({ colors: {} }) }));
jest.mock('../src/components/ui', () => {
  const React = jest.requireActual<typeof import('react')>('react');
  return {
    AppText: 'AppText', Row: 'Row', Divider: 'Divider', Card: 'Card',
    Disclosure: ({ title, open, onToggle, children }: any) => React.createElement(
      'Disclosure', { title, onToggle, open }, open ? children : null),
  };
});
// eslint-disable-next-line import/first -- platform mocks above
import { ComparisonDisclosures, PersonalCostComparisonDisclosure } from '../src/components/product/ComparisonDisclosures';
import { dedupeDetailItems } from '../src/lib/productUiFacts';

test('real Bankwest detail exposes every published fee and eligibility condition, including zero', () => {
  const detail = fixture.detail as ProductDetail;
  let tree!: Inspectable;
  act(() => { tree = TestRenderer.create(<ComparisonDisclosures
    name="Bankwest Easy Saver" provider="Bankwest" productKey={fixture.rates[0].product_key}
    productDetails={detail} loading={false} />) as Inspectable; });
  const root = tree.root as any;
  const titled = (prefix: string) => root.findAllByType('Disclosure').find((node: any) => String(node.props.title).startsWith(prefix));
  expect(titled('Fees').props.open).toBe(false);
  act(() => titled('Fees').props.onToggle());
  expect(titled('Fees').props.open).toBe(true);
  const rendered = JSON.stringify(tree.toJSON());
  expect(rendered).toContain('$0 · per month');
  expect(rendered).toContain('$40');
  expect(rendered).toContain('Eligibility unverified');
  for (const fee of detail.fees!) if (fee.info) expect(rendered).not.toContain(fee.info);
  expect(titled('Eligibility').props.open).toBe(false);
  act(() => titled('Eligibility').props.onToggle());
  expect(titled('Eligibility').props.open).toBe(true);
  const eligibility = JSON.stringify(tree.toJSON());
  expect(eligibility).toContain('16 years');
  expect(eligibility).not.toContain('Source review required');
  for (const criterion of detail.eligibility!) if (criterion.info) expect(eligibility).not.toContain(criterion.info);
  act(() => tree.unmount());
});

test('retained The Mac mortgage exposes all four fees and all three criteria', () => {
  const detail = mortgageFixture.detail as ProductDetail;
  let tree!: Inspectable;
  act(() => { tree = TestRenderer.create(<ComparisonDisclosures name="BRIDGING LOAN"
    provider="The Mac" productKey={mortgageFixture.product_key} productDetails={detail} loading={false} />) as Inspectable; });
  const root = tree.root as any;
  const titled = (prefix: string) => root.findAllByType('Disclosure').find((node: any) => String(node.props.title).startsWith(prefix));
  expect(titled('Fees').props.open).toBe(false);
  act(() => titled('Fees').props.onToggle());
  expect(titled('Fees').props.open).toBe(true);
  expect(titled('Eligibility').props.open).toBe(false);
  act(() => titled('Eligibility').props.onToggle());
  expect(titled('Eligibility').props.open).toBe(true);
  const text = root.findAllByType('AppText').map((node: any) => node.children.join('')).join('\n');
  expect(detail.fees).toHaveLength(4);
  expect(detail.eligibility).toHaveLength(3);
  expect(text).toContain('$800'); expect(text).toContain('$200'); expect(text).toContain('18 years');
  expect(text).toContain('Unknown'); expect(text).not.toContain('Source review required');
  for (const item of [...detail.fees!, ...detail.eligibility!]) if (item.info) expect(text).not.toContain(item.info);
  act(() => tree.unmount());
});

test('missing groups are labelled unknown, never zero or a hidden empty disclosure', () => {
  let tree!: Inspectable;
  act(() => { tree = TestRenderer.create(<ComparisonDisclosures name="Saver" provider="Bankwest"
    productKey="empty" productDetails={{}} loading={false} />) as Inspectable; });
  try {
    const rendered = JSON.stringify(tree.toJSON());
    for (const title of ['Fees', 'Eligibility', 'Constraints', 'Features']) {
      expect(rendered).toContain(`${title} · Unknown`);
    }
  } finally { act(() => tree.unmount()); }
});

test('original published descriptive placeholders are hidden while labels remain visible', () => {
  const { DetailGroup } = jest.requireActual('../src/components/product/ProductDetailParts');
  for (const kind of ['features', 'eligibility']) {
    const items = placeholders.items.filter(i => i.kind === kind).map(i => i.item);
    let tree!: Inspectable;
    act(() => { tree = TestRenderer.create(<DetailGroup title={kind === 'features' ? 'Features' : 'Eligibility'} icon="list" items={items} loading={false} />) as Inspectable; });
    expect(tree.root.findByType('Disclosure').props.open).toBe(true);
    const textNodes = tree.root.findAllByType('AppText').map((n: any) => n.children.join(''));
    expect(textNodes.some((text: string) => /^(null|none)$/i.test(text.trim()))).toBe(false);
    // Repeated source entries render once, so the floor is the distinct item count.
    expect(textNodes.length).toBeGreaterThanOrEqual(dedupeDetailItems(items).length);
    act(() => tree.unmount());
  }
});

test('personal cost disclosure exposes the unavailable reason without suggesting a ready calculation', () => {
  let tree!: Inspectable;
  act(() => { tree = TestRenderer.create(<PersonalCostComparisonDisclosure />) as Inspectable; });
  const disclosure = tree.root.findByType('Disclosure');
  expect(disclosure.props.title).toBe('Total-cost difference');
  expect(disclosure.props.open).toBe(false);
  act(() => disclosure.props.onToggle());
  const content = JSON.stringify(tree.toJSON());
  expect(content).toContain('Fees unverified');
  expect(content).toContain('Eligibility unverified');
  act(() => tree.root.findByType('Disclosure').props.onToggle());
  expect(JSON.stringify(tree.toJSON())).not.toContain('Fees unverified');
  act(() => tree.unmount());
});
