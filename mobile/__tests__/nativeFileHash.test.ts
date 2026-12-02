import { FileSystem } from 'react-native-file-access';

import { hashFileSha256, invalidateFileHash } from '../src/lib/nativeFileHash';

describe('hashFileSha256', () => {
  beforeEach(() => {
    jest.mocked(FileSystem.hash).mockClear();
  });

  it('normalizes file URIs and reuses native work for the same path', async () => {
    let resolveHash!: (digest: string) => void;
    jest.mocked(FileSystem.hash).mockImplementationOnce(
      () => new Promise<string>((resolve) => { resolveHash = resolve; }),
    );

    const first = hashFileSha256('file:///docs/app%20update.apk', new AbortController().signal);
    const repeated = hashFileSha256('file:///docs/app%20update.apk', new AbortController().signal);

    expect(FileSystem.hash).toHaveBeenCalledTimes(1);
    expect(FileSystem.hash).toHaveBeenCalledWith('/docs/app update.apk', 'SHA-256');
    resolveHash('abc123');
    await expect(Promise.all([first, repeated])).resolves.toEqual(['abc123', 'abc123']);
  });

  it('rehashes a replacement at the same path after the earlier verifier times out', async () => {
    let finishOriginal!: (digest: string) => void;
    jest.mocked(FileSystem.hash)
      .mockImplementationOnce(() => new Promise(resolve => { finishOriginal = resolve; }))
      .mockResolvedValueOnce('replacement');
    const expired = new AbortController();
    const original = hashFileSha256('/docs/update.apk', expired.signal);
    expired.abort();
    const retry = hashFileSha256('/docs/update.apk', new AbortController().signal);
    await expect(retry).resolves.toBe('replacement');
    finishOriginal('original');
    await expect(original).resolves.toBe('original');
    expect(FileSystem.hash).toHaveBeenCalledTimes(2);
  });

  it('invalidates an old reader when an explicit replacement starts before its timeout', async () => {
    let finish!: (digest: string) => void;
    jest.mocked(FileSystem.hash)
      .mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }))
      .mockResolvedValueOnce('new file');
    const original = hashFileSha256('file:///docs/check.apk');
    invalidateFileHash('/docs/check.apk');
    await expect(hashFileSha256('/docs/check.apk')).resolves.toBe('new file');
    finish('old file');
    await expect(original).rejects.toThrow(/changed during verification/);
  });

  it('refuses another path until the active native hash settles', async () => {
    let resolveHash!: (digest: string) => void;
    jest.mocked(FileSystem.hash).mockImplementationOnce(
      () => new Promise<string>((resolve) => { resolveHash = resolve; }),
    );

    const active = hashFileSha256('/docs/first.apk');
    await expect(hashFileSha256('/docs/second.apk')).rejects.toThrow(
      /another APK sha256 verification is still in progress/i,
    );
    expect(FileSystem.hash).toHaveBeenCalledTimes(1);

    resolveHash('first');
    await expect(active).resolves.toBe('first');
    jest.mocked(FileSystem.hash).mockResolvedValueOnce('second');
    await expect(hashFileSha256('/docs/second.apk')).resolves.toBe('second');
    expect(FileSystem.hash).toHaveBeenCalledTimes(2);
  });
});
