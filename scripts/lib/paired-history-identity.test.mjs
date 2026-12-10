import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {historyFiles, unchangedHistory} from './paired-history-identity.mjs';
import {planFinancialScope} from './paired-financial-plan.mjs';
import {matchesReviewedChanges} from './paired-tcu-scope.mjs';
import {pairedScope} from './paired-financial-scope.mjs';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const text = value => Buffer.from(JSON.stringify(value));
const addedType = "  balance_scope_evidence?: import('./data/balanceScopeEvidence').BalanceScopeEvidence;";

function fixture(alter = {}) {
  const baseSha = 'a'.repeat(40), sha = 'b'.repeat(40);
  const seen = new Map(), changed = [];
  for (const ref of [baseSha, sha]) {
    const candidate = ref === sha;
    const types = Buffer.from('export interface RateRow {\n' + (candidate && !alter.wrongInterface ? addedType + '\n' : '') +
      '}\nexport interface Other {\n' + (candidate && alter.wrongInterface ? addedType + '\n' : '') + '}');
    const source_files = {'src/types.ts':digest(types)};
    const compiler = Buffer.from((alter.missingAnnotation ? 'const metadata = ' : '// Sources: ') + JSON.stringify(source_files) + '\n' +
      (candidate && alter.executable ? 'return 0;' : 'return 1;'));
    const compiler_sha256 = digest(compiler);
    const manifest = text({source_files, compiler_sha256, sha256:compiler_sha256, semantic_revision:'1'});
    const decoded = text({compiler_sha256, sections:{Savings:{fraction:candidate && alter.rate ? '0.51' : '0.05'}}});
    const snapshot = text({tag:candidate && alter.tag ? 'other' : 'edition', sha256:digest(decoded),
      bytes:decoded.length, gzip_base64:gzipSync(decoded).toString('base64')});
    for (const [name, bytes] of Object.entries({types, compiler, manifest, snapshot})) {
      const path = historyFiles[name];
      const blob = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
      seen.set('contents/' + path + '?ref=' + ref, {type:'file', encoding:'base64', size:bytes.length, sha:blob,
        content:bytes.toString('base64')});
      if (candidate) changed.push({filename:path, status:'modified', sha:blob, additions:1,
        deletions:name === 'types' ? 0 : 1, ...(name === 'snapshot' ? {} : {patch:name === 'types' ?
          '@@ -1 +1,2 @@ export interface RateRow {\n+' + addedType : '@@ -1 +1 @@\n-before\n+after'})});
    }
  }
  changed.push({filename:'mobile/src/data/balanceScopeEvidence.ts', status:'added', sha:'e'.repeat(40),
    additions:1, deletions:0, patch:'@@ -0,0 +1 @@\n+export function hasBalanceScope() {}'});
  return {changed, identity:{baseSha,sha}, read:path=>seen.get(path)};
}

test('a missing generated patch requires full authenticated contents and identical history', () => {
  const {changed,identity,read} = fixture();
  assert.equal(unchangedHistory(changed,identity,read), true);
  assert.equal(pairedScope(changed,identity,()=>null), null);
  changed[0].sha = '0'.repeat(40);
  assert.equal(unchangedHistory(changed,identity,read), false);
});

for (const key of ['rate','tag','executable','missingAnnotation','wrongInterface']) test('changing historical ' + key + ' stays on strict gates', () => {
  const {changed,identity,read} = fixture({[key]:true});
  assert.equal(unchangedHistory(changed,identity,read),false);
});

test('a separate Compare change outside balance facts is not a TCU proof', () => {
  const {changed,identity,read} = fixture();
  changed.push({filename:'mobile/app/compare.tsx',status:'modified',sha:'c'.repeat(40),additions:2,deletions:0,
    patch:'@@ -3 +4 @@\n+const facts = balanceScopeFacts(row);\n@@ -200 +201 @@\n+discardComparison();'});
  assert.equal(pairedScope(changed,identity,read), null);
});

test('an unrelated replacement cannot inherit the scope of the deleted statement', () => {
  const {changed,identity,read} = fixture();
  changed.push({filename:'mobile/app/compare.tsx',status:'modified',sha:'c'.repeat(40),additions:1,deletions:1,
    patch:'@@ -3 +4 @@\n-const facts = balanceScopeFacts(row);\n+discardComparison();'});
  assert.equal(pairedScope(changed,identity,read),null);
});

test('a new effect nested around an admitted balance helper remains outside scope', () => {
  const {changed,identity,read} = fixture();
  changed.push({filename:'mobile/app/compare.tsx',status:'modified',sha:'c'.repeat(40),additions:1,deletions:1,
    patch:'@@ -3 +4 @@\n-const facts = balanceScopeFacts(row);\n+discardComparison(balanceScopeFacts(row));'});
  assert.equal(pairedScope(changed,identity,read),null);
});

