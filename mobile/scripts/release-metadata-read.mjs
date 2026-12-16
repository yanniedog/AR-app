import { setTimeout as sleep } from 'node:timers/promises';

const retryableStatus = new Set([408, 429, 500, 502, 503, 504]);
const transportErrors = new Set([
  'EAI_AGAIN', 'ECONNRESET', 'ETIMEDOUT', 'UND_ERR_SOCKET',
  'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT',
]);

function retryDelay(response, attempt) {
  const hint = response.headers?.get('retry-after')?.trim();
  const backoff = 500 * 2 ** attempt;
  if (!hint) return backoff;
  const delay = /^\d+$/u.test(hint) ? Number(hint) * 1000 : Date.parse(hint) - Date.now();
  return Number.isFinite(delay) ? Math.max(delay, backoff) : Infinity;
}

/**
 * Retry GETs only. Cover body consumption in the same budget as headers.
 * Only a 404 may mean absence. JSON null retains an explicit value wrapper.
 */
export async function readReleaseMetadata(url, label, {
  fetchImpl = fetch, headers, text = false, wait = sleep, now = () => performance.now(),
} = {}) {
  const deadline = now() + 45_000;
  for (let attempt = 0; attempt < 3; attempt++) {
    const remaining = Math.floor(deadline - now());
    if (remaining <= 0) break;
    const signal = AbortSignal.timeout(Math.min(30_000, remaining));
    let delay;
    let failure;
    try {
      const response = await fetchImpl(url, { signal, headers });
      if (response.ok) {
        const value = text ? await response.text() : await response.json();
        if (now() >= deadline) break;
        return { value };
      }
      void response.body?.cancel().catch(() => {});
      if (now() >= deadline) break;
      if (response.status === 404) return null;
      failure = new Error(label + ' HTTP ' + response.status);
      if (!retryableStatus.has(response.status)) throw failure;
      delay = retryDelay(response, attempt);
    } catch (error) {
      if (error?.name !== 'TimeoutError' && !(signal.aborted && error?.name === 'AbortError')
          && !transportErrors.has(error?.cause?.code ?? error?.code)) throw error;
      failure = new Error(label + ' transport failure', { cause: error });
      delay = 500 * 2 ** attempt;
    }
    if (attempt === 2 || now() + delay >= deadline) throw failure;
    await wait(delay);
  }
  throw new Error(label + ' read deadline exceeded');
}
