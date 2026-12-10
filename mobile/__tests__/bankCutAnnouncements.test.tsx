import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { BankCutAnnouncements } from '../src/components/passthrough/BankCutAnnouncements';
import { trustedExternalUrl } from '../src/lib/trustedExternalUrl';

const mockOpen = jest.fn();
jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: mockOpen }) }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Button: 'Button', Badge: 'Badge', Card: 'Card' }));

test('compares four dated variable mortgage announcements, retaining their direct primary sources', async () => {
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<BankCutAnnouncements section="Mortgage" />); });
  try {
    expect(tree.root.findAllByType('Badge').map((b: any) => b.props.label)).toEqual([
      'Full · 25 bp · 10 days', 'Full · 25 bp · 10 days', 'Full · 25 bp · 13 days', 'Full · 25 bp · 14 days',
    ]);
    const buttons = tree.root.findAllByType('Button');
    buttons.forEach((button: any) => button.props.onPress());
    expect(buttons).toHaveLength(5);
    expect(mockOpen.mock.calls.every(([request]) => trustedExternalUrl(request).ok)).toBe(true);
  } finally { act(() => tree.unmount()); }
});
test('limits the published Westpac savings terms to the named product', async () => {
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<BankCutAnnouncements section="Savings" provider="Westpac" product="Westpac Life" />); });
  try {
    expect(tree.root.findAllByType('Badge')).toHaveLength(1);
    await act(async () => { tree.update(<BankCutAnnouncements section="Savings" provider="Westpac" product="Bump Savings" />); });
    expect(tree.root.findAllByType('Badge')).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

test('ties a mortgage announcement to a known eligible variable tier on the product screen', async () => {
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<BankCutAnnouncements section="Mortgage" provider="ANZ" rateType="FIXED" />); });
  try {
    expect(tree.root.findAllByType('Badge')).toHaveLength(0);
    await act(async () => { tree.update(<BankCutAnnouncements section="Mortgage" provider="ANZ" rateType="BUNDLE_DISCOUNT_VARIABLE" />); });
    expect(tree.root.findAllByType('Badge')).toHaveLength(1);
    await act(async () => { tree.update(<BankCutAnnouncements section="Mortgage" provider="NATIONAL AUSTRALIA BANK" rateType="VARIABLE" />); });
    expect(tree.root.findAllByType('Badge')).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});
