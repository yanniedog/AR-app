import { blockingHeadChecks } from './pr-auto-merge-policy.mjs';

// These two audited workflow versions download app-preview.apk from a release
// and verify a separately built PR-head APK, respectively. A different workflow
// (including one running financial checks on a candidate) needs its own proof.
const EXPLORER = '.github/workflows/app-explorer.yml';
const MOBILE = '.github/workflows/app-ci.yml';
const RELEASE_WORKFLOW = 'bf094cf87371ef34e6b05ff4ebf804da3a17b11d';
const CANDIDATE_WORKFLOW = 'b09927628437ba1eab7310c153deff477d46a128';
const NATIVE = 'nativeRelease x86_64 (artifact only)';

const presentationModules = new Set([
  'mobile/src/theme/colors.ts', 'mobile/src/theme/m3Palette.ts',
  'mobile/src/components/AppTabBar.tsx', 'mobile/src/lib/primaryNavigation.ts',
]);
const presentationTests = new Set([
  'mobile/__tests__/theme.test.ts', 'mobile/__tests__/appTabBar.test.tsx',
  'mobile/__tests__/primaryNavigation.test.ts',
]);

// Mixed-purpose files qualify only for changes to colour tokens or descriptive
// screenshot metadata. Compare each replacement in place, reject partial diffs.
function onlyReplacements(file, normalize) {
  if (!file.patch || !file.additions || file.additions !== file.deletions) return false;
  let removed = [], inserted = [], count = 0;
  const flush = () => {
    if (removed.length !== inserted.length || removed.some((line, i) =>
      normalize(line) === null || normalize(line) !== normalize(inserted[i]))) return false;
    count += removed.length;
    removed = [];
    inserted = [];
    return true;
  };
  for (const line of file.patch.split('\n')) {
    if (line.startsWith('-')) removed.push(line.slice(1));
    else if (line.startsWith('+')) inserted.push(line.slice(1));
    else if (!flush()) return false;
  }
  return flush() && count === file.deletions;
}

function colorTokens(line) {
  // Preserve the condition, labels, expressions and all surrounding JSX.
  const tokens = /\b(color=\{[\w.]+ === '[A-Z_]+' \? |expect\([\w.]+\.props\.color\)\.toBe\([\w.]+ \? )'[A-Za-z]\w*' : '[A-Za-z]\w*'(?=[})])/;
  return tokens.test(line) ? line.replace(tokens, '$1<COLORS>') : null;
}

export function presentationOnly(files) {
  return files.some(f => presentationModules.has(f.filename) || f.filename === 'mobile/src/components/ProductCard.tsx') &&
    files.every(file => {
      if (file.status !== 'modified' || file.previous_filename) return false;
      if (presentationModules.has(file.filename) || presentationTests.has(file.filename)) return true;
      if (file.filename === 'mobile/src/components/ProductCard.tsx') {
        return onlyReplacements(file, colorTokens);
      }
      if (file.filename === 'mobile/tools/app-explorer/shots.json') {
        const why = /^(\s*"why"\s*:\s*)"(?:[^"\\]|\\.)*"(\s*,?\s*)$/;
        return onlyReplacements(file, line => why.test(line) ? line.replace(why, '$1<WHY>$2') : null);
      }
      if (/^mobile\/__tests__\/[^/]+\.test\.tsx$/.test(file.filename)) {
        if (onlyReplacements(file, colorTokens)) return true;
        const added = file.patch?.split('\n').filter(line => line.startsWith('+'));
        return file.deletions === 0 && file.additions === 1 && added?.length === 1 &&
          /^\+\s*useNavigationContainerRef: \(\) => \(\{ current: null \}\),$/.test(added[0]);
      }
      return false;
    });
}

function oneCheck(checks, sha, name, conclusion) {
  const matches = checks.filter(check => check.name === name && check.app?.slug === 'github-actions' && check.head_sha === sha);
  const check = matches.length === 1 && matches[0];
  return check?.status === 'completed' && check.conclusion === conclusion && Number.isSafeInteger(check.id) &&
    Number.isSafeInteger(check.check_suite?.id) ? check : null;
}

// Return only the individual released-APK finding eligible for separate
// reporting. Pending/absent/failed candidate evidence and other failures keep
// their original status. Nothing writes or overwrites a GitHub check.
export function releasedFinding(files, checks, { sha, number, repo }, read) {
  if (!presentationOnly(files)) return null;
  const rate = oneCheck(checks, sha, 'rate-evidence', 'failure');
  const native = oneCheck(checks, sha, NATIVE, 'success');
  if (!rate || !native || rate.check_suite.id === native.check_suite.id ||
      oneCheck(checks, sha, 'mobile-ci', 'success')?.check_suite.id !== native.check_suite.id ||
      ['explore', 'publish'].some(name => oneCheck(checks, sha, name, 'success')?.check_suite.id !== rate.check_suite.id)) return null;

  function verifiedJob(check, path, step, conclusion) {
    const job = read('actions/jobs/' + check.id);
    if (job?.id !== check.id || job.name !== check.name || job.head_sha !== sha || job.conclusion !== check.conclusion ||
        !Number.isSafeInteger(job.run_id) || !job.steps?.some(s => s.name === step && s.conclusion === conclusion)) return null;
    const run = read('actions/runs/' + job.run_id);
    return run?.id === job.run_id && run.check_suite_id === check.check_suite.id && run.path === path &&
      run.event === 'pull_request' && run.head_sha === sha && run.head_repository?.full_name === repo &&
      run.pull_requests?.some(pr => pr.number === number && pr.head?.sha === sha) ? run : null;
  }
  const released = verifiedJob(rate, EXPLORER, 'Check rate findings and evidence coverage', 'failure');
  const candidate = verifiedJob(native, MOBILE, 'Verify core navigation and the ANZ selected rate on the candidate APK', 'success');
  if (!released || !candidate || read('contents/' + EXPLORER + '?ref=' + sha)?.sha !== RELEASE_WORKFLOW ||
      read('contents/' + MOBILE + '?ref=' + sha)?.sha !== CANDIDATE_WORKFLOW) return null;

  const commit = read('git/ref/heads/explorer/run-' + released.id)?.object;
  if (commit?.type !== 'commit' || !/^[a-f0-9]{40}$/.test(commit.sha)) return null;
  const json = path => {
    const file = read('contents/' + path + '?ref=' + commit.sha);
    if (file?.encoding !== 'base64' || !file.content) return null;
    try { return JSON.parse(Buffer.from(file.content, 'base64')); } catch { return null; }
  };
  const receipt = json('run.json');
  if (receipt?.runId !== released.id || receipt.event !== 'pull_request' || receipt.mode !== 'session' ||
      !/^app-v\d+\.\d+\.\d+$/.test(receipt.tag)) return null;
  const evidence = json('rate-evidence.json');
  if (evidence?.outcome !== 'findings' || evidence.captureBinding !== 'core_sha256' ||
      !/^[a-f0-9]{64}$/.test(evidence.source?.sha256)) return null;
  return { checkId: rate.id, tag: receipt.tag, releaseRun: released.id, candidateRun: candidate.id };
}

export function candidateHeadChecks(files, checks, expected, identity, read) {
  const release = releasedFinding(files, checks, identity, read);
  const blockers = blockingHeadChecks(
    release ? checks.filter(check => check.id !== release.checkId) : checks,
    identity.sha,
    release ? expected.filter(name => name !== 'rate-evidence') : expected,
  );
  return { release, blockers };
}
