import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';
import * as SecureStore from 'expo-secure-store';
import { completePerformanceAudit, getPerformanceAuditState } from '../src/lib/performanceAudit';
import { makePerformanceAuditReport } from '../__fixtures__/performanceAuditReport';

// eslint-disable-next-line import/first -- imports after jest mocks
import {
  ANDROID_LOG_PATH_HINT,
  DEBUG_LOG_UPLOAD_RECEIPT_KEY,
  MAX_AUDIT_SNAPSHOT_BODY_CHARS,
  MAX_AUDIT_SNAPSHOT_STORAGE_CHARS,
  MAX_LOG_BYTES,
  MAX_LOG_FILE_BYTES,
  MAX_LOG_LINES,
  LOG_FILE_ROLLOVER_TARGET_BYTES,
  PASTE_RS_MAX_FULL_UPLOAD_BYTES,
  PASTE_RS_TAIL_MAX_BYTES,
  PASTE_CNET_URL,
  PASTE_RS_URL,
  RingBuffer,
  debugLog,
  debugLogUploadShareUrl,
  deleteDebugLogUpload,
  deleteDebugLogUploadAndReceipt,
  formatEntry,
  formatErrorTrace,
  formatLogUploadBody,
  formatVersionedLogExport,
  formatLogDisplayTail,
  getDebugLogFlushDiagnostics,
  installGlobalErrorHandlers,
  loadDebugLogUploadReceipt,
  parseLogLine,
  redactSecrets,
  resetConsoleMirrorForTests,
  resetGlobalErrorHandlersForTests,
  saveDebugLogUploadReceipt,
  uploadDebugLog,
  uploadLogsToPasteRs,
} from '../src/lib/debugLog';
import {
  LEGACY_PERFORMANCE_AUDIT_STORAGE_KEYS,
  LATEST_PERFORMANCE_AUDIT_STORAGE_KEY,
  PERFORMANCE_AUDIT_SCHEMA_VERSION,
} from '../src/lib/performanceAuditSchema';
import {
  setDiagnosticsEnabled,
  setObservabilityDepsForTests,
  type CrashlyticsLike,
} from '../src/lib/observability';

const crashlyticsApi: CrashlyticsLike = {
  log: jest.fn(),
  recordError: jest.fn(),
  setAttribute: jest.fn(async () => {}),
  isCrashlyticsCollectionEnabled: false,
  setCrashlyticsCollectionEnabled: jest.fn(async (enabled: boolean) => {
    crashlyticsApi.isCrashlyticsCollectionEnabled = enabled;
  }),
};

describe('redactSecrets', () => {
  it('keeps every redaction family protected behind the fast prefilters', () => {
    const inputs = [
      'ExPo_ToKeN=confidential', 'Bearer confidential', 'Authorization: confidential',
      'API-KEY=confidential', 'secret:confidential', 'Password confidential', 'token=confidential',
      '"api_key":"confidential"', "'password':'confidential'",
      'uid=confidential', 'user-id=confidential', 'subscription_id=confidential', 'subscriptionId=confidential',
      'confidential@example.com',
    ];
    for (const input of inputs) expect(redactSecrets(input)).not.toContain('confidential');
  });
  it('redacts EXPO_TOKEN and bearer tokens', () => {
    const input = 'auth EXPO_TOKEN=abc123 Bearer sk-live-xyz token=secretval';
    const out = redactSecrets(input);
    expect(out).not.toContain('abc123');
    expect(out).not.toContain('sk-live-xyz');
    expect(out).toContain('[REDACTED]');
  });

  it.each(['Authorization: Bearer', 'authorization: bearer', 'Authorization: Basic'])(
    'redacts the complete %s credential', (header) => {
      const out = redactSecrets(`${header} sk-live-xyz request=completed`);
      expect(out).not.toContain('sk-live-xyz');
      expect(out).toContain('[REDACTED]');
      expect(out).toContain('request=completed');
    },
  );

  it.each(['Bearer', 'Basic'])('redacts quoted Authorization %s values and preserves JSON', (scheme) => {
    const out = redactSecrets(JSON.stringify({ headers: { Authorization: `${scheme} sk-live-xyz` }, request: 'completed' }));
    expect(out).not.toContain('sk-live-xyz');
    expect(JSON.parse(out)).toEqual({ headers: { Authorization: '[REDACTED]' }, request: 'completed' });
    expect(redactSecrets(`'authorization': '${scheme} sk-live-xyz'`)).toBe("'authorization': '[REDACTED]'");
  });

  it('redacts account identifiers and email addresses', () => {
    const out = redactSecrets(
      'auth signed in uid=firebase-123 email=person@example.com subscriptionId=sub-secret',
    );
    expect(out).not.toContain('firebase-123');
    expect(out).not.toContain('person@example.com');
    expect(out).not.toContain('sub-secret');
  });
});

describe('formatErrorTrace', () => {
  it('keeps the full stack on one physical log line', () => {
    const error = new Error('audit failed');
    const trace = formatErrorTrace(error);
    expect(trace).toContain('Error: audit failed');
    expect(trace).toContain(String.raw`\n`);
    expect(trace).not.toContain('\n');
  });

  it('formats non-Error rejection values safely', () => {
    expect(formatErrorTrace(undefined)).toBe('undefined');
    expect(formatErrorTrace({ reason: 'slow' })).toBe('{"reason":"slow"}');
  });
});

describe('RingBuffer', () => {
  it('evicts oldest lines when exceeding MAX_LOG_LINES', () => {
    const buf = new RingBuffer();
    for (let i = 0; i < MAX_LOG_LINES + 5; i++) {
      buf.append({
        ts: new Date().toISOString(),
        level: 'debug',
        tag: 't',
        message: `line-${i}`,
      });
    }
    expect(buf.size()).toBe(MAX_LOG_LINES);
    expect(buf.getText()).toContain(`line-${MAX_LOG_LINES + 4}`);
    expect(buf.getText()).not.toContain('line-0');
  });

  it('evicts by byte budget', () => {
    const buf = new RingBuffer();
    const chunk = 'x'.repeat(1024);
    const lines = Math.ceil(MAX_LOG_BYTES / (chunk.length + 40)) + 2;
    for (let i = 0; i < lines; i++) {
      buf.append({
        ts: new Date().toISOString(),
        level: 'info',
        tag: 'big',
        message: `${chunk}-${i}`,
      });
    }
    expect(buf.size()).toBeLessThan(lines);
    expect(buf.getText().length).toBeLessThanOrEqual(MAX_LOG_BYTES + 512);
  });

  it('uses a stable cursor after head entries are evicted', () => {
    const buf = new RingBuffer();
    for (let i = 0; i < MAX_LOG_LINES; i++) {
      buf.append({
        ts: new Date().toISOString(),
        level: 'debug',
        tag: 'old',
        message: `line-${i}`,
      });
    }
    const cursor = buf.getCursor();
    buf.append({
      ts: new Date().toISOString(),
      level: 'error',
      tag: 'new',
      message: 'route failed',
    });

    expect(buf.size()).toBe(MAX_LOG_LINES);
    expect(buf.getEntriesAfter(cursor)).toEqual([
      expect.objectContaining({ tag: 'new', message: 'route failed' }),
    ]);
  });
});

describe('formatLogUploadBody', () => {
  it('wraps entries with header metadata', () => {
    const body = formatLogUploadBody('2026-01-01T00:00:00.000Z [INFO] app: hi', {
      app: '1.0.0',
      lines: '1',
    });
    expect(body).toContain('# AR-app mobile debug log');
    expect(body).toContain('app=1.0.0');
    expect(body).toContain('[INFO] app: hi');
  });

  it('re-redacts restored legacy entries at export time', () => {
    const body = formatLogUploadBody(
      '2026-01-01T00:00:00.000Z [INFO] auth: signed in uid=legacy-user person@example.com',
    );
    expect(body).not.toContain('legacy-user');
    expect(body).not.toContain('person@example.com');
  });

  it('puts the exact installed app version and build in every canonical export', () => {
    const body = formatVersionedLogExport('log body', '1.2.3', '456', {
      app_version: 'stale',
      build_version: 'stale',
    });
    expect(body).toContain('app_version=1.2.3');
    expect(body).toContain('build_version=456');
    expect(body).not.toContain('stale');
  });

  it('uses compact review exports by default while allowing explicit full evidence sharing', () => {
    const report = JSON.stringify({ sessionId: 'test-export', checks: [] });
    expect(formatVersionedLogExport(report, '1.0.229', '290')).toContain('# Compact diagnostic export v1');
    const full = formatVersionedLogExport(report, '1.0.229', '290', {}, { fullEvidence: true });
    expect(full).toContain(report);
    expect(full).not.toContain('# Compact diagnostic export v1');
  });
});

