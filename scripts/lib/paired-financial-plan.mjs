import { pairedScope, patchAvailable, requiresScopePatch } from './paired-financial-scope.mjs';

export function planFinancialScope(repo, number, candidatePlan, read) {
  const prPath = 'pulls/' + number;
  const pr = read(prPath);
  if (pr.state !== 'open') {
    throw new Error(`PR #${number} is ${pr.merged ? 'merged' : pr.state}; its pre-merge financial comparison is no longer current`);
  }
  if (pr.base.ref !== 'main' || pr.head.repo?.full_name !== repo) {
    throw new Error('Financial comparison requires a same-repository PR targeting main');
  }
  const files = read(prPath + '/files?per_page=100', true).flat();
  // The files endpoint follows the live PR even when a force-push keeps the same file count.
  const current = read(prPath);
  if (current.state !== 'open' || current.base.ref !== pr.base.ref || current.base.sha !== pr.base.sha ||
      current.head.repo?.full_name !== repo || current.head.sha !== pr.head.sha) {
    throw new Error(`PR #${number} changed while reading its files; the pre-merge financial comparison is no longer current`);
  }
  if (pr.changed_files !== files.length) {
    throw new Error(`Incomplete PR comparison: expected ${pr.changed_files} changed files, received ${files.length}`);
  }
  for (const file of files) {
    if (requiresScopePatch(file.filename) && !patchAvailable(file))
      throw new Error('Incomplete PR patch for ' + file.filename);
  }
  const scope = pairedScope(files, {baseSha: pr.base.sha, sha: pr.head.sha}, read);
  let result;
  if (!scope && candidatePlan) {
    // Distinguish an inspected, unsupported diff from a failed API query. The
    // latter throws above and fails the plan instead of skipping a required APK.
    result = {supported: false, baseSha: pr.base.sha, headSha: pr.head.sha};
  } else {
    if (!scope) throw new Error('No complete reviewed behavior contract for this change');
    const ancestry = read('compare/' + pr.base.sha + '...' + pr.head.sha + '?per_page=1');
    if (ancestry.base_commit?.sha !== pr.base.sha || ancestry.merge_base_commit?.sha !== pr.base.sha ||
        ancestry.status !== 'ahead' || ancestry.behind_by !== 0) throw new Error('Update candidate to the exact protected base first');
    result = { ...scope, baseSha: pr.base.sha, headSha: pr.head.sha, ...(candidatePlan ? {supported: true} : {}) };
  }
  const settled = read(prPath);
  if (settled.state !== 'open' || settled.base.ref !== pr.base.ref || settled.base.sha !== pr.base.sha ||
      settled.head.repo?.full_name !== repo || settled.head.sha !== pr.head.sha) {
    throw new Error(`PR #${number} changed while planning its financial scope; the pre-merge comparison is no longer current`);
  }
  return result;
}
