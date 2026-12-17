import { chooseFilterValue, isSingleChoiceFilter } from '../data/filterChoice';
import React, { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';
import { ChipStrip } from './selectors';

import type { Filters } from '../data/selectors';
import type { SearchFilterOptions } from '../data/searchFilterOptions';
import { humanizeEnum } from '../data/format';
import { uiLoanPurpose } from '../lib/financialUiCopy';
import {
  boundedPublishedFactFilterOptions,
  factCriterionId,
} from '../data/productFacts';
import { matchingLenders, visibleFilterOptions } from '../lib/filterOptions';
import { scheduleAfterInteractions } from '../lib/yieldToUi';
import { SearchBar } from './controls';
import { FactCriterionEditor } from './product/FactCriterionEditor';
import { SheetSurface, type SheetAuditState } from './SheetSurface';
import { AppText, Button, Chip, Disclosure, Divider, Row } from './ui';
import { uiCount, uiJoin, uiLabel, uiProviderName, useProviderSearchInput, useFactCriterionInput, type UiCopy, type UiChild } from '../lib/uiCopy';

function filterGroupTitle(field: string): UiCopy {
  switch (field) {
    case 'loan_purpose': return uiLabel('Loan purpose');
    case 'rate_type': return uiLabel('Rate type');
    case 'ribbon_repayment_type': return uiLabel('Repayment');
    case 'interest_payment': return uiLabel('Interest paid');
    case 'ribbon_deposit_kind': return uiLabel('Account type');
    default: return uiLabel('Filter');
  }
}

// Plain RN Modal sheet: @gorhom/bottom-sheet modals silently failed to present
// under Reanimated 4, leaving the filter button dead.
function FilterSheetInner({
  visible,
  onAuditStateChange,
  onClose,
  options,
  optionsPending = false,
  optionsError,
  onRetryOptions,
  filters,
  onApply,
  resultCount,
  resultNoun = 'products',
  children,
  controlledDraft,
  onDraftChange,
  preserveOnReset,
  focusLenders = false,
}: {
  /** Open scrolled to the Lenders group. */
  focusLenders?: boolean;
  children?: UiChild;
  controlledDraft?: Filters;
  onDraftChange?: React.Dispatch<React.SetStateAction<Filters>>;
  onAuditStateChange?: (state: SheetAuditState) => void;
  visible: boolean;
  onClose: () => void;
  options: SearchFilterOptions;
  optionsPending?: boolean;
  optionsError?: string | null;
  onRetryOptions?: () => void;
  filters: Filters;
  onApply: (f: Filters) => void;
  /** Facets kept across "Reset temporary filters" (e.g. Mortgage purpose/repayment). */
  preserveOnReset?: Partial<Filters>;
  /** Products the list would show for a draft; labels the apply action. */
  resultCount?: (draft: Filters, cancelled?: () => boolean) => number | null | Promise<number | null>;
  resultNoun?: 'rates' | 'products';
}) {
  const [internalDraft, setInternalDraft] = useState<Filters>(filters);
  const draft = controlledDraft ?? internalDraft;
  const setDraft = controlledDraft && onDraftChange ? onDraftChange : setInternalDraft;
  const [publishedOpen, setPublishedOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<ReadonlySet<string>>(() => new Set());
  const [everOpened, setEverOpened] = useState(visible);
  if (visible && !everOpened) setEverOpened(true);
  const { value: lenderQuery, onChangeText: setLenderQuery } = useProviderSearchInput();

  const isControlledDraft = Boolean(controlledDraft && onDraftChange);
  const wasVisibleRef = useRef(false);
  const scrollRef = useRef<ScrollView>(null);
  const lendersY = useRef<number | null>(null);
  const pendingLenderScroll = useRef(false);
  const scrollToLenders = useCallback(() => {
    if (!pendingLenderScroll.current || lendersY.current === null) return;
    pendingLenderScroll.current = false;
    scrollRef.current?.scrollTo({ y: lendersY.current, animated: false });
  }, []);
  useEffect(() => {
    if (visible && !wasVisibleRef.current) {
      pendingLenderScroll.current = focusLenders;
      scrollToLenders();
    }
  }, [visible, focusLenders, scrollToLenders]);
  useEffect(() => {
    const wasVisible = wasVisibleRef.current;
    wasVisibleRef.current = visible;
    if (visible && !isControlledDraft) setDraft(filters);
    if (visible && !wasVisible) {
      setPublishedOpen(false);
      setExpandedGroups(new Set());
      setLenderQuery('');
    }
  }, [visible, filters, isControlledDraft, setDraft, setLenderQuery]);

  const { groups: groupOptions, providers, accountFeatures, eligibilityCriteria } = options;
  const criterionQuery = useFactCriterionInput();
  const [criterionLimit, setCriterionLimit] = useState(32);
  const matchingCriteria = useMemo(() => options.publishedDetails.filter(option =>
    option.label.toLocaleLowerCase().includes(criterionQuery.raw.toLocaleLowerCase())), [options.publishedDetails, criterionQuery.raw]);
  const publishedDetails = useMemo(
    () => everOpened
      ? boundedPublishedFactFilterOptions(
          matchingCriteria,
          draft.factCriteria,
          criterionLimit,
        )
      : [],
    [everOpened, matchingCriteria, draft.factCriteria, criterionLimit],
  );

  // Counting re-runs the list filter, so let chip presses paint first.
  const deferredDraft = useDeferredValue(draft);
  const [counted, setCounted] = useState<{ draft: Filters; counter: typeof resultCount; count: number } | null>(null);
  useEffect(() => {
    if (!visible || !resultCount) return;
    let cancelled = false;
    const cancelScheduledCount = scheduleAfterInteractions(() => {
      void Promise.resolve().then(() => cancelled ? null : resultCount(deferredDraft, () => cancelled)).then(count => {
        if (!cancelled) setCounted(count == null ? null : { draft: deferredDraft, counter: resultCount, count });
      }).catch(() => { if (!cancelled) setCounted(null); });
    });
    return () => { cancelled = true; cancelScheduledCount(); };
  }, [visible, resultCount, deferredDraft]);
  const draftCount = visible && draft === deferredDraft && counted?.draft === draft && counted.counter === resultCount ? counted.count : null;
  const applyTitle = draftCount === null
    ? uiLabel('Apply')
    : uiJoin('Show', ' ', uiCount(draftCount), ' ', resultNoun === 'rates' ? draftCount === 1 ? 'Rate' : 'rates' : draftCount === 1 ? 'Product' : 'products');

  const toggle = (key: keyof Filters, value: string) => {
    setDraft((d) => {
      return { ...d, [key]: chooseFilterValue((d[key] as string[]) ?? [], value, isSingleChoiceFilter(key)) };
    });
  };

  const toggleFactCriterion = (id: string) => {
    const option = publishedDetails.find((item) => item.id === id);
    if (!option) return;
    setDraft((current) => {
      const selected = current.factCriteria.some((criterion) => factCriterionId(criterion) === id);
      return {
        ...current,
        factCriteria: selected
          ? current.factCriteria.filter((criterion) => factCriterionId(criterion) !== id)
          : [...current.factCriteria, option.criterion],
      };
    });
  };

  // Long groups collapse behind "Show all" instead of silently dropping options.
  const optionChips = ({
    groupKey,
    options,
    selected,
    label,
    onToggle,
    noun = 'Options',
    showAll = false,
  }: {
    groupKey: string;
    options: readonly string[];
    selected: readonly string[];
    label: (option: string) => UiCopy;
    onToggle: (option: string) => void;
    noun?: UiCopy;
    showAll?: boolean;
  }) => {
    const { visible: shown, hidden } = visibleFilterOptions(
      options,
      selected,
      showAll || expandedGroups.has(groupKey),
    );
    return (
      <>
        <ChipStrip>
          {shown.map((option) => (
            <Chip
              key={option}
              label={label(option)}
              selected={selected.includes(option)}
              onPress={() => onToggle(option)}
            />
          ))}
        </ChipStrip>
        {hidden > 0 ? (
          <Button
            title={uiJoin('Show', ' ', 'All', ' ', uiCount(options.length), ' ', noun)}
            variant="ghost"
            style={{ alignSelf: 'flex-start', paddingHorizontal: 0, marginTop: 4 }}
            onPress={() => setExpandedGroups((prev) => new Set(prev).add(groupKey))}
          />
        ) : null}
      </>
    );
  };
  const lenderMatches = useMemo(
    () => (everOpened ? matchingLenders(providers, lenderQuery, draft.providers) : []),
    [everOpened, providers, lenderQuery, draft.providers],
  );

  return (
    <SheetSurface
      onAuditStateChange={onAuditStateChange}
      visible={visible}
      title="Temporary filters"
      style={{ height: '90%' }}
      onClose={onClose}
      footer={everOpened ? (
        <>
          <Divider />
          <Row gap={12} style={{ paddingHorizontal: 16, paddingTop: 12 }}>
            <Button title="Reset" variant="ghost" style={{ flex: 1 }} onPress={() => setDraft({ ...filters, ...resetFilters(), ...preserveOnReset })} />
            <Button title={applyTitle} style={{ flex: 2 }} onPress={() => { onApply(draft); onClose(); }} />
          </Row>
        </>
      ) : null}
    >
          {everOpened ? <>
          <Divider />
          <ScrollView ref={scrollRef} style={{ flex: 1 }} contentContainerStyle={{ padding: 16, gap: 24, paddingBottom: 16 }} keyboardShouldPersistTaps="handled">
            {/* Keep Availability in place while filter groups and counts arrive. */}
            {children}
            {groupOptions.map(({ g, options }) => {
              return (
                <View key={g.key}>
                  <AppText variant="small" weight="700" style={{ marginBottom: 10 }}>
                    {filterGroupTitle(g.field)}
                  </AppText>
                  {optionChips({
                    groupKey: g.key,
                    options,
                    selected: draft[g.key] as string[],
                    label: (o) => (g.field === 'loan_purpose' ? uiLoanPurpose({ loan_purpose: o }) : humanizeEnum(o)),
                    onToggle: (o) => toggle(g.key, o),
                  })}
                </View>
              );
            })}

            {optionsPending ? <AppText variant="small" color="textMuted">{uiJoin('Filter', ' · ', 'Loading')}</AppText> : null}
            {optionsError ? <View style={{ gap: 8 }}>
              <AppText variant="small" color="textMuted">{uiJoin('Filter', ' · ', 'Unavailable')}</AppText>
              <Button title="Retry" variant="secondary" onPress={onRetryOptions} />
            </View> : null}

            {accountFeatures.length ? (
              <View>
                <AppText variant="small" weight="700" style={{ marginBottom: 10 }}>
                  {uiLabel('Account features')}
                </AppText>
                {optionChips({
                  groupKey: 'accountFeatures',
                  options: accountFeatures,
                  selected: draft.accountFeatures,
                  label: humanizeEnum,
                  onToggle: (f) => toggle('accountFeatures', f),
                  noun: 'Features',
                })}
              </View>
            ) : null}

            {eligibilityCriteria.length ? (
              <View>
                <AppText variant="small" weight="700" style={{ marginBottom: 10 }}>
                  {uiLabel('Eligibility')}
                </AppText>
                {optionChips({
                  groupKey: 'eligibilityCriteria',
                  options: eligibilityCriteria,
                  selected: draft.eligibilityCriteria,
                  label: humanizeEnum,
                  onToggle: (c) => toggle('eligibilityCriteria', c),
                  noun: 'Criteria',
                })}
              </View>
            ) : null}

            {publishedDetails.length ? (
              <Disclosure
                title="Published details"
                open={publishedOpen}
                onToggle={() => setPublishedOpen((open) => !open)}
              >
                <TextInput value={criterionQuery.value} onChangeText={value => { criterionQuery.onChangeText(value); setCriterionLimit(32); }}
                  maxLength={256} accessibilityLabel="Search criteria" placeholder="Search criteria" />
                <AppText variant="small">{uiJoin('Criteria', ' · ', uiCount(matchingCriteria.length))}</AppText>
                {!!draft.factCriteria.length && <AppText variant="small">{uiJoin('Selected', ' · ', uiCount(draft.factCriteria.length))}</AppText>}
                {!!draft.factCriteria.length && <Row gap={8}>
                  <Chip label="Matches" selected={draft.factMatchMode !== 'unknown'} onPress={() => setDraft(value => ({ ...value, factMatchMode: 'matching' }))} />
                  <Chip label="Unknown" selected={draft.factMatchMode === 'unknown'} onPress={() => setDraft(value => ({ ...value, factMatchMode: 'unknown' }))} />
                </Row>}
                <ChipStrip>
                  {publishedDetails.map((option) => (
                    <Chip
                      key={option.id}
                      label={option.label}
                      selected={draft.factCriteria.some(
                        (criterion) => factCriterionId(criterion) === option.id,
                      )}
                      onPress={() => toggleFactCriterion(option.id)}
                    />
                  ))}
                </ChipStrip>
                {draft.factCriteria.map((criterion, index) => <FactCriterionEditor key={`${index}:${criterion.canonicalKey}:${criterion.sourceType}`}
                  criterion={criterion} onChange={value => setDraft(current => ({ ...current,
                    factCriteria: current.factCriteria.map((item, at) => at === index ? value : item) }))} />)}
                {publishedDetails.length < matchingCriteria.length ? <Button title="Show more" variant="secondary" onPress={() => setCriterionLimit(value => value + 32)} /> : null}
              </Disclosure>
            ) : null}

            <View onLayout={event => { lendersY.current = event.nativeEvent.layout.y; scrollToLenders(); }}>
              <AppText variant="small" weight="700" style={{ marginBottom: 10 }}>
                {uiLabel('Lenders')}
              </AppText>
              {providers.length > 12 || lenderQuery.trim() !== '' ? (
                <View style={{ marginBottom: 10 }}>
                  <SearchBar value={lenderQuery} onChangeText={setLenderQuery} placeholder="Search lenders" />
                </View>
              ) : null}
              {lenderMatches.length ? (
                // A search shows every match; otherwise the list collapses like the other groups.
                optionChips({
                  groupKey: 'providers',
                  options: lenderMatches,
                  selected: draft.providers,
                  label: (provider) => uiProviderName({ provider }),
                  onToggle: (p) => toggle('providers', p),
                  noun: 'Lenders',
                  showAll: lenderQuery.trim() !== '',
                })
              ) : lenderQuery.trim() ? (
                <AppText variant="small" color="textMuted">{uiJoin('Lenders', ' · ', 'No results')}</AppText>
              ) : null}
            </View>
          </ScrollView>
          </> : null}
    </SheetSurface>
  );
}

export const FilterSheet = React.memo(FilterSheetInner);

function resetFilters() {
  return {
    includeUnlinkedProducts: undefined,
    providers: [],
    rateTypes: [],
    lvrTiers: [],
    repaymentTypes: [],
    loanPurposes: [],
    depositKinds: [],
    interestPayments: [],
    accountFeatures: [],
    eligibilityCriteria: [],
    factCriteria: [],
  };
}
