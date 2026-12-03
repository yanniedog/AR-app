import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { isDeepStrictEqual } from 'node:util';

export const historyFiles = {
  snapshot: 'mobile/src/data/historicalBankRateReady.snapshot.json',
  compiler: 'mobile/contracts/history-ready/compiler.cjs',
  manifest: 'mobile/contracts/history-ready/compiler-manifest.json',
  types: 'mobile/src/types.ts',
};
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const blobId = bytes => createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');

function readHistory(files, ref, read) {
  const bodies = {};
  for (const [name, path] of Object.entries(historyFiles)) {
    const file = read('contents/' + path + '?ref=' + ref);
    if (file?.type !== 'file' || file.encoding !== 'base64' || !Number.isSafeInteger(file.size) ||
        file.size < 1 || file.size > 1024 * 1024 || typeof file.content !== 'string') return null;
    const bytes = Buffer.from(file.content, 'base64');
    if (bytes.length !== file.size || file.sha !== blobId(bytes) || (files && files.get(path)?.sha !== file.sha)) return null;
    bodies[name] = bytes;
  }
  const manifest = JSON.parse(bodies.manifest);
  const typeHash = hash(bodies.types);
  const compilerHash = hash(bodies.compiler);
  if (manifest.source_files?.['src/types.ts'] !== typeHash || manifest.sha256 !== compilerHash ||
      manifest.compiler_sha256 !== compilerHash) return null;
  const sourceLines = bodies.compiler.toString('utf8').split('\n').filter(line => line.startsWith('// Sources: '));
  if (sourceLines.length !== 1 ||
      !isDeepStrictEqual(JSON.parse(sourceLines[0].slice('// Sources: '.length)), manifest.source_files)) return null;
  const {gzip_base64, bytes, sha256, ...identity} = JSON.parse(bodies.snapshot);
  if (typeof gzip_base64 !== 'string' || !Number.isSafeInteger(bytes) || bytes < 1 || bytes > 16 * 1024 ** 2) return null;
  const content = gunzipSync(Buffer.from(gzip_base64, 'base64'), {maxOutputLength: bytes});
  if (content.length !== bytes || hash(content) !== sha256 || JSON.parse(content).compiler_sha256 !== compilerHash) return null;
  return {manifest, identity, content, types: bodies.types.toString('utf8'), compiler: bodies.compiler, typeHash, compilerHash};
}

function replaceOnce(bytes, oldHash, newHash) {
  const code = bytes.toString('utf8');
  if (code.indexOf(oldHash) < 0 || code.indexOf(oldHash) !== code.lastIndexOf(oldHash)) return null;
  return Buffer.from(code.replace(oldHash, newHash));
}

// The GitHub PR file listing omits large generated snapshot patches. Verify complete
// base and candidate blobs, including every decoded history byte, before admitting
// the fingerprint update produced by a type-only balance evidence field.
export function unchangedHistory(files, identity, read) {
  if (!identity?.baseSha || !identity?.sha || !read) return false;
  const changed = new Map(files.map(file => [file.filename, file]));
  if (!Object.values(historyFiles).every(path => changed.get(path)?.status === 'modified')) return false;
  const typeFile = changed.get(historyFiles.types);
  const typeAddition = "+  balance_scope_evidence?: import('./data/balanceScopeEvidence').BalanceScopeEvidence;";
  if (typeFile.additions !== 1 || typeFile.deletions !== 0 ||
      !typeFile.patch?.split('\n').includes(typeAddition) || !typeFile.patch.includes('export interface RateRow')) return false;
  // Preserve an actual transport/authorization error for the PR build plan.
  // Only malformed, missing or semantically different data is unsupported.
  const contents = new Map();
  for (const ref of [identity.baseSha, identity.sha]) {
    for (const path of Object.values(historyFiles)) {
      const key = 'contents/' + path + '?ref=' + ref;
      contents.set(key, read(key));
    }
  }
  try {
    const base = readHistory(null, identity.baseSha, key => contents.get(key));
    const head = readHistory(changed, identity.sha, key => contents.get(key));
    if (!base || !head || base.compilerHash === head.compilerHash || base.typeHash === head.typeHash) return false;
    const field = typeAddition.slice(1);
    const row = /^export interface RateRow\s*\{[^]*?^\}/m.exec(head.types);
    if (!row || !row[0].split('\n').includes(field) || head.types.split('\n').filter(line => line === field).length !== 1 ||
        head.types.replace(field + '\n', '') !== base.types) return false;
    const manifest = structuredClone(base.manifest);
    manifest.source_files['src/types.ts'] = head.typeHash;
    manifest.compiler_sha256 = manifest.sha256 = head.compilerHash;
    return isDeepStrictEqual(manifest, head.manifest) && isDeepStrictEqual(base.identity, head.identity) &&
      replaceOnce(base.compiler, base.typeHash, head.typeHash)?.equals(head.compiler) === true &&
      replaceOnce(base.content, base.compilerHash, head.compilerHash)?.equals(head.content) === true;
  } catch {
    return false;
  }
}
