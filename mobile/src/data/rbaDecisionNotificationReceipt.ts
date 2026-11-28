import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'ar-rates:rba-decision-notification-receipts:v1';
const MAX_RECEIPTS = 64;
let queue: Promise<unknown> = Promise.resolve();

export interface RbaAlert {
  date: string;
  rate: number;
  previousRate?: number;
}

function identity(alert: RbaAlert): string {
  return [alert.previousRate === undefined ? 'hold' : 'change', alert.date, alert.rate].join('|');
}

function validAlert(value: unknown): value is RbaAlert {
  if (!value || typeof value !== 'object') return false;
  const alert = value as Partial<RbaAlert>;
  return typeof alert.date === 'string' && /^\d{4}-\d\d-\d\d$/.test(alert.date) &&
    Number.isFinite(alert.rate) && (alert.previousRate === undefined || Number.isFinite(alert.previousRate));
}

function readState(raw: string | null): { sent: string[]; pending: RbaAlert[] } {
  const data = raw ? JSON.parse(raw) : null;
  if (Array.isArray(data)) {
    const sent: string[] = [];
    for (const entry of data) {
      if (typeof entry !== 'string') continue;
      const [date, effective, rate, , outcome] = entry.split('|');
      sent.push([outcome === 'hold' ? 'hold' : 'change', outcome === 'hold' ? date : effective || date, Number(rate)].join('|'));
    }
    return { sent, pending: [] };
  }
  return {
    sent: Array.isArray(data?.sent) ? data.sent.filter((id: unknown) => typeof id === 'string') : [],
    pending: Array.isArray(data?.pending) ? data.pending.filter(validAlert) : [],
  };
}

/** Persist pending decisions before delivery and record completion only after scheduling succeeds. */
export function deliverRbaAlerts(
  incoming: RbaAlert[],
  schedule: (alert: RbaAlert, id: string) => Promise<boolean>,
): Promise<number> {
  const run = queue.then(async () => {
    const state = readState(await AsyncStorage.getItem(STORAGE_KEY));
    const known = new Set([...state.sent, ...state.pending.map(identity)]);
    for (const alert of incoming) {
      const id = identity(alert);
      if (known.has(id)) continue;
      known.add(id);
      state.pending.push(alert);
    }
    if (!state.pending.length) return 0;
    const save = () => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    await save();
    let delivered = 0;
    while (state.pending.length && delivered < 3) {
      const alert = state.pending[0];
      const id = identity(alert);
      if (!await schedule(alert, id)) break;
      state.pending.shift();
      state.sent = [...state.sent, id].slice(-MAX_RECEIPTS);
      await save();
      delivered++;
    }
    return delivered;
  });
  queue = run.catch(() => undefined);
  return run;
}