test('only a completely inspected unsupported diff can skip a candidate build', () => {
  const repo = 'owner/repo';
  const pr = {state:'open', base:{ref:'main',sha:'a'.repeat(40)}, head:{repo:{full_name:repo},sha:'b'.repeat(40)}, changed_files:1};
  const read = path => path.includes('/files') ? [[{filename:'docs/note.md',status:'modified',sha:'c'.repeat(40)}]] : pr;
  assert.equal(planFinancialScope(repo, '8', true, read).supported,false);
  assert.throws(() => planFinancialScope(repo, '8', true, path => {
    if (path.includes('/files')) throw new Error('HTTP 403');
    return pr;
  }), /HTTP 403/);
  const {changed,identity} = fixture();
  assert.throws(() => unchangedHistory(changed,identity,()=>{ throw new Error('HTTP 403'); }), /HTTP 403/);
});

test('a superseded comparison stops before reading files and cannot qualify either candidate mode', () => {
  for (const merged of [true, false]) {
    for (const candidate of [true, false]) {
      const read = path => {
        assert.equal(path, 'pulls/726');
        return { state: 'closed', merged };
      };
      assert.throws(() => planFinancialScope('owner/repo', '726', candidate, read),
        merged ? /PR #726 is merged/ : /PR #726 is closed/);
    }
  }
});

test('the file census is bound to the original open PR revision', () => {
  const pr = {state:'open', changed_files:1, base:{ref:'main',sha:'a'.repeat(40)}, head:{repo:{full_name:'owner/repo'},sha:'b'.repeat(40)}};
  for (const fresh of [{ ...pr, state: 'closed' }, { ...pr, head: { ...pr.head, sha: 'c'.repeat(40) } }]) {
    const responses = [pr, [[{ filename: 'docs/note.md' }]], fresh];
    assert.throws(() => planFinancialScope('owner/repo', '726', true, () => responses.shift()),
      /changed while reading its files/);
  }
});

test('a force-push after scope reads rejects the superseded plan', () => {
  const pr = {state:'open', changed_files:1, base:{ref:'main',sha:'a'.repeat(40)}, head:{repo:{full_name:'owner/repo'},sha:'b'.repeat(40)}};
  const file = {filename:'docs/note.md', status:'modified', additions:1, deletions:0, patch:'@@ -1 +1 @@\n-a\n+b'};
  // Unsupported candidate path returns after scope and must still re-check the live PR.
  const responses = [pr, [[file]], pr, { ...pr, head: { ...pr.head, sha: 'c'.repeat(40) } }];
  assert.throws(() => planFinancialScope('owner/repo', '726', true, () => responses.shift()),
    /changed while planning its financial scope/);
});

test('missing or truncated evidence for a classifiable path fails the plan', () => {
  const pr = {state:'open', changed_files:1, base:{ref:'main',sha:'a'.repeat(40)}, head:{repo:{full_name:'owner/repo'},sha:'b'.repeat(40)}};
  for (const patch of [undefined, '@@ -1 +1 @@\n-old']) {
    const file = {filename:'mobile/app/compare.tsx',status:'modified',additions:1,deletions:1,patch};
    assert.throws(() => planFinancialScope('owner/repo','9',true,path => path.includes('/files') ? [[file]] : pr), /Incomplete PR patch/);
  }
});

test('only the qualified code and screenshots survive base line offsets', () => {
  const before = "return model.status === 'outside-lvr' || model.status === 'outside-balance';";
  const after = 'return targetConstraintBlocksCalculation(model);';
  const patch = '@@ -3 +3 @@ function eligibility(model) {\n-' + before + '\n+' + after;
  const files = [
    {filename:'constraints',status:'modified',patch},
    {filename:'scope',status:'added',patch:'@@ -0,0 +1 @@\n+export const hasBalanceScope = () => true;'},
    {filename:'shots',status:'modified',patch:'@@ -1 +1 @@\n-old\n+Capture selected product and calculator'},
  ];
  const approved = Object.fromEntries(files.map(f => [f.filename,
    digest(f.status + '\n' + f.patch.replace(/^@@ [^@]+ @@/, '@@'))]));
  const check = variant => matchesReviewedChanges(variant,approved);
  assert.ok(check(files.map(f => ({...f,patch:f.patch.replace('-3 +3','-8 +8')}))));
  for (const replacement of ["return model.status === 'outside-balance';", after + ' model.lvr = null;',
    "return 'balanceScopeFacts';"]) assert.equal(check([{...files[0],patch:patch.replace(after,replacement)},...files.slice(1)]),false);
  assert.equal(check(files.slice(0,-1)),false);
  assert.equal(check([files[0],{...files[1],patch:files[1].patch.replace('true','false')},files[2]]),false);
});
