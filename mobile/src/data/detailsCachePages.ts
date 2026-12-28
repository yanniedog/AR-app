import * as FileSystem from 'expo-file-system/legacy';
import type { DetailsPayload } from '../types';
import { yieldToUi } from '../lib/yieldToUi';
import { parseConditionPage } from './conditionPage';

/** Native scans and authenticates the original bytes. The comma ending each
 * intermediate page is between complete product members. Parsing one page per
 * turn keeps the financial data private until every page has verified. */
export async function readVerifiedDetailsPages(file: string, contentSha: string, progress?: { stage: (stage: 'parse' | 'verify') => void; checkpoint: () => void }): Promise<DetailsPayload | null> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { getNativeHistoryCodec } = require('../../modules/history-codec') as typeof import('../../modules/history-codec');
  const native = getNativeHistoryCodec();
  if (!native?.planDetailsPagesAsync || !native.readDetailsPageAsync) return null;
  const pages = await native.planDetailsPagesAsync(file, contentSha);
  if (!pages) return null;
  progress?.stage('parse');
  let result: DetailsPayload | undefined;
  let size = 0;
  for (const [index, page] of pages.entries()) {
    if (!Number.isSafeInteger(page.start) || page.start !== size || !Number.isSafeInteger(page.length) || page.length < 1) throw new Error('Invalid details page');
    size += page.length;
    const text = await native.readDetailsPageAsync(file, page.start, page.length, page.sha256);
    // The awaited native read already crosses the scheduler. Measure only
    // the synchronous JS work for this page, not the native bridge wait.
    const sliceStart = Date.now();
    const last = index === pages.length - 1;
    if (!last && !text.endsWith(',')) throw new Error('Invalid details page ending');
    const prefix = index === 0 ? '' : '{"products":{';
    const parsed = parseConditionPage(prefix + (last ? text : text.slice(0, -1) + '}}'));
    const keys = Object.keys(parsed.products);
    if (!keys.length) throw new Error('Empty split product page');
    if (!result) result = parsed as DetailsPayload;
    else {
      for (const key of keys) {
        // Define an own property, matching JSON.parse even for "__proto__".
        Object.defineProperty(result.products, key, {
          value: parsed.products[key], writable: true, enumerable: true, configurable: true,
        });
      }
    }
    progress?.checkpoint();
    // The native file read already crosses the scheduler. Keep input serviced
    // without imposing a second scheduling round trip on every short page.
    if (!last && Date.now() - sliceStart >= 6) {
      await yieldToUi(0);
    }
  }
  progress?.stage('verify');
  const after = await FileSystem.getInfoAsync(file);
  if (!result || !after.exists || after.isDirectory || after.size !== size) throw new Error('Details cache changed while reading');
  return result;
}
