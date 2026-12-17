import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { ProductDocuments } from '../src/components/product/ProductDocuments';
import { useAuditExternalLinks } from '../src/hooks/useAuditExternalLinks';
import type { ProductDetail } from '../src/types';

jest.mock('../src/hooks/useAuditExternalLinks', () => ({ useAuditExternalLinks: jest.fn() }));
jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: jest.fn() }) }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Button: 'Button', Row: 'Row', Disclosure: 'Disclosure' }));

test('provider homepages never appear as document evidence or passive document audit targets', async () => {
  const url = 'https://up.com.au/docs/Up-Home-Loan-Booklet.pdf';
  const productDetails: ProductDetail = { sourceDocuments: [
    { url: 'https://up.com.au/', sourcePath: '/additionalInformation/overviewUri', relation: 'overview' },
    { url, sourcePath: '/additionalInformation/termsUri', relation: 'terms', specificity: 'product-family' },
  ] };
  let tree!: ReactTestRenderer & { toJSON: () => unknown; root: { findAllByProps: (props: Record<string, unknown>) => unknown[] } };
  await act(async () => { tree = TestRenderer.create(<ProductDocuments productDetails={productDetails} />) as typeof tree; });
  expect(JSON.stringify(tree.toJSON())).not.toContain('Provider website');
  expect(jest.mocked(useAuditExternalLinks).mock.calls.at(-1)?.[0]).toEqual([{ url, purpose: 'lender_source', label: 'Source' }]);
  expect(tree.root.findAllByProps({ title: 'Open document' })).toHaveLength(1);
});

test('document checks preserve the unverified state, invalid date and exact citation', async () => {
  const details: ProductDetail = { sourceDocuments: [{
    url: 'https://up.com.au/docs/Up-Home-Loan-Booklet.pdf', sourcePath: '/terms', relation: 'terms',
    checkedAt: '2026-02-31', verification: 'declared-reference',
    citations: [{ sourcePath: '/terms', relation: 'terms' }],
  }] };
  let tree!: ReactTestRenderer & {
    toJSON: () => unknown;
    root: { findByProps: (props: { title: string }) => { props: { onPress: () => void } } };
  };
  await act(async () => { tree = TestRenderer.create(<ProductDocuments productDetails={details} />) as typeof tree; });
  const content = () => JSON.stringify(tree.toJSON());
  expect(content()).toContain('Terms and conditions');
  expect(content()).toContain('Specificity unknown · Unverified');
  expect(content()).not.toContain('/terms');
  await act(async () => tree.root.findByProps({ title: 'Show checks' }).props.onPress());
  expect(content()).toContain('Checked: Unknown');
  expect(content()).toContain('Retrieval: Declared');
  expect(content()).toContain('"/terms"');
  await act(async () => tree.root.findByProps({ title: 'Hide checks' }).props.onPress());
  expect(content()).not.toContain('/terms');
});
