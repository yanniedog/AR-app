import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { PublicProductDiscovery } from '../src/components/scenario/PublicPricingCoverage';
import { installMandatoryEligibility } from '../src/data/eligibilityGate';
import { selectMandatoryEligibility } from '../src/data/mandatoryEligibility';
import { openProduct } from '../src/lib/nav';
import { AS_OF, catalogue, core, product } from '../testUtils/publicRateJourney';
import { normalizeUserRateScenario } from '../src/data/userRateScenario';

type InspectableRenderer = ReactTestRenderer & { root: { findByType(type: string): { props: Record<string, any> }; findAllByType(type: string): unknown[] } };
const mockCatalogue = catalogue();
const mockScenario = normalizeUserRateScenario(undefined);
jest.mock('../src/data/publicRateCatalogue', () => ({ usePublicRateCatalogue: () => mockCatalogue }));
jest.mock('../src/data/store', () => ({ useStore: (selector: (state: unknown) => unknown) => selector({ manifest: null, prefs: {} }) }));
jest.mock('../src/hooks/useUserRateScenario', () => ({ useUserRateScenario: () => ({ scenario: mockScenario }) }));
jest.mock('../src/lib/nav', () => ({ openProduct: jest.fn() }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Button: 'Button', Card: 'Card', Disclosure: 'Disclosure' }));

beforeEach(() => { jest.useFakeTimers(); jest.setSystemTime(new Date(AS_OF)); jest.clearAllMocks(); });
afterEach(() => { installMandatoryEligibility(selectMandatoryEligibility(null, null, null)); jest.useRealTimers(); });

it('keeps additional products behind a single action when priced results are present', () => {
  installMandatoryEligibility(selectMandatoryEligibility(core([]), { rateTypes: ['VARIABLE'] }, {}));
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<PublicProductDiscovery section="Mortgage" secondary />) as InspectableRenderer; });
  try {
    const disclosure = () => tree.root.findByType('Disclosure').props;
    expect(disclosure().open).toBe(false);
    expect(tree.root.findAllByType('Button')).toHaveLength(0);
    act(() => disclosure().onToggle());
    act(() => tree.root.findByType('Button').props.onPress());
    expect(openProduct).toHaveBeenCalledWith(product.productKey);
    act(() => disclosure().onToggle());
    expect(tree.root.findAllByType('Button')).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

it('opens a matching catalogue-only discovery product and removes it when a mandatory feature becomes unknown', () => {
  installMandatoryEligibility(selectMandatoryEligibility(core([]), { rateTypes: ['VARIABLE'] }, {}));
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<PublicProductDiscovery section="Mortgage" />) as InspectableRenderer; });
  try {
    const button = tree.root.findByType('Button');
    act(() => button.props.onPress());
    expect(openProduct).toHaveBeenCalledWith(product.productKey);
    act(() => installMandatoryEligibility(selectMandatoryEligibility(core([]), { accountFeatures: ['OFFSET'] }, {})));
    expect(tree.root.findAllByType('Button')).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});
