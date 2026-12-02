import { FileSystem } from 'react-native-file-access';
import { ApkFileReplacedError, ApkVerificationBusyError } from './appUpdateLogic';

type InFlightHash = {
  path: string;
  signal?: AbortSignal;
  promise: Promise<string>;
  replaced: boolean;
};

let inFlightHash: InFlightHash | null = null;
let pendingNativeReads = 0;

const toNativePath = (path: string): string =>
  path.startsWith('file://') ? decodeURI(path.slice('file://'.length)) : path;

/** Invalidate readers of the prior file instance before removing its directory entry. */
export function invalidateFileHash(path: string): void {
  if (inFlightHash?.path === toNativePath(path)) inFlightHash.replaced = true;
}

/** Compute a file digest off the JavaScript thread. */
export function hashFileSha256(path: string, signal?: AbortSignal): Promise<string> {
  const nativePath = toNativePath(path);
  if (signal?.aborted) return Promise.reject(new Error('APK verification has expired'));
  if (inFlightHash && !inFlightHash.replaced && !inFlightHash.signal?.aborted) {
    if (inFlightHash.path === nativePath) return inFlightHash.promise;
    return Promise.reject(new ApkVerificationBusyError('Another APK sha256 verification is still in progress'));
  }
  // Native hashing has no cancellation API. Allow a fresh read after a timeout
  // without accumulating unbounded native workers if the device storage hangs.
  if (pendingNativeReads >= 2) return Promise.reject(new ApkVerificationBusyError('APK sha256 verification is waiting for storage'));
  const nativeRead = FileSystem.hash(nativePath, 'SHA-256');
  pendingNativeReads += 1;
  const read: InFlightHash = {
    path: nativePath, signal, replaced: false,
    promise: nativeRead.then(digest => {
      if (read.replaced) throw new ApkFileReplacedError('APK file changed during verification');
      return digest;
    }).finally(() => {
      pendingNativeReads -= 1;
      if (inFlightHash === read) inFlightHash = null;
    }),
  };
  inFlightHash = read;
  return read.promise;
}