describe('uploadDebugLog', () => {
  const contentUrl = 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555';
  const shareUrl = 'https://paste.rs/short';
  const cnetSuccess = {
    status: 201,
    text: async () => JSON.stringify({ url: contentUrl, delete_key: 'delete-secret' }),
  };

  it('prefers the paste.rs share URL over the content-host URL', () => {
    expect(debugLogUploadShareUrl({
      url: 'https://paste.c-net.org/content',
      shareUrl: 'https://paste.rs/short',
    })).toBe('https://paste.rs/short');
    expect(debugLogUploadShareUrl({ url: 'https://paste.c-net.org/content' }))
      .toBe('https://paste.c-net.org/content');
  });

  it('uploads the full body to c-net then shortens only that URL via paste.rs', async () => {
    const mockFetch = jest
      .fn()
      .mockResolvedValueOnce(cnetSuccess)
      .mockResolvedValueOnce({ status: 201, text: async () => shareUrl }) as unknown as typeof fetch;
    const hosted: Array<{ url: string; shareUrl?: string }> = [];

    const result = await uploadDebugLog('hello', mockFetch, {
      onContentHosted: (partial) => {
        hosted.push({ url: partial.url, shareUrl: partial.shareUrl });
      },
    });

    expect(hosted).toEqual([{ url: contentUrl, shareUrl: undefined }]);
    expect(result).toEqual(expect.objectContaining({
      url: contentUrl,
      shareUrl,
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
      attempts: 2,
      truncated: false,
      clientTruncated: false,
    }));
    expect(mockFetch).toHaveBeenNthCalledWith(
      1,
      PASTE_CNET_URL,
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Accept: 'application/json, */*',
          'X-UUID': '1',
        }),
        body: 'hello',
        signal: expect.any(AbortSignal),
      }),
    );
    expect(mockFetch).toHaveBeenNthCalledWith(
      2,
      PASTE_RS_URL,
      expect.objectContaining({
        method: 'POST',
        body: contentUrl,
        signal: expect.any(AbortSignal),
      }),
    );
  });

  it('never posts the full log body to paste.rs', async () => {
    const body = `full-log-${'x'.repeat(PASTE_RS_MAX_FULL_UPLOAD_BYTES)}`;
    const largeContent = 'https://paste.c-net.org/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';
    const mockFetch = jest
      .fn()
      .mockResolvedValueOnce({
        status: 200,
        text: async () => JSON.stringify({ url: largeContent, delete_key: 'delete-large' }),
      })
      .mockResolvedValueOnce({ status: 201, text: async () => 'https://paste.rs/large-short' }) as unknown as typeof fetch;

    const result = await uploadDebugLog(body, mockFetch);
    const exactBytes = new TextEncoder().encode(body).length;

    expect(result).toEqual(expect.objectContaining({
      url: largeContent,
      shareUrl: 'https://paste.rs/large-short',
      provider: 'paste.c-net.org',
      originalBytes: exactBytes,
      uploadedBytes: exactBytes,
    }));
    expect(mockFetch).toHaveBeenNthCalledWith(1, PASTE_CNET_URL, expect.objectContaining({ body }));
    expect(mockFetch).toHaveBeenNthCalledWith(2, PASTE_RS_URL, expect.objectContaining({ body: largeContent }));
    expect((mockFetch as jest.Mock).mock.calls.filter(([url]) => url === PASTE_RS_URL)
      .every(([, init]) => init.body === largeContent)).toBe(true);
  });

  it('surfaces the c-net URL when paste.rs shortener fails', async () => {
    const mockFetch = jest
      .fn()
      .mockResolvedValueOnce(cnetSuccess)
      .mockResolvedValueOnce({ status: 503, text: async () => 'shortener down' }) as unknown as typeof fetch;

    const result = await uploadDebugLog('hello', mockFetch);

    expect(result).toEqual(expect.objectContaining({
      url: contentUrl,
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
      attempts: 2,
    }));
    expect(result.shareUrl).toBeUndefined();
  });

  it('surfaces the c-net URL after an ambiguous paste.rs shortener failure', async () => {
    const mockFetch = jest
      .fn()
      .mockResolvedValueOnce(cnetSuccess)
      .mockRejectedValueOnce(new Error('response lost after shortener submission')) as unknown as typeof fetch;

    const result = await uploadDebugLog('hello', mockFetch);

    expect(result).toEqual(expect.objectContaining({
      url: contentUrl,
      deleteKey: 'delete-secret',
      attempts: 2,
    }));
    expect(result.shareUrl).toBeUndefined();
  });

  it('deletes a truncated paste.rs shortener and keeps the c-net content URL', async () => {
    const partialUrl = 'https://paste.rs/partial-short';
    const mockFetch = jest
      .fn()
      .mockResolvedValueOnce(cnetSuccess)
      .mockResolvedValueOnce({ status: 206, text: async () => partialUrl })
      .mockResolvedValueOnce({ status: 200 }) as unknown as typeof fetch;

    const result = await uploadDebugLog('hello', mockFetch);

    expect(result).toEqual(expect.objectContaining({
      url: contentUrl,
      provider: 'paste.c-net.org',
      attempts: 2,
    }));
    expect(result.shareUrl).toBeUndefined();
    expect(mockFetch).toHaveBeenNthCalledWith(
      3,
      partialUrl,
      expect.objectContaining({ method: 'DELETE', signal: expect.any(AbortSignal) }),
    );
    expect((mockFetch as jest.Mock).mock.calls[2][1]).not.toHaveProperty('headers');
  });

  it('fails clearly when the primary c-net upload fails', async () => {
    const mockFetch = jest
      .fn()
      .mockResolvedValueOnce({ status: 503, text: async () => 'primary down' }) as unknown as typeof fetch;

    await expect(uploadDebugLog('hello', mockFetch)).rejects.toMatchObject({
      attempts: 1,
      message: expect.stringContaining('The complete debug-log upload failed'),
    });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect((mockFetch as jest.Mock).mock.calls.every(([url]) => url !== PASTE_RS_URL)).toBe(true);
  });

  it('does not retry an ambiguous primary c-net network failure', async () => {
    const mockFetch = jest
      .fn()
      .mockRejectedValueOnce(new Error('response lost after submission'))
      .mockResolvedValueOnce(cnetSuccess) as unknown as typeof fetch;

    await expect(uploadDebugLog('hello', mockFetch)).rejects.toMatchObject({
      attempts: 1,
      mayHaveUploaded: true,
    });
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('rejects a primary response outside the exact HTTPS allowlist', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 200,
      text: async () => JSON.stringify({ url: 'https://example.com/not-allowed', delete_key: 'x' }),
    })) as unknown as typeof fetch;

    await expect(uploadDebugLog('hello', mockFetch)).rejects.toThrow(
      'The complete debug-log upload failed',
    );
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('rejects a c-net success response that cannot be deleted', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 201,
      text: async () => JSON.stringify({
        url: 'https://paste.c-net.org/aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
      }),
    })) as unknown as typeof fetch;

    await expect(uploadDebugLog('hello', mockFetch)).rejects.toThrow(
      'paste.c-net.org returned an invalid upload link',
    );
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('rejects a non-transient primary client error without contacting paste.rs', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 400,
      text: async () => 'bad request',
    })) as unknown as typeof fetch;

    await expect(uploadDebugLog('hello', mockFetch)).rejects.toThrow('paste.c-net.org rejected the upload');
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });
});

describe('deleteDebugLogUpload', () => {
  it('deletes only an allowlisted backup upload with its key', async () => {
    const mockFetch = jest.fn(async () => ({ status: 204 })) as unknown as typeof fetch;
    const url = 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555';

    await deleteDebugLogUpload(url, 'delete-secret', mockFetch);

    expect(mockFetch).toHaveBeenCalledWith(
      url,
      expect.objectContaining({
        method: 'DELETE',
        headers: { 'X-Delete-Key': 'delete-secret' },
        signal: expect.any(AbortSignal),
      }),
    );
  });

  it('deletes an allowlisted paste.rs upload without sending a deletion key', async () => {
    const mockFetch = jest.fn(async () => ({ status: 200 })) as unknown as typeof fetch;
    const url = 'https://paste.rs/abc123';

    await deleteDebugLogUpload(url, undefined, mockFetch);

    expect(mockFetch).toHaveBeenCalledWith(
      url,
      expect.objectContaining({ method: 'DELETE', signal: expect.any(AbortSignal) }),
    );
    expect((mockFetch as jest.Mock).mock.calls[0][1]).not.toHaveProperty('headers');
  });

  it('rejects non-backup URLs before sending the delete key', async () => {
    const mockFetch = jest.fn() as unknown as typeof fetch;
    await expect(
      deleteDebugLogUpload('https://example.com/not-allowed', 'delete-secret', mockFetch),
    ).rejects.toThrow('cannot be deleted');
    expect(mockFetch).not.toHaveBeenCalled();
  });
});

