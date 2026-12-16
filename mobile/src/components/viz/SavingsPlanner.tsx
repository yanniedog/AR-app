import React, { useMemo, useState } from 'react';
import { View } from 'react-native';

import { currentTemplate, currentWithdrawalLimit, heldAccountOptions } from '../../data/bonusEvidence';
import { useSuitabilityRevision } from '../../hooks/useSuitabilityRevision';
import { HeldAccounts } from './HeldAccounts';
import type { RateConditionContext } from '../../data/rateConditions';
import { amountUnits, bestCycle, missedBonusRange, switchEstimate, type BonusStop, type SwitchInputs } from '../../data/savingsDecisions';
import { makeSavedRateRef, type ResolvedSavedRate } from '../../data/savedRates';
import { openProduct } from '../../lib/nav';
import { useHobartDay } from '../../hooks/useHobartDay';
import { uiCount, uiDate, uiInputNumber, uiJoin, uiLabel, uiProductName, uiProviderName, uiRateRangeEndpoint, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { CompactToggle } from '../controls';
import { LedgerField } from '../ledger/LedgerField';
import { AppText, Button } from '../ui';
import { CostBridge, Fact, linkedAccount, money, SwitchTrace, TransferTrace } from './DecisionGraphics';
import { RouteComparison } from './RouteComparison';
import { MissedBonusChart } from './MissedBonusChart';
import { SwitchThreshold } from './SwitchThreshold';
import { InterestDifference } from './InterestDifference';

function Numeric({ label, value, change, digits = 2, max, prefix }: {
  label: UiCopy; value: string; change: (text: string) => void;
  digits?: number; max?: number; prefix?: UiCopy;
}) {
  return <View style={{ flexGrow: 1, flexBasis: 132, justifyContent: 'flex-end' }}>
    <LedgerField label={label} value={uiInputNumber(value)} accessibilityLabel={prefix ? uiJoin(prefix, ' · ', label) : label}
      error={value && amountUnits(value, digits, max) == null ? 'Invalid input' : undefined}
      placeholder="Unknown" maxLength={16} keyboardType={digits ? 'decimal-pad' : 'number-pad'}
      onChangeText={change} />
  </View>;
}

const grid = { flexDirection: 'row', flexWrap: 'wrap', gap: 10 } as const;
const costs: [keyof SwitchInputs, UiCopy][] = [
  ['open', 'Opening costs'], ['move', 'Moving costs'], ['switchFee', 'Switching costs'], ['close', 'Closing costs'],
  ['oldMonthly', 'Current fees / month'], ['newMonthly', 'New fees / month'],
  ['forfeit', 'Accrued bonus lost at closure'],
];

function SwitchPanel({ balance, current }: { balance: string; current?: number }) {
  const [overrides, set] = useState<Partial<SwitchInputs>>({});
  const [showMissed, toggleMissed] = useState(false);
  const [base, setBase] = useState('');
  const values: SwitchInputs = {
    balance, current: current == null ? '' : String(Number((current * 100).toFixed(3))), target: '',
    open: '', move: '', switchFee: '', close: '', forfeit: '', oldMonthly: '', newMonthly: '', lostDays: '',
    ...overrides,
  };
  const field = (key: keyof SwitchInputs, label: UiCopy, digits = 2, max?: number) =>
    <Numeric key={key} label={label} value={values[key]} change={value => set(prev => ({ ...prev, [key]: value }))}
      digits={digits} max={max} />;
  const result = switchEstimate(values);
  const blankCosts = costs.filter(([key]) => values[key] === '');
  const fillEmpty = () => set(previous => {
    const updated = { ...previous };
    for (const [key] of costs) if (!updated[key]) updated[key] = '0';
    return updated;
  });
  const sensitivity = showMissed && result ? missedBonusRange(values, base) : null;
  return <View style={{ gap: 12 }}>
    <View style={grid}>
      {field('balance', 'Savings balance')}
      {field('lostDays', 'Days without interest', 0, 365)}
      {field('current', 'Current effective rate (%)', 3, 100)}
      {field('target', 'New effective rate (%)', 3, 100)}
    </View>
    <InterestDifference values={values} />
    <Fact label="Account costs" result={uiJoin('AUD', ' · ', uiCount(costs.filter(([key]) => amountUnits(values[key]) != null).length),
      ' / ', uiCount(costs.length))} />
    <Button title={blankCosts.length === costs.length ? 'Confirm zero costs' :
      blankCosts.length ? 'Set blank costs to $0' :
        costs.some(([key]) => amountUnits(values[key]) == null) ? 'Invalid input' : 'All costs entered'}
      disabled={!blankCosts.length} variant="secondary" onPress={fillEmpty} />
    <View style={grid}>{costs.map(([key, label]) => field(key, label))}</View>
    {result ? <>
      {showMissed ? <AppText variant="small">{uiLabel('All bonuses earned')}</AppText> : null}
      <SwitchTrace result={result} />
      <SwitchThreshold result={result} />
      <Fact label={result.headroom < 0 ? 'Shortfall before one-off costs' : 'One-off cost ceiling'}
        result={money(Math.abs(result.headroom))} prominent />
      <CostBridge steps={[['Annual interest gap', result.gross], ['One-off costs', -result.once],
        ['Fee difference', -result.recurring], ['Interest forgone', -result.lost]]} />
      <Fact label={uiJoin('First year', ' · ', 'Net after costs')} result={money(result.net)} prominent />
      <CompactToggle label="Missed bonus months" value={showMissed} onChange={toggleMissed} />
      {showMissed ? <>
        <View style={grid}>
          <Numeric label="New rate without bonus (%)" value={base} change={setBase} digits={3} max={100} />
        </View>
        {sensitivity ? <MissedBonusChart model={sensitivity} /> :
          <Fact label="Net after costs" result={base ? 'Invalid input' : 'Unknown'} />}
      </> : null}
    </> : <Fact label="Net after costs" result="Unknown" />}
    <AppText color="textMuted" variant="tiny">{uiJoin('Entered assumptions', ' · ', 'Rates unchanged', ' · ', 'Flat balances',
      ' · ', 'Simple interest', ' · ', 'Before tax')}</AppText>
  </View>;
}

type Choice = { balance: string; rate: string; settled: string; costs: string; checked: boolean;
  verified?: boolean; reward?: boolean; paired?: boolean; rewardedRate?: string; fallbackRate?: string };

// Only an additional interest rate can be applied to the no-bonus baseline.
// Never guess whether a provider's BONUS row includes its ordinary rate.
function bonusUnits(choice: Choice) {
  if (!choice.paired) return amountUnits(choice.rate, 3, 100);
  const withReward = amountUnits(choice.rewardedRate ?? '', 3, 100);
  const withoutReward = amountUnits(choice.fallbackRate ?? '', 3, 100);
  if (withReward == null || withoutReward == null) return null;
  return Math.max(0, withReward - withoutReward);
}
type Candidate = { item: ResolvedSavedRate; rule: NonNullable<ReturnType<typeof currentTemplate>> };
type PlanProps = { items: ResolvedSavedRate[]; context: RateConditionContext; today: string };
const empty: Choice = { balance: '', rate: '', settled: '', costs: '', checked: false };

function BonusPanel({ items, context, today, load }: PlanProps & { load: () => void }) {
  const [inputs, set] = useState({ reserve: '', limit: '', days: '', fee: '', reserveRate: '', age: '' });
  const [choices, update] = useState<Record<string, Choice>>({});
  const [permitted, permit] = useState(false);
  const [eligible, confirm] = useState(false);
  const [coverage, showCoverage] = useState(false);
  const [expanded, expand] = useState(false);
  const [held, setHeld] = useState<string[]>([]);
  const revision = useSuitabilityRevision();
  const savedCandidates = useMemo(() => items.flatMap(item => {
    if (item.ref.scope !== 'rate') return [];
    const rule = currentTemplate(context, item.row, today);
    return rule ? [{ item, rule }] : [];
  }), [items, context, today]);
  const excluded = useMemo(() => items.filter(i => !savedCandidates.some(c => c.item.ref.id === i.ref.id))
    .map(item => ({ item, cap: currentWithdrawalLimit(context, item.row, today) })), [savedCandidates, items, context, today]);
  const inspect = expanded || held.length > 0;
  const options = useMemo(() => {
    void revision;
    return inspect ? heldAccountOptions(context, today).filter(({ row }) =>
      !savedCandidates.some(c => c.item.row.product_key === row.product_key)) : [];
  }, [context, today, revision, savedCandidates, inspect]);
  const additions: Candidate[] = options.filter(o => held.includes(o.row.product_key)).map(({ row, rule }) =>
    ({ item: { row, section: 'Savings', ref: makeSavedRateRef(row, 'rate', today) }, rule }));
  const candidates = [...savedCandidates, ...additions];
  const startWithHeld = !items.length && !additions.length && !expanded;
  const changeSelection = (key: string) => {
    setHeld(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    const removed = additions.find(c => c.item.row.product_key === key);
    if (removed) update(prev => {
      const next = { ...prev };
      delete next[removed.item.ref.id];
      return next;
    });
    permit(false);
    confirm(false);
    showCoverage(false);
  };
  const field = (key: keyof typeof inputs, label: UiCopy, digits = 2, max?: number) =>
    <Numeric label={label} value={inputs[key]} change={value => set(prev => ({ ...prev, [key]: value }))} digits={digits} max={max} />;
  const age = amountUnits(inputs.age, 0, 120);
  // BOQ Future Saver is available at 14. Monthly conditions are waived
  // through age 17, so an extra transfer has no incremental benefit.
  const minimumAge = (rule: Candidate['rule']) => Math.max(rule.bank === 'judo' ? 19 : 18, rule.from);
  const permittedAge = ({ rule }: Candidate) => age != null && age >= minimumAge(rule) && age <= (rule.to ?? 120);
  const stops: BonusStop[] = candidates.map(candidate => {
    const { item, rule } = candidate;
    const c = choices[item.ref.id] ?? empty;
    const balance = amountUnits(c.balance) ?? 0;
    const bonus = bonusUnits(c) ?? 0;
    return { key: item.ref.id, bank: rule.bank, minimum: rule.minimum, cap: rule.cap, balance, bonus,
      costs: amountUnits(c.costs) ?? -1,
      lag: rule.bank === 'boq' || rule.bank === 'me' ? 1 : 0, early: rule.bank === 'gsb',
      confirmed: c.checked && permittedAge(candidate) &&
        (['geelong', 'me', 'judo'].includes(rule.bank) || (amountUnits(c.settled, 0, 9999) ?? 0) >= 5) &&
        (rule.bank !== 'judo' || c.reward === true) &&
        (!['geelong', 'mystate', 'bcu', 'pn', 'me', 'judo'].includes(rule.bank) || c.verified === true) };
  });
  const reserve = amountUnits(inputs.reserve), limit = amountUnits(inputs.limit), days = amountUnits(inputs.days, 0, 31);
  const fee = amountUnits(inputs.fee), reserveRate = amountUnits(inputs.reserveRate, 3, 100);
  const result = permitted && eligible && reserve != null && limit != null && days && fee != null && reserveRate != null
    ? bestCycle(stops, { reserve, limit, days, fee, reserveRate }, today) : null;
  const wider = result?.widest && result.best && result.widest.schedule.length > result.best.schedule.length
    ? result.widest : null;
  const plan = coverage && wider ? wider : result?.best;
  return <View style={{ gap: 12 }}>
    <Fact label="Saved bonus rates" result={items.length
      ? uiJoin(uiCount(savedCandidates.length), ' / ', uiCount(items.length)) : uiCount(0)} />
    {today !== context.core?.run_date ?
      <Fact label="Current edition required" result={context.core ? uiDate(context.core.run_date) : 'Unavailable'} /> :
      <Button title={expanded ? 'Done' : startWithHeld ? 'Add existing accounts' : additions.length ?
        uiJoin('Choose existing accounts', ' · ', uiCount(additions.length)) : 'Choose existing accounts'}
        variant={startWithHeld ? 'primary' : 'secondary'}
        accessibilityState={{ expanded }} testID="choose-held" onPress={() => {
          if (!expanded && !context.details) load();
          expand(!expanded);
        }} />}
    {expanded && context.details ? <HeldAccounts options={options} selected={held} toggle={changeSelection} /> : null}
    {expanded && options.length > 3 ?
      <Button title={uiJoin('Done', ' · ', uiCount(additions.length))} onPress={() => expand(false)} /> : null}
    {expanded && !context.details && !items.length ? <Button title="Retry matching" variant="secondary" onPress={load} /> : null}
    {excluded.map(({ item: i, cap }) =>
      <Button key={i.ref.id} variant="ghost" title={uiJoin(uiProviderName(i.row), ' · ', uiProductName(i.row), ' · ',
        cap === 0 ? 'No withdrawals' : cap == null ? 'Transfer rules unverified' : uiJoin('Maximum withdrawals', ' ', uiCount(cap)))}
        onPress={() => openProduct(i.row.product_key, i.row.rate_index, i.row.public_programme_id)} />)}
    {candidates.length ? <>
      <Fact label="Next full month" result={uiDate(nextMonth(today))} />
      <AppText variant="tiny" color="textMuted">{uiJoin('Existing individual accounts', ' · ', 'Independent reserve', ' · ', 'Calendar days')}</AppText>
      <View style={grid}>
        {field('age', 'Age at qualification', 0, 120)}
        {field('reserve', 'External reserve')}
        {field('limit', 'Lowest transfer limit')}
        {field('days', 'Slowest transfer (days)', 0, 31)}
        {field('fee', 'Cost per transfer')}
        {field('reserveRate', 'Reserve rate (%)', 3, 100)}
      </View>
      {candidates.map(candidate => {
        const { item: { row, ref }, rule } = candidate;
        const c = choices[ref.id] ?? empty;
        const gsb = rule.bank === 'gsb';
        const geelong = rule.bank === 'geelong', mystate = rule.bank === 'mystate';
        const judo = rule.bank === 'judo', me = rule.bank === 'me';
        const intoSaver = geelong || mystate || judo;
        const needsActivity = !geelong && !judo && !me;
        const patch = (change: Partial<Choice>) => update(old => ({ ...old, [ref.id]: { ...(old[ref.id] ?? empty), ...change } }));
        const title = uiJoin(uiProviderName(row), ' · ', uiProductName(row));
        const balance = amountUnits(c.balance);
        const increment = bonusUnits(c);
        const reserveShort = reserve != null && reserve < rule.minimum;
        const lowerLimit = limit != null && limit < rule.minimum;
        return <View key={ref.id} style={{ gap: 8 }}>
          <AppText variant="h3">{title}</AppText>
          <Fact label="Deposit account" result={linkedAccount(rule.bank)} />
          {me ? <Fact label="Account holder" result="Same name · Individual" /> : null}
          {judo ? <>
            <Fact label="Transfers" result="Nominated account only" />
            <Fact label="Minimum retained balance" result={money(100_000)} />
            <Fact label="Daily withdrawal limit" result={money(2_000_000)} />
          </> : null}
          {mystate ? <>
            <Fact label="Qualifying deposit" result={uiJoin('NPP credit', ' · ', 'No returned payments')} />
            <Fact label="Outgoing transfers" result="MyState accounts only" />
            <Fact label="Linked account" result="MyState Glide" />
          </> : null}
          {geelong ? <Fact label="Online banking" result={uiJoin('At-call account', ' · ', 'Transfer only')} /> : null}
          {rule.bank === 'bcu' || rule.bank === 'pn' ? <Fact label="Primary member" result="Linked at month end" /> : null}
          <Fact label="Deposit target" result={money(rule.minimum)} prominent />
          <ThresholdBands target={rule.minimum} reserve={reserve} limit={limit} count={needsActivity ? amountUnits(c.settled, 0, 9999) : undefined} />
          {reserveShort || lowerLimit ? <AppText color="warning" variant="small">{uiJoin(
            reserveShort ? 'External reserve' : 'Daily limit', ' ', '<', ' ', money(rule.minimum))}</AppText> : null}
          {needsActivity ? <Fact label={rule.bank === 'boq' ? 'Qualifying transactions' : 'Visa Debit purchases'} result={uiJoin(uiCount(5), ' · ', gsb ? 'Before final day' : 'Month end')} /> : null}
          <Fact label="Projected bonus" result={rule.bank === 'boq' || me ? 'Following month' : 'Same month'} />
          <Fact label={judo || me ? 'Planner ages' : 'Qualifying ages'} result={uiJoin(uiCount(minimumAge(rule)), rule.to ? uiJoin(' – ', uiCount(rule.to)) : '+')} />
          {rule.from === 14 ? <Fact label="Ages 14–17" result="Monthly criteria waived" /> : null}
          <Fact label={geelong ? 'Tier maximum' : 'Balance cap'} result={money(rule.cap)} />
          {intoSaver && balance != null ? <Fact label={uiJoin('Available tier space', ' · ', 'Reserve included')}
            result={money(Math.max(0, rule.cap - balance))} /> : null}
          <Button title="Check bank terms" variant="ghost" onPress={() => openProduct(row.product_key, row.rate_index)} />
          {permittedAge(candidate) ? <>
            <Button title={c.paired ? 'Use bonus only' : 'Use both rates'} variant="secondary"
              accessibilityLabel={uiJoin(title, ' · ', c.paired ? 'Use bonus only' : 'Use both rates')}
              onPress={() => patch({ paired: !c.paired })} />
            <View style={grid}>
              <Numeric label="Bonus balance" prefix={title} value={c.balance} change={value => patch({ balance: value })} />
              {c.paired ? <>
                <Numeric label="With bonus (%)" prefix={title} value={c.rewardedRate ?? ''} digits={3} max={100} change={value => patch({ rewardedRate: value })} />
                <Numeric label="Without bonus (%)" prefix={title} value={c.fallbackRate ?? ''} digits={3} max={100} change={value => patch({ fallbackRate: value })} />
              </> : <Numeric label="Bonus only (%)" prefix={title} value={c.rate} digits={3} max={100} change={value => patch({ rate: value })} />}
              {needsActivity ? <Numeric label={rule.bank === 'boq' ? 'Planned settled transactions' : 'Planned settled purchases'} prefix={title} value={c.settled}
                digits={0} max={9999} change={value => patch({ settled: value })} /> : null}
              <Numeric label="Extra account costs" prefix={title} value={c.costs} change={value => patch({ costs: value })} />
            </View>
            {c.paired ? <Fact label="Bonus only (%)" result={increment == null ? 'Unknown' :
              increment === 0 ? 'No increase' : uiRateRangeEndpoint(increment / 100_000)} /> : null}
            {balance != null && (balance + (intoSaver ? rule.minimum : 0) > rule.cap || balance < (judo ? 100_000 : 100))
              ? <AppText color="danger">{uiLabel('Invalid input')}</AppText> : null}
            {judo ? <>
              <CompactToggle label="Reserve is nominated account" value={!!c.verified} onChange={verified => patch({ verified })} />
              <CompactToggle label="Same-month bonus confirmed" value={!!c.reward} onChange={reward => patch({ reward })} />
            </> : me ? <CompactToggle label="Matching SpendME confirmed" value={!!c.verified} onChange={verified => patch({ verified })} /> :
            intoSaver || rule.bank === 'pn' || rule.bank === 'bcu' ?
              <CompactToggle label={mystate ? 'Linked Glide confirmed' : geelong ? 'Membership confirmed' : 'Cleared digital deposit accepted'}
                value={!!c.verified} onChange={verified => patch({ verified })} /> : null}
            <CompactToggle label={uiJoin('Include account', ' · ', 'Deposit outstanding')} value={c.checked}
              onChange={checked => patch({ checked })} />
          </> : null}
        </View>;
      })}
      <CompactToggle label="Own transfers and returns permitted" value={permitted} onChange={permit} />
      <CompactToggle label={uiJoin('Current terms checked', ' · ', 'Other conditions met')} value={eligible} onChange={confirm} />
      {result ? <>
        <RouteComparison result={result} />
        {wider && !result.keep ? <>
          <CompactToggle label={uiJoin('Most accounts', ' · ', uiCount(wider.schedule.length))} value={coverage} onChange={showCoverage} />
          <Fact label="Highest net" result={money(result.best!.net)} />
          <Fact label="Most accounts" result={money(wider.net)} />
        </> : null}
        <Fact label="Included accounts" result={uiJoin(uiCount(result.keep || !plan || plan.net <= 0 ? 0 : plan.schedule.length), ' / ', uiCount(items.length + additions.length))} />
        {!plan ? <AppText color="warning">{uiLabel('No eligible route')}</AppText> :
          result.keep || plan.net <= 0 ? <>
            <Fact label="No transfer" result={money(0)} prominent />
            <Fact label="Net if transferred" result={money(plan.net)} />
          </> :
            <TransferTrace plan={plan} />}
      </> : <Fact label="Transfer plan" result="Unconfirmed" />}
      <AppText color="textMuted" variant="tiny">{uiJoin('Entered assumptions', ' · ', 'No bonus baseline',
        ' · ', 'One account per institution', ' · ', 'Settled return trips', ' · ', 'Before tax')}</AppText>
    </> : null}
  </View>;
}

function nextMonth(today: string) {
  const start = new Date(today + 'T00:00:00Z');
  return new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1)).toISOString().slice(0, 10);
}

