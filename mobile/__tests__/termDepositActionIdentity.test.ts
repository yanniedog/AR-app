import capture from './fixtures/public_rates/people-first-20261220.json';
import { productSaveIdentity } from '../src/lib/productSaveIdentity';
import type { CorePayload, RateRow } from '../src/types';

// Four unmodified TD rows from the core displayed by App Explorer 50559211166.
// The two product keys share the same spoken provider and product.
test('same-name deposit actions retain both identifiers whether or not the quotes agree', () => {
  const rates = capture.rates as RateRow[];
  const core = { run_date: capture.run_date, sections: { TD: { rates } } } as CorePayload;
  const context = { core, details: null, manifest: null, coreIntegrity: null };
  for (const tier of [11, 12]) {
    const rows = rates.filter(row => row.rate_index === tier);
    expect(new Set(rows.map(row => row.product_key)).size).toBe(2);
    expect(new Set(rows.map(row => row.rate)).size).toBe(tier === 11 ? 2 : 1);
    for (const row of rows) {
      const identity = productSaveIdentity(row, 'TD', 'headline', context);
      expect(identity.testID).toBe(`rate-save:${encodeURIComponent(row.product_key)}:${tier}`);
      expect(identity.name.endsWith(`, Rate index ${tier}, Product ID ${row.product_id}`)).toBe(true);
    }
  }
});