describe('durable debug-log upload deletion receipt', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    await SecureStore.deleteItemAsync(DEBUG_LOG_UPLOAD_RECEIPT_KEY);
  });

  it('uses an Expo-compatible receipt key', () => {
    expect(DEBUG_LOG_UPLOAD_RECEIPT_KEY).toBe('ar.debug-log.public-upload-receipt.v1');
  });

  it('persists and restores only an exact allowlisted deletion capability', async () => {
    const receipt = await saveDebugLogUploadReceipt({
      url: 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555',
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
    }, '2026-08-15T00:00:00.000Z');

    await expect(loadDebugLogUploadReceipt()).resolves.toEqual(receipt);
    expect(SecureStore.setItemAsync).toHaveBeenCalledWith(
      DEBUG_LOG_UPLOAD_RECEIPT_KEY,
      JSON.stringify([receipt]),
      { keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY },
    );
    await expect(saveDebugLogUploadReceipt({
      url: 'https://example.com/private',
      provider: 'paste.rs',
    })).rejects.toThrow('invalid');
  });

  it('retains the receipt when the host does not confirm deletion', async () => {
    const receipt = await saveDebugLogUploadReceipt({
      url: 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555',
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
    });
    const mockFetch = jest.fn(async () => ({ status: 503 })) as unknown as typeof fetch;

    await expect(deleteDebugLogUploadAndReceipt(receipt, mockFetch)).rejects.toThrow('status 503');
    await expect(loadDebugLogUploadReceipt()).resolves.toEqual(receipt);
  });

  it('retains the receipt when deletion times out', async () => {
    const receipt = await saveDebugLogUploadReceipt({
      url: 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555',
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
    });
    const mockFetch = jest.fn((_url: string, init?: RequestInit) => new Promise((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => {
        const error = new Error('aborted');
        error.name = 'AbortError';
        reject(error);
      });
    })) as unknown as typeof fetch;

    await expect(deleteDebugLogUploadAndReceipt(receipt, mockFetch, 1)).rejects.toThrow(
      'did not confirm deletion',
    );
    await expect(loadDebugLogUploadReceipt()).resolves.toEqual(receipt);
  });

  it('removes the receipt only after confirmed deletion or confirmed absence', async () => {
    const save = () => saveDebugLogUploadReceipt({
      url: 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555',
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
    });
    let receipt = await save();
    await deleteDebugLogUploadAndReceipt(
      receipt,
      jest.fn(async () => ({ status: 204 })) as unknown as typeof fetch,
    );
    await expect(loadDebugLogUploadReceipt()).resolves.toBeNull();

    receipt = await save();
    await deleteDebugLogUploadAndReceipt(
      receipt,
      jest.fn(async () => ({ status: 404 })) as unknown as typeof fetch,
    );
    await expect(loadDebugLogUploadReceipt()).resolves.toBeNull();
  });

  it('persists the paste.rs shareUrl beside the c-net content receipt', async () => {
    const receipt = await saveDebugLogUploadReceipt({
      url: 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555',
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
      shareUrl: 'https://paste.rs/short',
    });
    await expect(loadDebugLogUploadReceipt()).resolves.toEqual(receipt);
    expect(receipt.shareUrl).toBe('https://paste.rs/short');
  });

  it('deletes the content host then best-effort deletes the shortener', async () => {
    const contentUrl = 'https://paste.c-net.org/11111111-2222-3333-4444-555555555555';
    const shareUrl = 'https://paste.rs/short';
    const receipt = await saveDebugLogUploadReceipt({
      url: contentUrl,
      provider: 'paste.c-net.org',
      deleteKey: 'delete-secret',
      shareUrl,
    });
    const mockFetch = jest.fn(async () => ({ status: 204 })) as unknown as typeof fetch;

    await deleteDebugLogUploadAndReceipt(receipt, mockFetch);

    expect(mockFetch).toHaveBeenNthCalledWith(
      1,
      contentUrl,
      expect.objectContaining({
        method: 'DELETE',
        headers: { 'X-Delete-Key': 'delete-secret' },
      }),
    );
    expect(mockFetch).toHaveBeenNthCalledWith(
      2,
      shareUrl,
      expect.objectContaining({ method: 'DELETE' }),
    );
    expect((mockFetch as jest.Mock).mock.calls[1][1]).not.toHaveProperty('headers');
    await expect(loadDebugLogUploadReceipt()).resolves.toBeNull();
  });
});

describe('uploadLogsToPasteRs', () => {
  it('returns paste URL on 201', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 201,
      text: async () => 'https://paste.rs/abc123',
    })) as unknown as typeof fetch;
    const result = await uploadLogsToPasteRs('hello', mockFetch);
    expect(result.url).toBe('https://paste.rs/abc123');
    expect(result.truncated).toBe(false);
    expect(result.clientTruncated).toBe(false);
    expect(result.attempts).toBe(1);
    expect(result.originalBytes).toBe(5);
    expect(result.uploadedBytes).toBe(5);
    expect(mockFetch).toHaveBeenCalledWith(
      'https://paste.rs/',
      expect.objectContaining({
        method: 'POST',
        body: 'hello',
        signal: expect.any(AbortSignal),
      }),
    );
  });

  it.each(['http://paste.rs/link', 'https://example.com/link'])('rejects an invalid success URL %s without retry', async url => {
    const send = jest.fn(async () => ({ status: 201, text: async () => url })) as unknown as typeof fetch;
    await expect(uploadLogsToPasteRs('hello', send)).rejects.toThrow('invalid upload link');
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('marks truncated on 206', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 206,
      text: async () => 'https://paste.rs/partial',
    })) as unknown as typeof fetch;
    const result = await uploadLogsToPasteRs('big log', mockFetch);
    expect(result.truncated).toBe(true);
    expect(result.clientTruncated).toBe(false);
  });

  it('retries 429 once and bounds Retry-After before succeeding', async () => {
    const sleep = jest.fn(async () => {});
    const mockFetch = jest
      .fn()
      .mockResolvedValueOnce({
        status: 429,
        headers: { get: () => '30' },
        text: async () => 'rate limited',
      })
      .mockResolvedValueOnce({
        status: 201,
        text: async () => 'https://paste.rs/retried',
      }) as unknown as typeof fetch;

    const result = await uploadLogsToPasteRs('x', mockFetch, { sleep });

    expect(result.url).toBe('https://paste.rs/retried');
    expect(result.attempts).toBe(2);
    expect(sleep).toHaveBeenCalledWith(5_000);
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it('uses a UTF-8-safe 128 KiB newest tail for the final attempt', async () => {
    const body = `${'old😀'.repeat(40_000)}\nNEWEST-END-😀`;
    const mockFetch = jest
      .fn()
      .mockRejectedValueOnce(new TypeError('network request failed'))
      .mockResolvedValueOnce({
        status: 503,
        text: async () => '<html><body>Unavailable</body></html>',
      })
      .mockResolvedValueOnce({
        status: 201,
        text: async () => 'https://paste.rs/tail',
      }) as unknown as typeof fetch;

    const result = await uploadLogsToPasteRs(body, mockFetch, {
      sleep: async () => {},
    });
    const tailBody = (mockFetch as jest.Mock).mock.calls[2][1].body as string;

    expect(result.url).toBe('https://paste.rs/tail');
    expect(result.attempts).toBe(3);
    expect(result.clientTruncated).toBe(true);
    expect(result.truncated).toBe(false);
    expect(result.originalBytes).toBe(new TextEncoder().encode(body).length);
    expect(result.uploadedBytes).toBe(new TextEncoder().encode(tailBody).length);
    expect(result.uploadedBytes).toBeLessThanOrEqual(PASTE_RS_TAIL_MAX_BYTES);
    expect(tailBody).toContain('Earlier debug log content omitted locally');
    expect(tailBody).toContain('NEWEST-END-😀');
    expect(tailBody).not.toContain('\uFFFD');
  });

  it('keeps scanning a blocked opener through a quoted greater-than', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 400,
      text: async () => '<script data-x="></script>">alert(1)</script>Invalid request',
    })) as unknown as typeof fetch;

    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep: async () => {} }),
    ).rejects.toThrow(/Invalid request/);
    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep: async () => {} }),
    ).rejects.not.toThrow(/alert\(1\)/);
  });

  it('does not stop a blocked body at a longer tag name or an unquoted quote', async () => {
    const scripture = jest.fn(async () => ({
      status: 400,
      text: async () => '<script>hidden</scripture>alert(1)</script>Invalid',
    })) as unknown as typeof fetch;
    await expect(
      uploadLogsToPasteRs('x', scripture, { sleep: async () => {} }),
    ).rejects.toThrow(/Invalid/);
    await expect(
      uploadLogsToPasteRs('x', scripture, { sleep: async () => {} }),
    ).rejects.not.toThrow(/alert\(1\)/);

    const unquoted = jest.fn(async () => ({
      status: 400,
      text: async () => '<script data-x=foo">alert(1)</script>Invalid',
    })) as unknown as typeof fetch;
    await expect(
      uploadLogsToPasteRs('x', unquoted, { sleep: async () => {} }),
    ).rejects.not.toThrow(/alert\(1\)/);

    const truncated = jest.fn(async () => ({
      status: 400,
      text: async () => '<div title="alert(1) >',
    })) as unknown as typeof fetch;
    await expect(
      uploadLogsToPasteRs('x', truncated, { sleep: async () => {} }),
    ).rejects.not.toThrow(/alert\(1\)/);
  });

  it('strips slash-marked scripts and keeps text after a length-changing character', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 400,
      text: async () => '<script/>alert(1)</script><script>İ</script>Geçersiz istek',
    })) as unknown as typeof fetch;

    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep: async () => {} }),
    ).rejects.toThrow(/Geçersiz istek/);
    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep: async () => {} }),
    ).rejects.not.toThrow(/alert\(1\)/);
  });

  it('strips a spaced script end tag and decodes entities only once', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 400,
      text: async () => '<script>alert(1)</script >&amp;lt;kept&gt;',
    })) as unknown as typeof fetch;

    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep: async () => {} }),
    ).rejects.toThrow('paste.rs rejected the upload (status 400): &lt;kept> Use Share or Copy instead.');
  });

  it('excludes double-escaped script content from upload error details', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 400,
      text: async () => '<script><!--<script></script>alert(1)</script>Invalid request',
    })) as unknown as typeof fetch;
    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep: async () => {} }),
    ).rejects.toThrow('paste.rs rejected the upload (status 400): Invalid request Use Share or Copy instead.');
  });

  it('does not retry other 4xx responses and strips raw HTML from the error', async () => {
    const mockFetch = jest.fn(async () => ({
      status: 400,
      text: async () =>
        '<html><head><title>Bad request</title></head><body><script>alert(1)</script>Invalid &lt;upload&gt;</body></html>',
    })) as unknown as typeof fetch;

    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep: async () => {} }),
    ).rejects.toThrow(
      'paste.rs rejected the upload (status 400): Bad request Invalid <upload> Use Share or Copy instead.',
    );
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('makes at most three attempts and reports a friendly 5xx failure', async () => {
    const sleep = jest.fn(async () => {});
    const mockFetch = jest.fn(async () => ({
      status: 500,
      text: async () =>
        '<html><head><title>500 Internal Server Error</title></head></html>',
    })) as unknown as typeof fetch;

    await expect(
      uploadLogsToPasteRs('x', mockFetch, { sleep }),
    ).rejects.toThrow(
      'paste.rs is temporarily unavailable (server error 500). Try again later, or use Share or Copy instead.',
    );
    expect(mockFetch).toHaveBeenCalledTimes(3);
    expect(sleep).toHaveBeenCalledTimes(2);
    expect(sleep).toHaveBeenNthCalledWith(1, 1_000);
    expect(sleep).toHaveBeenNthCalledWith(2, 1_000);
  });

  it('aborts each timed-out attempt and stops after the tail attempt', async () => {
    const signals: AbortSignal[] = [];
    const mockFetch = jest.fn((_url: unknown, init?: RequestInit) => {
      if (init?.signal) signals.push(init.signal);
      return new Promise<Response>(() => {});
    }) as unknown as typeof fetch;

    await expect(
      uploadLogsToPasteRs('x', mockFetch, {
        attemptTimeoutMs: 2,
        sleep: async () => {},
      }),
    ).rejects.toThrow('paste.rs did not respond in time');

    expect(mockFetch).toHaveBeenCalledTimes(3);
    expect(signals).toHaveLength(3);
    expect(signals.every((signal) => signal.aborted)).toBe(true);
  });
});

