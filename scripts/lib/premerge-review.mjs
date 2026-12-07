import { BOT_ALIASES } from './bot-wait-config.mjs';
import { isOperationalBotComment, isQuotaBotMessage } from './bot-noise.mjs';

export const REVIEW_WINDOW = 10 * 60_000;
const TERMINAL = new Set(['completed', 'failed', 'cancelled', 'canceled', 'skipped', 'error', 'rate_limited']);
const actors = new Map(Object.entries(BOT_ALIASES).filter(([name]) => name !== 'qwen')
  .flatMap(([key, names]) => names.map(name => [name.toLowerCase(), key])));
actors.set('copilot', 'copilot');

// Read only the connector's own machine-readable receipt. A queued earlier
// head can still publish to this PR after a push.
function codexState(body) {
  const line = body.match(/<!--\s*codex-review-state:v1\s+([^\n]*?)\s*-->/);
  if (!line) return null;
  try {
    const state = JSON.parse(line[1]);
    if (!state?.code_review || !state?.security_review) return null;
    return state;
  } catch { return null; }
}

/** Check review work GitHub can see. Idle vendor installations have no requirement. */
export function reviewBlockers(pr, timeline, headSince, now, requestedSince = Date.parse(pr.created_at)) {
  const blockers = [];
  for (const reviewer of pr.requested_reviewers) blockers.push(`review requested from ${reviewer.login}`);
  for (const team of pr.requested_teams) blockers.push(`review requested from team ${team.slug}`);
  let lastActivity = headSince;
  const requests = new Map();
  const finished = new Map();
  const unavailable = [];
  const finish = (key, time) => { if (key) finished.set(key, Math.max(finished.get(key) || 0, time)); };
  for (const event of timeline) {
    const created = Date.parse(event.created_at);
    if (event.event === 'review_requested' || event.event === 'review_request_removed') {
      lastActivity = Math.max(lastActivity, created);
    }
    if (event.event === 'reviewed') {
      const submitted = Date.parse(event.submitted_at);
      if (!Number.isFinite(submitted)) continue;
      lastActivity = Math.max(lastActivity, submitted);
      if (event.commit_id === pr.head.sha) finish(actors.get(event.user?.login?.toLowerCase()), submitted);
      continue;
    }
    if (event.event !== 'commented') continue;
    const body = event.body || '';
    const key = actors.get(event.user?.login?.toLowerCase());
    const updated = Date.parse(event.updated_at || event.created_at);
    if (key && isQuotaBotMessage(body)) {
      unavailable.push({key, at:created});
      continue;
    }
    // Ship-bar / feedback-plan / disposition replies are process traffic, not
    // review activity. Counting them restarts quiet and can stall review-settled
    // when the schedule publisher is starved.
    if (key && isOperationalBotComment(body)) continue;
    if (key) lastActivity = Math.max(lastActivity, updated);
    // Only actual commands from trusted participants (including the retry workflow).
    if (['OWNER', 'MEMBER', 'COLLABORATOR'].includes(event.author_association) ||
        event.user?.login === 'github-actions[bot]') {
      const command = body.trim().replace(/^<!-- ar-app-coderabbit-rate-limit-retry -->\s*/, '')
        .match(/^@(codex|coderabbitai)\s+(?:(security)\s+)?review\s*$/i);
      if (command && updated >= requestedSince) {
        const target = command[1].toLowerCase() === 'coderabbitai' ? 'coderabbit' : command[2] ? 'codex-security' : 'codex';
        requests.set(target, Math.max(updated, requests.get(target) || 0));
        lastActivity = Math.max(lastActivity, updated);
      }
    }
    if (key === 'codex' && /^Codex Review: Didn['’]t find any major issues\.(?:\s*🚀)?$/i.test(body.trim())) {
      // A later edit to an old reply cannot acknowledge a fresh review command.
      finish('codex', created);
    }
    if (key === 'codex' && body.includes('<!-- codex-pull-request-review-summary -->')) {
      const state = codexState(body);
      if (!state) {
        const legacyComplete = !body.includes('<!-- codex-review-state:') &&
          /<summary>\s*<strong>Codex Review Summary<\/strong>:\s*(?:✅\s*)?Completed\s*<\/summary>/i.test(body);
        if (legacyComplete) {
          // A newly posted receipt can answer a request. For an edited sticky
          // receipt, require the displayed commit and its own completion time.
          finish('codex', created);
          const row = body.split('\n').find(line => line.startsWith('|') && line.includes('**Code Review**'));
          const hash = row?.match(/`([0-9a-f]{7,40})`/i)?.[1];
          const at = Date.parse(row?.match(/datetime="([^"]+)"/)?.[1]);
          if (hash && pr.head.sha.startsWith(hash) && Number.isFinite(at)) finish('codex', at);
        } else blockers.push('unreadable Codex review state');
        continue;
      }
      for (const [kind, lane] of [['code_review','codex'], ['security_review','codex-security']]) {
        const run = state[kind];
        if (run.status == null && run.commit_sha == null) continue;
        if (TERMINAL.has(run.status) && run.commit_sha === pr.head.sha) {
          // The sticky comment is edited for both lanes. Its overall update
          // time cannot acknowledge a newer request for the other lane.
          const label = kind === 'code_review' ? 'Code Review' : 'Security Review';
          const row = body.split('\n').find(line => line.startsWith('|') && line.includes(`**${label}**`));
          const time = Date.parse(row?.match(/datetime="([^"]+)"/)?.[1]);
          if (Number.isFinite(time)) finish(lane, time);
        }
        if (!TERMINAL.has(run.status)) blockers.push(`${lane} review: ${run.status || 'pending'}`);
      }
      lastActivity = Math.max(lastActivity, updated);
    }
  }
  for (const [key, when] of requests) {
    if (finished.get(key) >= when) continue;
    const replies = unavailable.filter(reply => reply.at >= when &&
      (reply.key === key || (key === 'codex-security' && reply.key === 'codex')));
    if (replies.length) {
      lastActivity = Math.max(lastActivity, Math.min(...replies.map(reply => reply.at)));
      continue;
    }
    blockers.push(`awaiting response to @${key} review`);
  }
  if (!(now - lastActivity >= REVIEW_WINDOW)) blockers.push('waiting for ten quiet minutes after review activity');
  return blockers;
}
