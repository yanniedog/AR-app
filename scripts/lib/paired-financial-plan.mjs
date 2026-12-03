import { pairedScope, patchAvailable, requiresScopePatch } from './paired-financial-scope.mjs';

export function planFinancialScope(repo, number, candidatePlan, read) {
  const pr = read('pulls/' + number);
  const files = read('pulls/' + number + '/files?per_page=100', true).flat();
  if (pr.state !== 'open' || pr.base.ref !== 'main' || pr.head.repo?.full_name !== repo ||
      pr.changed_files !== files.length) throw new Error('Incomplete PR comparison');
  for (const file of files) {
    if (requiresScopePatch(file.filename) && !patchAvailable(file))
      throw new Error('Incomplete PR patch for ' + file.filename);
  }
  const scope = pairedScope(files, {baseSha: pr.base.sha, sha: pr.head.sha}, read);
  if (!scope && candidatePlan) {
    // Distinguish an inspected, unsupported diff from a failed API query. The
    // latter throws above and fails the plan instead of skipping a required APK.
    return {supported: false, baseSha: pr.base.sha, headSha: pr.head.sha};
  } else {
    if (!scope) throw new Error('No complete reviewed behavior contract for this change');
    const ancestry = read('compare/' + pr.base.sha + '...' + pr.head.sha + '?per_page=1');
    if (ancestry.base_commit?.sha !== pr.base.sha || ancestry.merge_base_commit?.sha !== pr.base.sha ||
        ancestry.status !== 'ahead' || ancestry.behind_by !== 0) throw new Error('Update candidate to the exact protected base first');
    return { ...scope, baseSha: pr.base.sha, headSha: pr.head.sha, ...(candidatePlan ? {supported: true} : {}) };
  }
}
