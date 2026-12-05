import { createHash } from 'node:crypto';
import { pairedMeasurement } from './paired-financial-evidence.mjs';
import { pairedScope } from './paired-financial-scope.mjs';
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

const tabBar = 'mobile/src/components/AppTabBar.tsx';
const tabNavigation = 'mobile/src/lib/primaryNavigation.ts';
const productCard = 'mobile/src/components/ProductCard.tsx';

function changedLines(file, allowed) {
  const lines = file.patch?.split('\n');
  if (!lines || !(file.additions + file.deletions)) return false;
  const added = lines.filter(line => line.startsWith('+'));
  const removed = lines.filter(line => line.startsWith('-'));
  return added.length === file.additions && removed.length === file.deletions &&
    [...added, ...removed].every(line => allowed(line.slice(1).trim()));
}

function commentLine(line) {
  return line.startsWith('//') || (/^(?:\/\*\*|\*)/.test(line) &&
    !line.replace(/\*\/$/, '').includes('*/'));
}

const colorWords = new Set((
  'const export function return if for of first second string boolean similarInk parseHexColor ' +
  'a b every channel index Math abs DARK LIGHT ensureTextContrast type Palette import from ' +
  'appSurfaces scheme primary primaryContainer labelSurfaces repaymentInk preferred alternate accent shade ' +
  'ink dark semantic'
).split(' '));

function paletteLine(line) {
  if (commentLine(line)) return true;
  const code = line.replace(/'#[a-fA-F0-9]{6}'|'\.\/colors'/g, '');
  return !/[^a-zA-Z0-9_(){}[\].,:;?!&|<>=+\-\s]/.test(code) &&
    [...code.matchAll(/[a-zA-Z_]\w*|\d+/g)].every(([word]) =>
      colorWords.has(word) || /^repayment[A-Z][A-Za-z]*$/.test(word) || /^\d+$/.test(word));
}

function tabBarLine(line) {
  return /^(?:import \{ (?:useNavigationContainerRef, )?usePathname \} from 'expo-router';|const navigation = useNavigationContainerRef\(\);|navigateToPrimaryTab\(route, pathname(?:, navigation\.current)?\);|\}, \[pathname(?:, navigation)?\]\);)$/.test(line) ||
    /^<View (?:pointerEvents="none" )?style=\{\{ alignItems: 'center', width: '100%', gap: 2 \}\}>$/.test(line);
}

// This helper may inspect the mounted navigator, focus the requested tab, or
// return through its existing href. A new destination, effect, data dependency,
// or different kind of dispatch requires the full gates.
const navigationWords = new Set((
  'export function navigateToPrimaryTab route PrimaryTabRouteName currentPathname string void ' +
  'navigation Pick NavigationContainerRef ParamListBase null let state NavigationState PartialState undefined ' +
  'getRootState dispatch while const active number index tabs routes slice reverse find entry name stale ' +
  'false true type some if else return router dismissTo href CommonActions navigate merge target key'
).split(' '));

function navigationLine(line) {
  if (commentLine(line)) return true;
  if (line.startsWith('import ')) return /^import \{ (?:CommonActions|type (?:NavigationContainerRef|NavigationState|ParamListBase|PartialState))(?:, (?:CommonActions|type (?:NavigationContainerRef|NavigationState|ParamListBase|PartialState)))* \} from '@react-navigation\/native';$/.test(line);
  // Quoted strings and members are checked separately so a variable named
  // route cannot be replaced by a fixed tab name or arbitrary computed code.
  const code = line.replace(/'(?:getRootState|dispatch|\(tabs\)|tab)'/g, '');
  if (/[^a-zA-Z0-9_(){}[\].,:;?&|<>=+\-\s]/.test(code)) return false;
  if ([...code.matchAll(/[a-zA-Z_]\w*|\d+/g)].some(([word]) => !navigationWords.has(word) && !['0', '1'].includes(word))) return false;
  if (code.includes('navigation.dispatch(')) return line === 'navigation.dispatch({ ...CommonActions.navigate({ name: route, merge: true }), target: tabs.key });';
  if (code.includes('router.')) return /^router\.(?:dismissTo|navigate)\(href\);$/.test(line);
  return true;
}

