import { LEDGER_DARK, LEDGER_LIGHT } from './colors';

// A single high-contrast plotting area, surrounded by the system theme.
// Both palettes keep financial good/bad independent of higher/lower rates.
export const chartPanel = {
  fill: LEDGER_LIGHT.ink,
  primary: LEDGER_DARK.ink,
  helper: LEDGER_DARK.mutedInk,
  axis: LEDGER_DARK.controlRule,
  area: LEDGER_DARK.primary,
  marker: LEDGER_DARK.eucalyptus,
  rail: LEDGER_DARK.rule,
};
