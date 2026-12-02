/** APK verification is Android-only; keep web exports free of native modules. */
export function invalidateFileHash(_path: string): void {}

export async function hashFileSha256(_path: string, _signal?: AbortSignal): Promise<string> {
  throw new Error('Native file hashing is unavailable on web');
}
