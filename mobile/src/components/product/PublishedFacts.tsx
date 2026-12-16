import React from 'react';
import { View } from 'react-native';
import type { DetailItem } from '../../types';
import { standardizedFeeCap, standardizedFeeDiscounts, uiFeeCap, uiFeeDiscount, uiProductFactValue,
  type ProductPresentationFact } from '../../lib/productUiFacts';
import { uiJoin, uiLabel } from '../../lib/uiCopy';
import { AppText, Row } from '../ui';
import { ProductPageLink } from './ProductPageLink';

export function PublishedFacts({ facts, fees }: { facts: readonly ProductPresentationFact[]; fees?: DetailItem[] }) {
  return <View style={{ gap: 10 }}>{facts.map((fact, index) => {
    const standardizedFact = fact.standardizedFact;
    const fee = fees?.[index];
    const cap = standardizedFact ? standardizedFeeCap(standardizedFact) : (fee ? uiFeeCap(fee) : null);
    const value = uiProductFactValue(fact);
    const tier = fact.scope.length
      ? uiJoin('Tier', ': ', ...fact.scope.flatMap((scope, i) => i ? [uiLabel(' · '), scope] : [scope]))
      : null;
    const discounts = standardizedFact
      ? standardizedFeeDiscounts(standardizedFact)
      : (fee?.discounts?.map(uiFeeDiscount) ?? []);
    const label = uiJoin(fact.label, ', ', value,
      tier ? uiJoin(', ', tier) : null,
      cap ? uiJoin(', ', cap) : null,
      ...discounts.map(discount => uiJoin(', ', discount)));
    return <ProductPageLink key={`${fact.reference}:${index}`} label={label} fact={standardizedFact ?? fact.sourceFact}>
      <View style={{ flex: 1, gap: 4 }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <AppText variant="small" weight="600" style={{ flex: 1 }}>{fact.label}</AppText>
          <AppText variant="small" color="textMuted" style={{ flex: 1, textAlign: 'right' }}>{value}</AppText>
        </Row>
        {tier ? <AppText variant="tiny" color="textMuted">{tier}</AppText> : null}
        {cap ? <AppText variant="tiny">{cap}</AppText> : null}
        {discounts.map((discount, d) => <AppText key={d} variant="tiny">{discount}</AppText>)}
      </View>
    </ProductPageLink>;
  })}</View>;
}