describe('parseLogLine', () => {
  it('round-trips formatted entries', () => {
    const entry = {
      ts: '2026-01-01T00:00:00.000Z',
      level: 'info' as const,
      tag: 'app',
      message: 'bootstrap starting',
    };
    const parsed = parseLogLine(formatEntry(entry));
    expect(parsed).toEqual(entry);
  });

  it('re-redacts identifiers restored from an older persisted log', () => {
    const parsed = parseLogLine(
      '2026-01-01T00:00:00.000Z [INFO ] auth: signed in uid=legacy-user person@example.com',
    );
    expect(parsed?.message).not.toContain('legacy-user');
    expect(parsed?.message).not.toContain('person@example.com');
  });
});

describe('persistent log file', () => {
  const LOG_PATH = 'file:///docs/logs/ar-local.log';
  const AUDIT_SIDECAR_PATH = 'file:///docs/logs/ar-performance-audit-latest.json';

  function installPathAwareFiles(seed: Record<string, string> = {}): Record<string, string> {
    const files = { ...seed };
    (FileSystem.writeAsStringAsync as jest.Mock).mockImplementation(async (path: string, contents: string) => {
      files[path] = contents;
    });
    (FileSystem.readAsStringAsync as jest.Mock).mockImplementation(async (path: string) => {
      if (!(path in files)) throw new Error(`missing file ${path}`);
      return files[path];
    });
    (FileSystem.deleteAsync as jest.Mock).mockImplementation(async (path: string) => {
      delete files[path];
    });
    // Audit persistence verifies durability by size rather than by re-reading
    // and re-parsing what it just wrote, so the fake filesystem must report it.
    (FileSystem.getInfoAsync as jest.Mock).mockImplementation(async (path: string) => (
      path in files
        ? { exists: true, uri: path, size: new TextEncoder().encode(files[path]).length }
        : { exists: false, uri: path }
    ));
    return files;
  }

  beforeEach(async () => {
    jest.clearAllMocks();
    (FileSystem.deleteAsync as jest.Mock).mockReset().mockResolvedValue(undefined);
    (FileSystem.getInfoAsync as jest.Mock).mockReset().mockResolvedValue({ exists: false });
    (FileSystem.readAsStringAsync as jest.Mock).mockReset().mockResolvedValue('');
    (FileSystem.writeAsStringAsync as jest.Mock).mockReset().mockResolvedValue(undefined);
    setObservabilityDepsForTests({
      crashlytics: () => crashlyticsApi,
    });
    await setDiagnosticsEnabled(true);
    await debugLog.clear();
    await AsyncStorage.clear();
  });

  afterEach(() => {
    setObservabilityDepsForTests(null);
  });

  it('writes log lines to the persistent file', async () => {
    debugLog.info('test', 'file persist');
    await debugLog.flushToFile();

    expect(FileSystem.makeDirectoryAsync).toHaveBeenCalledWith(
      'file:///docs/logs/',
      { intermediates: true },
    );
    expect(FileSystem.writeAsStringAsync).toHaveBeenCalled();
    const [path, contents] = (FileSystem.writeAsStringAsync as jest.Mock).mock.calls[0];
    expect(path).toBe(LOG_PATH);
    expect(contents).toContain('file persist');
    expect(contents).not.toContain('secret');
  });

  it('reads and re-redacts the complete current-session file for upload', async () => {
    (FileSystem.readAsStringAsync as jest.Mock).mockResolvedValue(
      '2026-01-01T00:00:00.000Z [INFO ] app: token=old-secret',
    );

    const complete = await debugLog.readCompleteText();

    expect(complete).toContain('token=[REDACTED]');
    expect(complete).not.toContain('old-secret');
  });

  it('keeps the report body out of the physical log and exports exactly one copy', async () => {
    const files = installPathAwareFiles();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=physical app_version=9.8.7 build_version=654`;
    await debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
      sentinel: 'physical-complete-audit',
    });

    // The log records a crash-detectable, recoverable pointer — not the body.
    // A second copy meant compacting, re-serializing and re-redacting the whole
    // report on the JS thread while the audit screen sat frozen at 100%.
    const physicalLog = files[LOG_PATH];
    expect(physicalLog).toContain(`PERFORMANCE_AUDIT_REPORT_BEGIN ${marker}`);
    expect(physicalLog).toContain('PERFORMANCE_AUDIT_REPORT_SIDECAR');
    expect(physicalLog).toContain(`PERFORMANCE_AUDIT_REPORT_END ${marker}`);
    expect(physicalLog).not.toContain('PERFORMANCE_AUDIT_REPORT_JSON');
    expect(physicalLog).not.toContain('physical-complete-audit');
    expect(files[AUDIT_SIDECAR_PATH]).toContain('physical-complete-audit');

    const complete = await debugLog.readCompleteText();
    expect(complete).toContain('# Latest saved performance audit (may be from an earlier app session)');
    expect(complete.match(/physical-complete-audit/g)).toHaveLength(1);
  });

  it('redacts decoded JSON escapes in an older sidecar before export', async () => {
    const files = installPathAwareFiles();
    files[AUDIT_SIDECAR_PATH] = JSON.stringify({
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      summaryMarker: 'PERFORMANCE_AUDIT_SUMMARY token=marker-private',
      reportJson: String.raw`{"schemaVersion":7,"sentinel":"\u0074oken=body-private contact=person@example.com"}`,
    });
    const complete = await debugLog.readCompleteText();
    expect(complete).toContain('[REDACTED]');
    expect(complete).not.toContain('body-private');
    expect(complete).not.toContain('marker-private');
    expect(complete).not.toContain('person@example.com');
  });

  it('keeps the audit block when the physical log is already near capacity', async () => {
    const noiseLine = `${'n'.repeat(8_000)}\n`;
    const nearlyFull = noiseLine.repeat(Math.ceil(MAX_LOG_FILE_BYTES / noiseLine.length));
    const files = installPathAwareFiles({ [LOG_PATH]: nearlyFull });
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=near-full app_version=9.8.7 build_version=654`;
    const report = {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
      sentinel: 'near-full-audit-body',
      checks: Array.from({ length: 40 }, (_, index) => ({
        id: `check-${index}`,
        label: `verbose check ${index}`,
        detail: 'x'.repeat(2_000),
      })),
    };

    await debugLog.storePerformanceAudit(marker, report);

    const physicalLog = files[LOG_PATH];
    expect(physicalLog).toContain(`PERFORMANCE_AUDIT_REPORT_BEGIN ${marker}`);
    expect(physicalLog).toContain(`PERFORMANCE_AUDIT_REPORT_END ${marker}`);
    expect(new TextEncoder().encode(physicalLog).length).toBeLessThanOrEqual(MAX_LOG_FILE_BYTES);
    expect(files[AUDIT_SIDECAR_PATH]).toContain('near-full-audit-body');
  });

  it('keeps a report far larger than the log budget recoverable from the sidecar', async () => {
    const files = installPathAwareFiles();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=oversized app_version=9.8.7 build_version=654`;
    const report = {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
      sentinel: 'oversized-audit-body',
      blob: 'O'.repeat(MAX_LOG_FILE_BYTES + 64 * 1024),
    };

    await debugLog.storePerformanceAudit(marker, report);

    // A body this size no longer influences the log write at all: the block is
    // three short marker lines whatever the report weighs.
    const physicalLog = files[LOG_PATH];
    expect(physicalLog).toContain(`PERFORMANCE_AUDIT_REPORT_BEGIN ${marker}`);
    expect(physicalLog).toContain(`PERFORMANCE_AUDIT_REPORT_END ${marker}`);
    expect(physicalLog).toContain('PERFORMANCE_AUDIT_REPORT_SIDECAR');
    expect(physicalLog).not.toContain(report.blob.slice(0, 64));
    expect(new TextEncoder().encode(physicalLog).length).toBeLessThanOrEqual(MAX_LOG_FILE_BYTES);
    expect(files[AUDIT_SIDECAR_PATH]).toContain('oversized-audit-body');
    expect(files[AUDIT_SIDECAR_PATH]).toContain(report.blob.slice(0, 64));

    const complete = await debugLog.readCompleteText();
    expect(complete).toContain('# Latest saved performance audit (may be from an earlier app session)');
    expect(complete).toContain('oversized-audit-body');
    // The full export includes even fields larger than the rotating log budget.
    expect(JSON.parse(complete.split(`${marker}\n`).at(-1)!).blob).toBe(report.blob);
  });

  it('appends ordinary flushes without rechecking the directory or rewriting the log', async () => {
    const files = installPathAwareFiles();
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- toggle the native append
    const fileAccess = require('react-native-file-access') as {
      FileSystem: { appendFile?: (path: string, data: string) => Promise<void> };
    };
    const appendFile = jest.fn(async (path: string, data: string) => {
      files[path] = (files[path] ?? '') + data;
    });
    fileAccess.FileSystem.appendFile = appendFile;
    const rewrites = FileSystem.writeAsStringAsync as jest.Mock;
    const directoryReads = (FileSystem.getInfoAsync as jest.Mock).mock.calls;

    try {
      debugLog.info('append', 'first line');
      await debugLog.flushToFile();
      const readsAfterFirstFlush = directoryReads.length;
      debugLog.info('append', 'second line');
      await debugLog.flushToFile();
      expect(directoryReads).toHaveLength(readsAfterFirstFlush);

      // The audit forces a physical flush after every one of ~260 checks. Each
      // rewrite would concat and TextEncoder-scan the whole file on the JS
      // thread, so ordinary flushes must never touch the existing bytes.
      expect(appendFile).toHaveBeenCalledTimes(2);
      expect(rewrites.mock.calls.filter(([path]) => path === LOG_PATH)).toHaveLength(0);
      // Call counts alone would still pass if a flush concatenated the existing
      // file and handed the whole thing to appendFile, which is the very cost
      // this change exists to remove. Assert each payload carries only its own
      // bytes.
      const [, firstPayload] = appendFile.mock.calls[0];
      const [, secondPayload] = appendFile.mock.calls[1];
      expect(firstPayload).toContain('first line');
      expect(secondPayload).toContain('second line');
      expect(secondPayload).not.toContain('first line');
      expect(files[LOG_PATH]).toContain('first line');
      expect(files[LOG_PATH]).toContain('second line');
    } finally {
      delete fileAccess.FileSystem.appendFile;
    }
  });

  it('falls back to one bounded rewrite when an append would exceed the log budget', async () => {
    const noiseLine = `${'n'.repeat(8_000)}\n`;
    const nearlyFull = noiseLine.repeat(Math.ceil(MAX_LOG_FILE_BYTES / noiseLine.length));
    const files = installPathAwareFiles({ [LOG_PATH]: nearlyFull });
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- toggle the native append
    const fileAccess = require('react-native-file-access') as {
      FileSystem: { appendFile?: (path: string, data: string) => Promise<void> };
    };
    const appendFile = jest.fn(async (path: string, data: string) => {
      files[path] = (files[path] ?? '') + data;
    });
    fileAccess.FileSystem.appendFile = appendFile;

    try {
      debugLog.info('rollover', 'line past the cap');
      await debugLog.flushToFile();

      expect(appendFile).not.toHaveBeenCalled();
      expect(files[LOG_PATH]).toContain('line past the cap');
      expect(new TextEncoder().encode(files[LOG_PATH]).length)
        .toBeLessThanOrEqual(MAX_LOG_FILE_BYTES);
    } finally {
      delete fileAccess.FileSystem.appendFile;
    }
  });

  it.each([false, true])('waits for the next writer and preserves its physical failure=%s', async (failWrite) => {
    const files = installPathAwareFiles();
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- control the real optional append path
    const fileAccess = require('react-native-file-access') as {
      FileSystem: { appendFile?: (path: string, data: string) => Promise<void> };
    };
    const deferred = () => {
      let resolve!: () => void;
      const promise = new Promise<void>(done => { resolve = done; });
      return { promise, resolve };
    };
    const entered = [deferred(), deferred()];
    const release = [deferred(), deferred()];
    let writes = 0;
    fileAccess.FileSystem.appendFile = async (path, data) => {
      const write = writes++;
      if (write < 2) {
        entered[write].resolve();
        await release[write].promise;
      }
      if (failWrite && write === 1) throw new Error('append failed');
      files[path] = (files[path] ?? '') + data;
    };
    const physicalFailure = new Error('physical write failed');
    if (failWrite) jest.mocked(FileSystem.writeAsStringAsync).mockRejectedValueOnce(physicalFailure);
    const pending: Promise<unknown>[] = [];
    try {
      debugLog.info('perf-audit', 'earlier batch');
      const earlier = debugLog.flushToFile();
      pending.push(earlier);
      await entered[0].promise;
      debugLog.info('perf-audit', 'durable audit checkpoint');
      // Both wait on the old writer. The automatic caller resumes first and
      // empties the queue, but its native append remains deliberately blocked.
      const automatic = debugLog.flushToFile();
      let strictSettled = false;
      const strict = debugLog.flushToFile(true).then(
        () => { strictSettled = true; return null; },
        (error: unknown) => { strictSettled = true; return error; },
      );
      pending.push(automatic, strict);
      release[0].resolve();
      await entered[1].promise;
      await earlier;
      expect(strictSettled).toBe(false);
      expect(files[LOG_PATH]).not.toContain('durable audit checkpoint');
      expect(getDebugLogFlushDiagnostics()).toMatchObject({
        stage: 'append', nativeAppendAvailable: true, queuedLines: 0,
      });
      release[1].resolve();
      await automatic;
      expect(await strict).toBe(failWrite ? physicalFailure : null);
      expect(getDebugLogFlushDiagnostics()).toMatchObject({
        stage: 'idle', lastFailedStage: failWrite ? 'rewrite' : null,
      });
      if (failWrite) {
        expect(files[LOG_PATH]).not.toContain('durable audit checkpoint');
        await debugLog.flushToFile(true);
      }
      // A failed shared writer queues the batch once, without loss/duplication.
      expect(files[LOG_PATH].match(/durable audit checkpoint/g)).toHaveLength(1);
    } finally {
      release.forEach(gate => gate.resolve());
      await Promise.allSettled(pending);
      delete fileAccess.FileSystem.appendFile;
    }
  });

  it('leaves rollover headroom across repeated UTF-8 appends while keeping complete newest lines', async () => {
    const seedLine = `2026-10-12T00:00:00.000Z [INFO ] seed: ${'銀行🏦é'.repeat(256)}\n`;
    const files = installPathAwareFiles({
      [LOG_PATH]: seedLine.repeat(Math.ceil(MAX_LOG_FILE_BYTES / new TextEncoder().encode(seedLine).length)),
    });
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- exercise native append and real rollover selection
    const fileAccess = require('react-native-file-access') as {
      FileSystem: { appendFile?: (path: string, data: string) => Promise<void> };
    };
    fileAccess.FileSystem.appendFile = async (path, data) => {
      files[path] = (files[path] ?? '') + data;
    };
    const writes = jest.mocked(FileSystem.writeAsStringAsync);
    try {
      debugLog.info('perf-audit', `checkpoint-0 ${'銀行🏦é'.repeat(256)}`);
      await debugLog.flushToFile(true);
      expect(new TextEncoder().encode(files[LOG_PATH]).length).toBeLessThanOrEqual(LOG_FILE_ROLLOVER_TARGET_BYTES);
      expect(writes).toHaveBeenCalledTimes(1);
      for (let index = 1; index <= 220; index += 1) {
        debugLog.info('perf-audit', `checkpoint-${index} ${'銀行🏦é'.repeat(256)}`);
        await debugLog.flushToFile(true);
      }
      // More than half a MiB of new checkpoints crosses another cap. It needs
      // one further rollover, not a full-file read/rewrite on every new line.
      expect(writes).toHaveBeenCalledTimes(2);
      const physical = files[LOG_PATH];
      expect(new TextEncoder().encode(physical).length).toBeLessThanOrEqual(MAX_LOG_FILE_BYTES);
      expect(physical).toContain('checkpoint-220');
      expect(physical).not.toContain('\uFFFD');
      expect(physical.split('\n').filter(Boolean).every(line => parseLogLine(line) != null)).toBe(true);
    } finally {
      delete fileAccess.FileSystem.appendFile;
    }
  });

  it('retains a complete newest batch larger than the rollover target when it fits the hard cap', async () => {
    const files = installPathAwareFiles({ [LOG_PATH]: `${'older log line\n'.repeat(100_000)}` });
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- enable bounded native rollover
    const fileAccess = require('react-native-file-access') as {
      FileSystem: { appendFile?: (path: string, data: string) => Promise<void> };
    };
    fileAccess.FileSystem.appendFile = jest.fn();
    try {
      const newest = `large-newest-batch ${'é'.repeat(LOG_FILE_ROLLOVER_TARGET_BYTES / 2 + 64)}`;
      debugLog.info('perf-audit', newest);
      await debugLog.flushToFile(true);
      expect(files[LOG_PATH]).toContain(newest);
      expect(new TextEncoder().encode(files[LOG_PATH]).length).toBeLessThanOrEqual(MAX_LOG_FILE_BYTES);
      expect(fileAccess.FileSystem.appendFile).not.toHaveBeenCalled();
    } finally {
      delete fileAccess.FileSystem.appendFile;
    }
  });

  it('verifies durability by size without re-reading the report it just wrote', async () => {
    const files = installPathAwareFiles();
    const reads = FileSystem.readAsStringAsync as jest.Mock;
    reads.mockClear();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=verify app_version=9.8.7 build_version=654`;

    await debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      sentinel: 'verify-by-size',
      checks: Array.from({ length: 200 }, (_, index) => ({ id: `c${index}`, detail: 'd'.repeat(500) })),
    });

    // Re-reading the log and re-parsing plus re-redacting the sidecar was a
    // megabyte of synchronous JS-thread work that raised Android's ANR dialog.
    expect(reads.mock.calls.map(([path]) => path)).not.toContain(AUDIT_SIDECAR_PATH);
    expect(files[AUDIT_SIDECAR_PATH]).toContain('verify-by-size');
  });

  it('fails persistence when the sidecar lands truncated', async () => {
    const files = installPathAwareFiles();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=truncated app_version=9.8.7 build_version=654`;
    (FileSystem.getInfoAsync as jest.Mock).mockImplementation(async (path: string) => {
      if (!(path in files)) return { exists: false, uri: path };
      const size = new TextEncoder().encode(files[path]).length;
      // Simulate a short write of the sidecar only.
      return { exists: true, uri: path, size: path === AUDIT_SIDECAR_PATH ? size - 1 : size };
    });

    await expect(debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      sentinel: 'truncated-body',
    })).rejects.toThrow('was not verified');
  });

  it('fails persistence when the sidecar is missing entirely', async () => {
    const files = installPathAwareFiles();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=missing app_version=9.8.7 build_version=654`;
    // The sidecar is the only copy of the report body, so an absent file must
    // never read as "size unavailable, assume fine".
    (FileSystem.getInfoAsync as jest.Mock).mockImplementation(async (path: string) => (
      path in files && path !== AUDIT_SIDECAR_PATH
        ? { exists: true, uri: path, size: new TextEncoder().encode(files[path]).length }
        : { exists: false, uri: path }
    ));

    await expect(debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      sentinel: 'missing-sidecar',
    })).rejects.toThrow('was not verified');
  });

  it('accepts a platform that reports no size, on existence alone', async () => {
    const files = installPathAwareFiles();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=nosize app_version=9.8.7 build_version=654`;
    (FileSystem.getInfoAsync as jest.Mock).mockImplementation(async (path: string) => (
      path in files ? { exists: true, uri: path } : { exists: false, uri: path }
    ));

    await expect(debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      sentinel: 'no-size-reported',
    })).resolves.toBeUndefined();
    expect(files[AUDIT_SIDECAR_PATH]).toContain('no-size-reported');
  });

  it('reports each persistence stage so a stall names the step responsible', async () => {
    installPathAwareFiles();
    const stages: string[] = [];
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=stages app_version=9.8.7 build_version=654`;

    await debugLog.storePerformanceAudit(
      marker,
      { schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION, sentinel: 'staged' },
      (stage) => { stages.push(stage); },
    );

    expect(stages).toEqual([
      'Serializing the report',
      'Saving the complete report',
      'Recording the report in the log',
      'Verifying the saved report',
    ]);
  });

  it('restores the latest audit from the sidecar when AsyncStorage persistence fails', async () => {
    const files = installPathAwareFiles();
    const setItem = AsyncStorage.setItem as jest.Mock;
    setItem.mockRejectedValueOnce(new Error('asyncstorage full'));
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=sidecar-only app_version=9.8.7 build_version=654`;

    await debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
      sentinel: 'sidecar-after-asyncstorage-failure',
    });

    await expect(AsyncStorage.getItem(LATEST_PERFORMANCE_AUDIT_STORAGE_KEY)).resolves.toBeNull();
    expect(files[AUDIT_SIDECAR_PATH]).toContain('sidecar-after-asyncstorage-failure');
    files[LOG_PATH] = 'log without reserved audit markers';

    const complete = await debugLog.readCompleteText();
    expect(complete).toContain('# Latest saved performance audit (may be from an earlier app session)');
    expect(complete).toContain('sidecar-after-asyncstorage-failure');
  });

  it('keeps an oversized report out of AsyncStorage and drops the stale snapshot', async () => {
    const files = installPathAwareFiles();
    await AsyncStorage.setItem(LATEST_PERFORMANCE_AUDIT_STORAGE_KEY, JSON.stringify({
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      summaryMarker: 'stale-marker',
      reportJson: '{"sentinel":"stale-small-audit"}',
    }));
    const setItem = AsyncStorage.setItem as jest.Mock;
    setItem.mockClear();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=oversized-snapshot app_version=9.8.7 build_version=654`;

    await debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
      sentinel: 'oversized-snapshot-body',
      blob: 'B'.repeat(MAX_AUDIT_SNAPSHOT_STORAGE_CHARS + 1),
    });

    // A multi-megabyte SQLite row is what makes later AsyncStorage reads throw.
    expect(setItem).not.toHaveBeenCalledWith(
      LATEST_PERFORMANCE_AUDIT_STORAGE_KEY,
      expect.anything(),
    );
    await expect(AsyncStorage.getItem(LATEST_PERFORMANCE_AUDIT_STORAGE_KEY)).resolves.toBeNull();
    expect(files[AUDIT_SIDECAR_PATH]).toContain('oversized-snapshot-body');
  });

  it('leaves escaping headroom so a quote-dense body cannot overflow the snapshot', async () => {
    const files = installPathAwareFiles();
    const setItem = AsyncStorage.setItem as jest.Mock;
    setItem.mockClear();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=escaping app_version=9.8.7 build_version=654`;
    // Quote-dense metrics between the body budget and the record limit: measured
    // raw this fits, but JSON.stringify escapes every quote and pushes the stored
    // record past the limit the constant exists to respect.
    const denseValue = '"quoted"'.repeat(9_000);

    await debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      sentinel: 'escaping-headroom',
      dense: denseValue,
    });

    const body = JSON.parse(files[AUDIT_SIDECAR_PATH]).reportJson as string;
    expect(body.length).toBeGreaterThan(MAX_AUDIT_SNAPSHOT_BODY_CHARS);
    expect(body.length).toBeLessThan(MAX_AUDIT_SNAPSHOT_STORAGE_CHARS);
    expect(setItem).not.toHaveBeenCalledWith(
      LATEST_PERFORMANCE_AUDIT_STORAGE_KEY,
      expect.anything(),
    );
    expect(files[AUDIT_SIDECAR_PATH]).toContain('escaping-headroom');
  });

  it('includes the complete canonical report even above the old paste export cutoff', async () => {
    const files = installPathAwareFiles();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=huge-export app_version=9.8.7 build_version=654`;
    const detail = 'D'.repeat(2_048);
    await debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
      // Kept verbatim by log compaction, so the compact body stays oversized.
      checks: Array.from({ length: 400 }, (_, index) => ({ id: `c${index}`, detail })),
    });
    // Force the sidecar path by dropping the reserved block from the log.
    files[LOG_PATH] = 'log without reserved audit markers';

    const complete = await debugLog.readCompleteText();

    expect(complete).toContain('# Latest saved performance audit (may be from an earlier app session)');
    expect(complete).toContain(marker);
    expect(complete).not.toContain('compact report omitted from this export');
    expect(complete).toContain(detail);
    const exported = JSON.parse(complete.split(`${marker}\n`)[1]);
    expect(exported.checks).toHaveLength(400);
    expect(exported.checks[399]).toEqual({ id: 'c399', detail });
  });

  it('does not report physical audit persistence when the filesystem write fails', async () => {
    (FileSystem.writeAsStringAsync as jest.Mock).mockRejectedValueOnce(new Error('disk full'));
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=write-failure app_version=9.8.7 build_version=654`;

    await expect(debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
    })).rejects.toThrow('disk full');
  });

  it('includes the durable complete audit after the bounded ring has evicted its marker', async () => {
    const files = installPathAwareFiles();
    const marker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=durable app_version=9.8.7 build_version=654`;
    await debugLog.storePerformanceAudit(marker, {
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
      app: { appVersion: '9.8.7', buildVersion: '654' },
      sentinel: 'complete-audit-survived',
    });
    debugLog.info('perf-audit', marker);
    const chunk = 'x'.repeat(8 * 1024);
    for (let index = 0; index < Math.ceil(MAX_LOG_BYTES / chunk.length) + 10; index += 1) {
      debugLog.info('noise', `${index}:${chunk}`);
    }
    expect(debugLog.getText()).not.toContain(marker);
    await debugLog.flushToFile();
    // Simulate a later bounded-file rollover that dropped the reserved audit block.
    files[LOG_PATH] = 'newest bounded on-disk log';

    const complete = await debugLog.readCompleteText();

    expect(complete).toContain('# Latest saved performance audit (may be from an earlier app session)');
    expect(complete).toContain(marker);
    expect(complete).toContain('complete-audit-survived');
    expect(complete).toContain('"appVersion":"9.8.7"');
    expect(complete).toContain('"buildVersion":"654"');
  });

  it('rejects a durable audit stored with an older schema', async () => {
    await AsyncStorage.setItem(LATEST_PERFORMANCE_AUDIT_STORAGE_KEY, JSON.stringify({
      schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION - 1,
      summaryMarker: 'old-schema-marker',
      reportJson: '{"sentinel":"old-schema-report"}',
    }));
    (FileSystem.readAsStringAsync as jest.Mock).mockImplementation(async (path: string) =>
      path === LOG_PATH ? 'current log only' : '');

    const complete = await debugLog.readCompleteText();

    expect(complete).toBe('current log only');
    expect(complete).not.toContain('old-schema-marker');
    expect(complete).not.toContain('old-schema-report');
  });

  it('exports the retained schema-v6 snapshot when no schema-v7 report exists', async () => {
    const legacyKey = LEGACY_PERFORMANCE_AUDIT_STORAGE_KEYS.find((key) => key.endsWith('-v6'))!;
    await AsyncStorage.setItem(legacyKey, JSON.stringify({
      schemaVersion: 6,
      summaryMarker: 'PERFORMANCE_AUDIT_SUMMARY schema=6 session=retained-v6',
      reportJson: JSON.stringify({
        schemaVersion: 6,
        sessionId: 'retained-v6',
        checks: [],
        summary: { overall: 'healthy' },
      }),
    }));
    (FileSystem.readAsStringAsync as jest.Mock).mockResolvedValue('current log only');

    const complete = await debugLog.readCompleteText();

    expect(complete).toContain('session=retained-v6');
    expect(complete).toContain('"schemaVersion":6');
  });

  it('removes the legacy v5 snapshot while reading the latest audit', async () => {
    const legacyKey = LEGACY_PERFORMANCE_AUDIT_STORAGE_KEYS.find((key) => key.endsWith('-v5'))!;
    await AsyncStorage.setItem(legacyKey, 'legacy audit');
    (FileSystem.readAsStringAsync as jest.Mock).mockResolvedValue('current log only');

    await debugLog.readCompleteText();

    await expect(AsyncStorage.getItem(legacyKey)).resolves.toBeNull();
  });

  it('clear deletes the persistent log file', async () => {
    completePerformanceAudit(makePerformanceAuditReport());
    debugLog.info('test', 'before clear');
    await debugLog.flushToFile();
    await debugLog.clear();
    expect(getPerformanceAuditState().report).toBeNull();

    expect(FileSystem.deleteAsync).toHaveBeenCalledWith(
      LOG_PATH,
      { idempotent: true },
    );
    expect(FileSystem.deleteAsync).toHaveBeenCalledWith(
      AUDIT_SIDECAR_PATH,
      { idempotent: true },
    );
  });

  it('fails closed when deletion or absence verification is incomplete, then repairs on retry', async () => {
    installPathAwareFiles({ [LOG_PATH]: 'private diagnostics' });
    (FileSystem.deleteAsync as jest.Mock).mockRejectedValueOnce(new Error('file locked'));

    await expect(debugLog.clear()).rejects.toThrow('clear is incomplete');
    await expect(debugLog.readCompleteText()).rejects.toThrow('export is blocked');

    await expect(debugLog.clear()).resolves.toBeUndefined();
    await expect(debugLog.readCompleteText()).resolves.not.toContain('private diagnostics');
  });

  it('cancels an export whose stale read finishes after Clear starts', async () => {
    installPathAwareFiles({ [LOG_PATH]: 'private diagnostics' });
    const readGate: { release?: (value: string) => void } = {};
    (FileSystem.readAsStringAsync as jest.Mock).mockImplementationOnce(() => new Promise<string>((resolve) => {
      readGate.release = resolve;
    }));

    const exporting = debugLog.readCompleteText();
    await Promise.resolve();
    await Promise.resolve();
    const clearing = debugLog.clear();
    readGate.release?.('private diagnostics');

    await expect(clearing).resolves.toBeUndefined();
    await expect(exporting).rejects.toThrow('Clear started');
  });

  it('restores tail from log file on startup', async () => {
    const line = formatEntry({
      ts: '2026-01-01T00:00:00.000Z',
      level: 'warn',
      tag: 'store',
      message: 'from disk',
    });
    (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({ exists: true });
    (FileSystem.readAsStringAsync as jest.Mock).mockResolvedValue(`${line}\n`);

    await debugLog.restoreFromStorage();
    expect(debugLog.getText()).toContain('from disk');
  });

  it('exposes Android scoped storage path hint', () => {
    expect(debugLog.getAndroidLogPathHint()).toBe(ANDROID_LOG_PATH_HINT);
    expect(ANDROID_LOG_PATH_HINT).toContain('com.eyex.australianrates');
  });
});

