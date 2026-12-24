import { auditCompletion, auditCoverageLine } from '../../mobile/tools/app-explorer/audit-export.mjs';

// Status uses the same completion contract as the archived report markdown.
// A transport outcome and a verified audit completion are different facts.
const count = value => Number.isSafeInteger(value) && value >= 0 ? value : 'unknown';
const timestamp = value => Number.isFinite(value) && value >= 0 ? `${Math.round(value / 60000)} min` : 'duration unknown';
const safeText = value => typeof value === 'string' && value.trim() ? value.replace(/[\r\n]+/g, ' ').trim() : 'unknown';

export function formatExplorerStatus(id, report) {
  if (!Array.isArray(report?.steps)) throw new Error('Archived report has no steps array');
  const crashes = report.steps.filter(step => step?.alive === false).length;
  const unknownAlive = report.steps.filter(step => typeof step?.alive !== 'boolean').length;
  const session = report.session;
  const findings = Array.isArray(session?.findings) ? session.findings : null;
  const broken = findings ? findings.filter(item => item?.severity === 'fail').length : 'unknown';
  const friction = findings ? findings.filter(item => item?.severity === 'friction').length : 'unknown';
  const journeys = Object.values(report.journeyCoverage ?? {});
  const total = key => journeys.length && journeys.every(journey => count(journey?.[key]) !== 'unknown')
    ? journeys.reduce((sum, journey) => sum + journey[key], 0) : 'unknown';
  let line = `results ${id}: app ${safeText(report.app?.versionName)} | ${report.steps.length} steps | crashes ${crashes}`
    + (unknownAlive ? ` (alive unknown ${unknownAlive})` : '')
    + ` | session ${safeText(session?.outcome)} (broken ${broken}, friction ${friction})`
    + ` | journeys failed ${total('failed')}, blocked ${total('blocked')} | driver errors ${count(report.driverErrors)}`;
  const audit = report.audit;
  if (audit) {
    const completion = auditCompletion(audit);
    line += ` | audit ${completion?.outcome ?? 'unverified'}`
      + (audit.outcome ? ` (runner: ${safeText(audit.outcome)})` : '')
      + ` ${timestamp(audit.elapsedMs)}`
      + ` | ${auditCoverageLine(completion ?? {})}`
      + ` | audit log ${count(audit.logBytes)} B | debug log ${count(audit.debugLog?.bytes)} B`;
  } else {
    line += ' | audit not recorded';
  }
  return line;
}