function ThresholdBands({ reserve, limit, target, count }: {
  reserve: number | null; limit: number | null; target: number; count: number | null | undefined;
}) {
  const { colors } = useTheme();
  const available = reserve != null && limit != null ? Math.min(reserve, limit) : null;
  return <View style={{ gap: 8 }}>
    <View style={{ height: 10, borderRadius: 5, backgroundColor: colors.border, overflow: 'hidden' }}>
      {available != null ? <View style={{ height: 10, width: `${Math.min(100, 100 * available / target)}%`,
        backgroundColor: available >= target ? colors.success : colors.primary }} /> : null}
    </View>
    {count !== undefined ? <View style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map(i => <View key={i} style={{ flex: 1, height: 8, borderRadius: 4,
        backgroundColor: count != null && i <= count ? colors.success : colors.border }} />)}
      <AppText variant="tiny">{uiJoin(uiCount(count), ' / ', uiCount(5))}</AppText>
    </View> : null}
  </View>;
}

export function SavingsPlanner({ items, context, balance, current, load }: Omit<PlanProps, 'today'> & {
  balance: string; current?: number; load: () => void;
}) {
  const [mode, setMode] = useState<'bonus' | 'switch' | 'off'>('off');
  const [visited, visit] = useState({ bonus: false, switch: false });
  const today = useHobartDay(visited.bonus);
  const { colors } = useTheme();
  const saved = useMemo(() => items.filter(i => i.section === 'Savings' &&
    (i.row.rate_type === 'BONUS' || i.row.ribbon_deposit_kind === 'bonus')), [items]);
  return <View testID="savings-planner" style={{ gap: 10 }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {(['bonus', 'switch'] as const).map(id => <Button key={id} variant={mode === id ? 'primary' : 'secondary'}
        testID={id === 'bonus' ? 'saved-monthly-bonus' : 'saved-switch-costs'}
        style={{ flexGrow: 1, flexBasis: 132 }} title={id === 'bonus' ? (saved.length ? uiJoin('Monthly bonus', ' · ', uiCount(saved.length)) : 'Monthly bonus') : 'Switch accounts'}
        accessibilityState={{ expanded: mode === id }} onPress={() => {
          if (id === 'bonus' && mode !== 'bonus' && saved.length && !context.details) load();
          visit(state => ({ ...state, [id]: true }));
          setMode(mode === id ? 'off' : id);
        }} />)}
    </View>
    {visited.bonus || visited.switch ? <View style={{ display: mode === 'off' ? 'none' : 'flex',
      padding: 12, backgroundColor: colors.surface, borderRadius: 16, gap: 12 }}>
      <Fact label="Savings planner" result={uiJoin('Session only', ' · ', 'AUD')} />
      {visited.bonus ? <View style={{ display: mode === 'bonus' ? 'flex' : 'none' }}>
        {saved.length && !context.details ? <Button title="Retry matching" variant="secondary" onPress={load} /> : null}
        <BonusPanel key={JSON.stringify([today, context.manifest?.files.core?.sha256, context.manifest?.files.details?.sha256,
          ...saved.map(i => i.ref.id)])} items={saved} today={today} context={context} load={load} />
      </View> : null}
      {visited.switch ? <View style={{ display: mode === 'switch' ? 'flex' : 'none' }}>
        <SwitchPanel balance={balance} current={current} />
      </View> : null}
    </View> : null}
  </View>;
}
