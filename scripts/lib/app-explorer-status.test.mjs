import test from 'node:test';
import assert from 'node:assert/strict';
import { formatExplorerStatus, safeStatusText, formatExplorerStatusError } from './app-explorer-status.mjs';

// Exact field projection of explorer/run-51529866126:report.json, blob 0802b209e3f322b5714986696e54fdce798a5a8f.
// Omitted unrelated fields and URLs; step and finding observations are copied in order.
test('run 51529866126 preserves the actual verdict and completeness', () => {
  const report = {
    "app": {"versionName":"1.0.596","versionCode":652},
    "steps": [
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}
    ],
    "session": {"outcome":"fail","findings":[{"severity":"friction"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"fail"},{"severity":"friction"},{"severity":"regression"},{"severity":"friction"},{"severity":"friction"},{"severity":"friction"},{"severity":"friction"},{"severity":"regression"},{"severity":"regression"},{"severity":"friction"},{"severity":"friction"}]},
    "journeyCoverage": {
      "Rate change evidence": {"passed":1,"failed":0,"blocked":0},
      "Product categories": {"passed":6,"failed":0,"blocked":0},
      "Search and clear": {"passed":8,"failed":0,"blocked":0},
      "Discard temporary filters": {"passed":1,"failed":1,"blocked":4},
      "Saved rate lifecycle": {"passed":12,"failed":0,"blocked":0},
      "Compare two rates": {"passed":6,"failed":0,"blocked":0},
      "Saved Savings matches": {"passed":13,"failed":0,"blocked":0},
      "Restore Savings profile": {"passed":4,"failed":0,"blocked":0}
    },
    "driverErrors": 0,
    "audit": {"outcome":"result upload uncertain","elapsedMs":952245,"debugLog":{}}
  };
  assert.equal(formatExplorerStatus(51529866126, report), "results 51529866126: app 1.0.596 | 162 steps | crashes 0 | session fail (broken 1, friction 8) | journeys failed 1, blocked 4 | driver errors 0 | audit unverified (runner: result upload uncertain) 16 min | Collection: unverified | Coverage: unverified | Details: unverified | audit log unknown B | debug log unknown B");
});

// Exact field projection of explorer/run-51084492765:report.json, blob 9850f862a450a022272b08a22585ceff0890d50e.
// Omitted unrelated fields and URLs; step and finding observations are copied in order.
test('run 51084492765 preserves the actual verdict and completeness', () => {
  const report = {
    "app": {"versionName":"1.0.596","versionCode":652},
    "steps": [
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true},
      {"alive":true}, {"alive":true}, {"alive":true}, {"alive":true}
    ],
    "session": {"outcome":"fail","findings":[{"severity":"regression"},{"severity":"friction"},{"severity":"friction"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"regression"},{"severity":"fail"},{"severity":"regression"},{"severity":"friction"},{"severity":"friction"},{"severity":"friction"},{"severity":"regression"},{"severity":"regression"},{"severity":"friction"},{"severity":"friction"}]},
    "journeyCoverage": {
      "Rate change evidence": {"passed":1,"failed":0,"blocked":0},
      "Product categories": {"passed":6,"failed":0,"blocked":0},
      "Search and clear": {"passed":8,"failed":0,"blocked":0},
      "Discard temporary filters": {"passed":1,"failed":1,"blocked":4},
      "Saved rate lifecycle": {"passed":12,"failed":0,"blocked":0},
      "Compare two rates": {"passed":6,"failed":0,"blocked":0},
      "Saved Savings matches": {"passed":13,"failed":0,"blocked":0},
      "Restore Savings profile": {"passed":4,"failed":0,"blocked":0}
    },
    "driverErrors": 0,
    "audit": {"outcome":null,"elapsedMs":904329,"completion":{"outcome":"failed","collectionComplete":true,"coverageComplete":false,"detailsComplete":false},"logBytes":891526,"debugLog":{"bytes":6095922}}
  };
  assert.equal(formatExplorerStatus(51084492765, report), "results 51084492765: app 1.0.596 | 160 steps | crashes 0 | session fail (broken 1, friction 7) | journeys failed 1, blocked 4 | driver errors 0 | audit failed 15 min | Collection: complete | Coverage: incomplete | Details: incomplete | audit log 891526 B | debug log 6095922 B");
});


// Exercise character handling directly, without making a fictional audit report.
test('status text escapes terminal controls and output delimiters', () => {
  const codes = [
    ...Array.from({ length: 0x20 }, (_, i) => i),
    ...Array.from({ length: 0x21 }, (_, i) => 0x7F + i),
    0x2028, 0x2029, 0x202E, 0x2066, 0x2069, 0x5C, 0x7C,
  ];
  const text = String.fromCodePoint(...codes);
  const expected = codes.map(code => `\\u{${code.toString(16).toUpperCase()}}`).join('');
  assert.equal(safeStatusText(text), expected);
  assert.equal(safeStatusText('1.0.596'), '1.0.596');
  assert.equal(safeStatusText('result upload uncertain'), 'result upload uncertain');
});

// Error text is not report data and must never be replayed to a terminal.
test('status errors do not echo untrusted parse diagnostics', () => {
  const control = String.fromCodePoint(0x1B);
  assert.equal(formatExplorerStatusError(new SyntaxError(control)), 'invalid archive JSON');
  assert.equal(formatExplorerStatusError(new Error(control)), 'archive metadata or report unavailable');
  assert.equal(formatExplorerStatusError(new Error('Archived report has no steps array')), 'archive has no steps array');
});
