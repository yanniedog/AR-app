import type { DetailsPayload } from '../types';

export interface DetailsReadProgress {
  stage: (stage: 'read' | 'parse' | 'verify') => void;
  checkpoint: () => void;
}

type Read = Promise<DetailsPayload | null>;
const pending = new Map<string, { result: Read; observers: Set<DetailsReadProgress> }>();

export async function finishPendingDetailsRead(sha: string) {
  await pending.get(sha)?.result;
}

/** Bootstrap and refresh may request the same verified catalogue concurrently.
 * Release the parsed object as soon as the callers receive it. */
export function shareDetailsRead(sha: string, progress: DetailsReadProgress | undefined,
  load: (progress: DetailsReadProgress) => Read): Read {
  const active = pending.get(sha);
  if (active) {
    if (progress) active.observers.add(progress);
    return active.result;
  }
  const observers = new Set(progress ? [progress] : []);
  const result = load({
    stage(stage) { for (const observer of observers) observer.stage(stage); },
    checkpoint() { for (const observer of observers) observer.checkpoint(); },
  }).finally(() => pending.delete(sha));
  pending.set(sha, { result, observers });
  return result;
}
