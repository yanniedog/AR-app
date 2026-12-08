import * as FileSystem from 'expo-file-system/legacy';
import { Platform } from 'react-native';
import type { DetailsPayload } from '../types';
import { parseJsonHeavy } from '../lib/yieldToUi';
import { readVerifiedDetailsPages } from './detailsCachePages';
import { readDetailsCacheText } from './detailsCacheText';
import { MAX_PAYLOAD_INFLATED_BYTES } from './payloadUtf8';
import { bindVerifiedDetails } from './detailsIdentity';

function androidCodec() {
  if (Platform.OS !== 'android') return null;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { getNativeHistoryCodec } = require('../../modules/history-codec') as typeof import('../../modules/history-codec');
  return getNativeHistoryCodec();
}

async function parseSpool({ uri, contentSha }: { uri: string; contentSha: string }, sha: string) {
  try {
    // Some valid legacy JSON layouts cannot be split on product boundaries.
    const details = await readVerifiedDetailsPages(uri, contentSha)
      ?? await parseJsonHeavy<DetailsPayload>(await readDetailsCacheText(uri, FileSystem.readAsStringAsync));
    return bindVerifiedDetails(details, sha);
  } finally {
    await FileSystem.deleteAsync(uri, { idempotent: true }).catch(() => undefined);
  }
}

export async function decodeCompressedDetails(bytes: Uint8Array, sha: string,
  limit = MAX_PAYLOAD_INFLATED_BYTES, expected = -1): Promise<DetailsPayload | null> {
  const codec = androidCodec();
  if (!codec?.inflateDetailsAsync || !codec.inflateDetailsFileAsync) return null;
  return parseSpool(await codec.inflateDetailsAsync(bytes, sha, limit, expected), sha);
}

export async function readCompressedDetails(path: string, sha: string, expectedBytes: number) {
  const info = await FileSystem.getInfoAsync(path);
  if (!info.exists || info.isDirectory || info.size !== expectedBytes) return null;
  const codec = androidCodec();
  if (!codec?.inflateDetailsFileAsync) return null;
  return parseSpool(await codec.inflateDetailsFileAsync(path, sha, expectedBytes), sha);
}

let nextWrite = 0;
export async function writeCompressedDetails(path: string, bytes: Uint8Array) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { File } = require('expo-file-system') as typeof import('expo-file-system');
  const tmp = new File(`${path}.write-${Date.now()}-${++nextWrite}`);
  try {
    tmp.create();
    const handle = tmp.open();
    try {
      for (let offset = 0; offset < bytes.length; offset += 256 * 1024) {
        handle.writeBytes(bytes.subarray(offset, offset + 256 * 1024));
      }
    } finally {
      handle.close();
    }
    if (tmp.size !== bytes.length) throw new Error('Incomplete compressed details cache write');
    await FileSystem.moveAsync({ from: tmp.uri, to: path });
  } finally {
    await FileSystem.deleteAsync(tmp.uri, { idempotent: true }).catch(() => undefined);
  }
}