describe('debugLog integration', () => {
  beforeEach(async () => {
    jest.clearAllMocks();
    (FileSystem.deleteAsync as jest.Mock).mockReset().mockResolvedValue(undefined);
    (FileSystem.getInfoAsync as jest.Mock).mockReset().mockResolvedValue({ exists: false });
    (FileSystem.readAsStringAsync as jest.Mock).mockReset().mockResolvedValue('');
    (FileSystem.writeAsStringAsync as jest.Mock).mockReset().mockResolvedValue(undefined);
    setObservabilityDepsForTests({
      crashlytics: () => crashlyticsApi,
    });
    await setDiagnosticsEnabled(true);
    await debugLog.clear();
    await AsyncStorage.clear();
  });

  afterEach(() => {
    setObservabilityDepsForTests(null);
  });

  it('redacts a legacy storage tail before displaying it in memory', async () => {
    await AsyncStorage.setItem('ar-debug-log-tail', JSON.stringify([{
      ts: '2026-01-01T00:00:00.000Z', level: 'info', tag: 'auth', message: 'token=private-value',
    }]));
    await debugLog.restoreFromStorage();
    expect(debugLog.getText()).toContain('token=[REDACTED]');
    expect(debugLog.getEntries()[0].message).not.toContain('private-value');
  });

  it('stores redacted lines and restores tail snapshot', async () => {
    debugLog.info('test', 'hello EXPO_TOKEN=secret');
    expect(debugLog.getText()).toContain('[REDACTED]');
    expect(debugLog.getText()).not.toContain('secret');

    await debugLog.clear();
    expect(debugLog.getText()).toBe('');

    debugLog.info('test', 'persist me');
    await debugLog.flushToFile();

    await debugLog.restoreFromStorage();
    expect(debugLog.getText()).toContain('persist me');
    expect(debugLog.getEntries().filter((entry) => entry.message === 'persist me')).toHaveLength(1);
  });

  it('forwards only a fixed error category to Crashlytics', () => {
    debugLog.warn('store', 'prefs rehydrate failed');
    debugLog.error('payload', 'download failed');

    expect(crashlyticsApi.log).toHaveBeenCalledTimes(1);
    expect(crashlyticsApi.log).toHaveBeenCalledWith('[ERROR] category=payload');
    expect(crashlyticsApi.log).not.toHaveBeenCalledWith(expect.stringContaining('download failed'));
    expect(crashlyticsApi.log).not.toHaveBeenCalledWith(expect.stringContaining('prefs rehydrate failed'));
    expect(crashlyticsApi.recordError).toHaveBeenCalledTimes(1);
  });

  it('keeps arbitrary warning text out of Crashlytics', () => {
    debugLog.warn('test', 'hello EXPO_TOKEN=secret');

    expect(crashlyticsApi.log).not.toHaveBeenCalled();
    expect(crashlyticsApi.recordError).not.toHaveBeenCalled();
  });

  it('keeps performance audit reports local even when diagnostics are enabled', () => {
    debugLog.info('perf-audit', '{"kind":"report","device":"test"}');

    expect(debugLog.getText()).toContain('"kind":"report"');
    expect(crashlyticsApi.log).not.toHaveBeenCalled();
    expect(crashlyticsApi.recordError).not.toHaveBeenCalled();
  });

  it('mirrors only the performance audit start identity to release logcat', () => {
    const devDescriptor = Object.getOwnPropertyDescriptor(globalThis, '__DEV__');
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    Object.defineProperty(globalThis, '__DEV__', { configurable: true, value: false });
    resetConsoleMirrorForTests();
    try {
      debugLog.info('perf-audit', '{"kind":"start","sessionId":"pa-current"}');
      debugLog.info('perf-audit', '{"kind":"check","sessionId":"pa-current"}');

      expect(warn).toHaveBeenCalledTimes(1);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining('[AR info] perf-audit: {"kind":"start","sessionId":"pa-current"}'),
      );
    } finally {
      warn.mockRestore();
      resetConsoleMirrorForTests();
      if (devDescriptor) Object.defineProperty(globalThis, '__DEV__', devDescriptor);
      else delete (globalThis as typeof globalThis & { __DEV__?: boolean }).__DEV__;
    }
  });

  it('collapses multi-line audit failures into one parseable logfile row', async () => {
    await debugLog.clear();
    const stack = [
      'Error: Mounted action completion was not observed for browse.category.first',
      '    at runDeepAuditStep (PerformanceAuditRunner.tsx:552:13)',
      '    at async runAudit (PerformanceAuditRunner.tsx:1950:15)',
    ].join('\n');

    debugLog.error('perf-audit', `PERFORMANCE_AUDIT_FAILURE session=pa-test error=${stack}`);

    const lines = debugLog.getText().split('\n').filter(Boolean);
    expect(lines).toHaveLength(1);
    expect(lines[0]).toContain('[ERROR] perf-audit: PERFORMANCE_AUDIT_FAILURE');
    expect(lines[0]).toContain('Mounted action completion was not observed');
    expect(lines[0]).toContain('runDeepAuditStep');
    expect(lines[0]).toContain(String.raw`\n`);
  });

  it('installGlobalErrorHandlers forwards fatal errors to debugLog', async () => {
    await debugLog.clear();
    resetGlobalErrorHandlersForTests();
    const flushSpy = jest.spyOn(debugLog, 'flushToFile').mockResolvedValue(undefined);
    const g = global as typeof global & {
      ErrorUtils?: {
        getGlobalHandler?: () => (error: unknown, isFatal?: boolean) => void;
        setGlobalHandler?: (handler: (error: unknown, isFatal?: boolean) => void) => void;
      };
    };
    const previous = jest.fn();
    g.ErrorUtils = {
      getGlobalHandler: () => previous,
      setGlobalHandler: (handler) => {
        handler(new Error('ribbon blew up'), true);
      },
    };

    installGlobalErrorHandlers();

    expect(debugLog.getText()).toContain('[ERROR] global: fatal trace=Error: ribbon blew up');
    expect(previous).toHaveBeenCalled();
    expect(flushSpy).not.toHaveBeenCalled();
    flushSpy.mockRestore();
  });
});