export function presentationOnly(files) {
  const screen = files.some(f => [productCard, tabBar].includes(f.filename) || presentationModules.has(f.filename));
  if (screen && !files.some(f => f.filename === 'mobile/tools/app-explorer/shots.json')) return false;
  return files.some(f => presentationModules.has(f.filename) || [productCard, tabBar, tabNavigation].includes(f.filename)) &&
    files.every(file => {
      if (file.status !== 'modified' || file.previous_filename) return false;
      if (presentationModules.has(file.filename)) return changedLines(file, paletteLine);
      if (presentationTests.has(file.filename)) return true;
      if (file.filename === tabBar) return changedLines(file, tabBarLine);
      if (file.filename === tabNavigation) return changedLines(file, navigationLine);
      if (file.filename === productCard) {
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
export function releasedFinding(files, checks, { sha, number, repo, baseSha }, read, readArtifact, paired) {
  if (!presentationOnly(files) && !(paired?.report && pairedScope(files, {baseSha, sha}, read))) return null;
  const movementReader = paired?.report?.changedBehavior?.some(proof => proof.id === 'released-movement-reader');
  const rate = oneCheck(checks, sha, 'rate-evidence', 'failure') || (movementReader && oneCheck(checks, sha, 'rate-evidence', 'success'));
  const native = oneCheck(checks, sha, NATIVE, 'success');
  if (!rate || !native || rate.check_suite.id === native.check_suite.id ||
      oneCheck(checks, sha, 'mobile-ci', 'success')?.check_suite.id !== native.check_suite.id ||
      ['explore', 'publish'].some(name => oneCheck(checks, sha, name, 'success')?.check_suite.id !== rate.check_suite.id)) return null;

  function verifiedJob(check, path, step, conclusion) {
    const urlPrefix = 'https://github.com/' + repo + '/actions/runs/';
    if (!check.details_url?.startsWith(urlPrefix)) return null;
    const link = /^(\d+)\/job\/(\d+)$/.exec(check.details_url.slice(urlPrefix.length));
    if (!link) return null;
    const job = read('actions/jobs/' + link[2]);
    if (job?.id !== Number(link[2]) || job.run_id !== Number(link[1]) ||
        job.check_run_url !== 'https://api.github.com/repos/' + repo + '/check-runs/' + check.id || job.name !== check.name || job.head_sha !== sha || job.conclusion !== check.conclusion ||
        !Number.isSafeInteger(job.run_id) || !job.steps?.some(s => s.name === step && s.conclusion === conclusion)) return null;
    const run = read('actions/runs/' + job.run_id);
    return run?.id === job.run_id && run.check_suite_id === check.check_suite.id && run.path === path &&
      run.event === 'pull_request' && run.head_sha === sha && run.head_repository?.full_name === repo &&
      run.pull_requests?.some(pr => pr.number === number && pr.head?.sha === sha) ? run : null;
  }
  const released = verifiedJob(rate, EXPLORER, 'Check rate findings and evidence coverage', rate.conclusion);
  const candidate = verifiedJob(native, MOBILE, 'Verify core navigation and the ANZ selected rate on the candidate APK', 'success');
  if (!released || !candidate) return null;
  function auditedWorkflow(path, pinned) {
    const file = read('contents/' + path + '?ref=' + sha);
    const atHead = file?.sha;
    if (atHead === pinned) return true;
    if (!paired || !atHead) return false;
    const changed = files.find(f => f.filename === path);
    const base = read('contents/' + path + '?ref=' + baseSha);
    if (!base?.sha || (changed ? changed.sha !== atHead : base.sha !== atHead)) return false;
    // The separate protected workflow actually built and tested both native
    // commits. A prior protected native CI edit need not invalidate that proof.
    if (path === MOBILE) return true;
    // Verify the entire audited prefix including triggers, permissions, APK
    // acquisition, emulator invocation, provenance and capture upload. A job
    // that downloaded a candidate APK can never become a released-APK receipt.
    if (file.encoding !== 'base64' || typeof file.content !== 'string') return false;
    const parts = Buffer.from(file.content, 'base64').toString('utf8').split('\n  rate-evidence:\n');
    if (parts.length !== 2) return false;
    const prefix = createHash('sha256').update(parts[0]).digest('hex');
    // The additional released audit trigger covers the shared movement parser.
    return prefix === 'f1d595f5cfbef04a16f3de501ade808eedbf137f58c8c0bb013f6e76842b566a' ||
      prefix === '00b19fde292f6b92c6bca505905080eb8614d72dd4540e090de989f4a70bfd02' ||
      // The same released APK uses its own release-tagged navigation paths.
      prefix === '1ca65cb10378aa4a2b50af5c5847cd7b54a5d52daccadaa1af604c4a04bc2543';
  }
  if (!auditedWorkflow(EXPLORER, RELEASE_WORKFLOW) || !auditedWorkflow(MOBILE, CANDIDATE_WORKFLOW)) return null;

  const listing = read('actions/runs/' + released.id + '/artifacts?name=explorer-out&per_page=100');
  const artifact = listing?.total_count === 1 && listing.artifacts?.length === 1 && listing.artifacts[0];
  if (!artifact || artifact.name !== 'explorer-out' || artifact.expired !== false || artifact.workflow_run?.id !== released.id ||
      artifact.workflow_run.head_sha !== sha || !Number.isSafeInteger(artifact.id) || !/^sha256:[a-f0-9]{64}$/.test(artifact.digest)) return null;
  const { receipt, evidence } = readArtifact(artifact.id, artifact.digest, movementReader ? 'released-movement' : 'released') ?? {};
  if (movementReader && (!(evidence?.movementProof?.occurrences > 0) || !(evidence.movementProof.historicalMovements > 0))) return null;
  if (receipt?.runId !== released.id || receipt.event !== 'pull_request' || receipt.mode !== 'session' ||
      !/^app-v\d+\.\d+\.\d+$/.test(receipt.tag)) return null;
  if (evidence?.stagesComplete !== true || evidence.completeCheckpoints !== true || evidence.outcome !== (rate.conclusion === 'success' ? 'sample_matched' : 'findings') || evidence.captureBinding !== 'core_sha256' ||
      !/^[a-f0-9]{64}$/.test(evidence.source?.sha256)) return null;
  if (paired && (evidence.source.sha256 !== paired.report.edition.coreSha256 ||
      evidence.source.tag !== paired.report.edition.tag)) return null;
  if (rate.conclusion === 'success') return { passingMovementReader: true };
  const coverage = evidence.coverage;
  const bankFinding = ['value_absent', 'payment_frequency_differs', 'retail_scope_differs'].some(name => {
    const count = coverage?.bankRowStates?.[name];
    return Number.isSafeInteger(count) && count > 0;
  });
  if (!(coverage?.retailStates?.retail_rate_differs > 0 || coverage?.retailStates?.payment_frequency_differs > 0 ||
      coverage?.movementStates?.movement_differs > 0 || bankFinding ||
      coverage?.quoteStates?.detail_differs > 0)) return null;
  return { checkId: rate.id, tag: receipt.tag, releaseRun: released.id, candidateRun: candidate.id, coverage, ...(paired ? { artifactId: artifact.id } : {}) };
}

export function candidateHeadChecks(files, checks, expected, identity, read, readArtifact) {
  const scope = pairedScope(files, identity, read);
  const measurement = scope ? pairedMeasurement(identity, scope, read, readArtifact) : {};
  const audited = releasedFinding(files, checks, identity, read, readArtifact, measurement.report && measurement);
  const release = audited?.passingMovementReader ? null : audited;
  const blockers = blockingHeadChecks(
    release ? checks.filter(check => check.id !== release.checkId) : checks,
    identity.sha,
    release ? expected.filter(name => name !== 'rate-evidence') : expected,
  );
  if (scope?.behaviors.includes('released-movement-reader') && !audited) {
    blockers.push('released APK advertised movement proof is missing or inconsistent');
  }
  if (scope && !measurement.report) {
    const run = measurement.runId ? ` (https://github.com/${identity.repo}/actions/runs/${measurement.runId})` : '';
    blockers.push('protected base/candidate financial comparison: ' + (measurement.reason || 'not dispatched') + run);
  }
  return scope ? { release, blockers, measurement, scope } : { release, blockers };
}
