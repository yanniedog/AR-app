import { FileSystem } from 'react-native-file-access';

type InFlightHash = {
  path: string;
  signal?: AbortSignal;
  promise: Promise<string>;
};

let inFlightHash: InFlightHash | null = null;
let pendingNativeReads = 0;

const toNativePath = (path: string): string =>
  path.startsWith('file://') ? decodeURI(path.slice('file://'.length)) : path;

/** Compute a file digest off the JavaScript thread. */
export function hashFileSha256(path: string, signal?: AbortSignal): Promise<string> {
  const nativePath = toNativePath(path);
  if (signal?.aborted) return Promise.reject(new Error('APK verification has expired'));
  if (inFlightHash && !inFlightHash.signal?.aborted) {
    if (inFlightHash.path === nativePath && inFlightHash.signal === signal) return inFlightHash.promise;
    return Promise.reject(new Error('Another APK sha256 verification is still in progress'));
  }
  // Native hashing has no cancellation API. Allow a fresh read after a timeout
  // without accumulating unbounded native workers if the device storage hangs.
  if (pendingNativeReads >= 2) return Promise.reject(new Error('APK sha256 verification is waiting for storage'));
  const nativeRead = FileSystem.hash(nativePath, 'SHA-256');
  pendingNativeReads += 1;
  const promise = nativeRead.finally(() => {
    pendingNativeReads -= 1;
    if (inFlightHash?.promise === promise) inFlightHash = null;
  });
  inFlightHash = { path: nativePath, signal, promise };
  return promise;
}