describe('debug log display tail', () => {
  it('bounds only the rendered text while preserving recent complete lines', () => {
    const text = ['old line', 'middle line', 'new line'].join('\n');
    const display = formatLogDisplayTail(text, 18);

    expect(display).toContain('compact export and Share full evidence are available');
    expect(display).not.toContain('old line');
    expect(display).toContain('new line');
  });

  it('returns small logs unchanged', () => {
    expect(formatLogDisplayTail('small log', 32)).toBe('small log');
  });

  it('reads the rendered tail without materializing the complete ring text', () => {
    const ring = new RingBuffer();
    ring.append({ ts: '2026-01-01T00:00:00.000Z', level: 'info', tag: 'old', message: 'x'.repeat(100) });
    ring.append({ ts: '2026-01-01T00:00:01.000Z', level: 'info', tag: 'new', message: 'latest' });
    const getText = jest.spyOn(ring, 'getText');

    const display = ring.getDisplayText(80);

    expect(getText).not.toHaveBeenCalled();
    expect(display).toContain('compact export and Share full evidence are available');
    expect(display).toContain('latest');
    expect(display).not.toContain('x'.repeat(20));
    getText.mockRestore();
    const fullText = ring.getText();
    const renderedTail = display.slice(display.indexOf('\n') + 1);
    expect(new TextEncoder().encode(renderedTail).length).toBeLessThanOrEqual(80);
    expect(fullText).toContain('x'.repeat(100));

    const unicodeRing = new RingBuffer();
    unicodeRing.append({
      ts: '2026-01-01T00:00:00.000Z',
      level: 'info',
      tag: 'unicode',
      message: '🙂'.repeat(100),
    });
    const unicodeDisplay = unicodeRing.getDisplayText(81);
    const unicodeTail = unicodeDisplay.slice(unicodeDisplay.indexOf('\n') + 1);
    expect(unicodeTail).not.toContain('�');
    expect(new TextEncoder().encode(unicodeTail).length).toBeLessThanOrEqual(81);
  });
});

describe('cold-start log session', () => {
  it('clears stale entries synchronously and preserves new bootstrap entries', async () => {
    jest.clearAllMocks();
    (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({ exists: true });
    (FileSystem.readAsStringAsync as jest.Mock).mockResolvedValue('stale disk log');
    debugLog.info('old', 'previous process');

    const reset = debugLog.beginColdStartSession();
    expect(debugLog.getText()).toBe('');
    debugLog.info('app', 'bootstrap starting version=1.2.3 build=456');

    await reset;
    await debugLog.flushToFile();

    expect(debugLog.getText()).toContain('version=1.2.3 build=456');
    expect(debugLog.getText()).not.toContain('previous process');
    expect(FileSystem.moveAsync).toHaveBeenCalledWith({
      from: 'file:///docs/logs/ar-local.log',
      to: 'file:///docs/logs/ar-local-previous.log',
    });
    expect(FileSystem.deleteAsync).not.toHaveBeenCalledWith(
      'file:///docs/logs/ar-local.log', expect.anything(),
    );
    // The audit sidecar deliberately survives a cold start. A run that crashes
    // the app is exactly when its report matters, and deleting it on the next
    // launch destroyed the only copy before anyone could read it.
    expect(FileSystem.deleteAsync).not.toHaveBeenCalledWith(
      'file:///docs/logs/ar-performance-audit-latest.json',
      expect.anything(),
    );
    const writes = (FileSystem.writeAsStringAsync as jest.Mock).mock.calls;
    expect(writes.at(-1)?.[1]).toContain('version=1.2.3 build=456');
  });

  it('clear still removes the audit sidecar as an explicit user action', async () => {
    jest.clearAllMocks();
    (FileSystem.getInfoAsync as jest.Mock).mockResolvedValue({ exists: false });

    await debugLog.clear();

    expect(FileSystem.deleteAsync).toHaveBeenCalledWith(
      'file:///docs/logs/ar-performance-audit-latest.json',
      { idempotent: true },
    );
  });
});
