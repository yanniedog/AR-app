#!/usr/bin/env node
'use strict';

// Read-only daily receipt. Use only the shipping source validators and origin.
const fs = require('node:fs');
const { verifyPublicDelivery } = require('./verify-public-delivery.cjs');
const { audit, options } = require('./audit-public-payload.cjs');
const zones = ['Australia/Hobart', 'Australia/Melbourne'];
const day = (time, zone) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-AU', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(time).map(({type,value}) => [type,value]));
  return p.year + '-' + p.month + '-' + p.day;
};
const sha = x => typeof x === 'string' && /^[0-9a-f]{64}$/.test(x);
const positive = x => Number.isSafeInteger(x) && x > 0;
const count = x => Number.isSafeInteger(x) && x >= 0;
const assert = (condition, code) => { if (!condition) { const e = new Error(code); e.checkCode = code; throw e; } };
const sameAsset = (a,b) => a?.status === 'PASS' && positive(a.bytes) && a.bytes === b?.bytes && sha(a.sha256) && a.sha256 === b?.sha256 && positive(a.decoded_bytes);
function acquisition(e) {
  for (let x = e, i = 0; x && i < 8; x = x.cause, i++) {
    if (x.code === 'acquisition_unavailable' || Number.isInteger(x.status)) {
      return { classification: 'CHECKER_ACQUISITION_BLOCKED', http_status: Number.isInteger(x.status) ? x.status : null };
    }
  }
  return null;
}
function auditReceipt(a) {
  return {
    status:a.status, publication_verified:a.publication_verified,
    date:a.run_date ?? null, manifest_url:a.manifest_url ?? null,
    manifest_sha256:a.manifest_sha256 ?? null, dates_index_sha256:a.dates_index_sha256 ?? null,
    revision:a.payload_revision?.revision ?? null, bundle_sha256:a.payload_revision?.bundle_sha256 ?? null,
    core:a.assets?.core ? { status:a.assets.core.status, bytes:a.assets.core.bytes ?? null, sha256:a.assets.core.sha256 ?? null, decoded_bytes:a.assets.core.decoded_bytes ?? null } : null,
    details:a.assets?.details ? { status:a.assets.details.status, bytes:a.assets.details.bytes ?? null, sha256:a.assets.details.sha256 ?? null, decoded_bytes:a.assets.details.decoded_bytes ?? null } : null,
    check_results:(a.checks ?? []).map(({code,status}) => ({code,status})),
    asset_results:Object.entries(a.assets ?? {}).map(([asset,v]) => ({asset,status:v.status})),
  };
}
async function main() {
  const started=new Date(), expected=day(started,zones[0]);
  const receipt={
    schema_version:1, started_at:started.toISOString(), expected_local_date:expected,
    app_commit:process.env.GITHUB_SHA ?? null, run_id:process.env.GITHUB_RUN_ID ?? null,
    run_attempt:process.env.GITHUB_RUN_ATTEMPT ?? null, delivery:null, audit:null,
    published_rates:null, status:'CHECKER_UNVERIFIED', stage:'preflight',
    scope:'Public Android delivery and payload accounting only; not phone reach, native UI, or financial acceptance.',
  };
  try {
    assert(day(started,zones[1])===expected,'LOCAL_DATE_DISAGREEMENT');
    receipt.stage='delivery';
    const d=await verifyPublicDelivery();
    receipt.delivery=d;
    assert(d.status==='PASS' && d.delivery_mode==='cloudflare-service' && d.public_transport?.length===5 &&
      d.public_transport.every(x=>x.route==='cloudflare_service' && x.requested_url===x.final_url),
      'DELIVERY_ROUTE_UNVERIFIED');
    assert(d.run_date===expected && positive(d.revision) && sha(d.manifest_sha256) &&
      sha(d.dates_index_sha256) && sha(d.bundle_sha256),'CURRENT_LOCAL_DATE_OR_REVISION_UNVERIFIED');
    receipt.stage='payload_audit';
    const a=await audit(options([]));
    receipt.audit=auditReceipt(a);
    if (a.status==='BLOCKED') { receipt.status='CHECKER_ACQUISITION_BLOCKED'; return; }
    assert(a.acquisition==='public_http' && a.app_commit===receipt.app_commit && a.app_worktree_clean===true,
      'AUDIT_SOURCE_UNVERIFIED');
    assert(a.run_date===expected && a.manifest_url===d.manifest_url && a.manifest_sha256===d.manifest_sha256 &&
      a.dates_index_sha256===d.dates_index_sha256 && a.payload_revision?.revision===d.revision &&
      a.payload_revision?.bundle_sha256===d.bundle_sha256,
      'DELIVERY_SELECTION_CHANGED_OR_UNVERIFIED');
    assert(sameAsset(a.assets?.core,d.assets.core) && sameAsset(a.assets?.details,d.assets.details),
      'DOMAIN_ASSET_OR_DECODE_UNVERIFIED');
    const byCode = c => a.checks.find(x=>x.code===c);
    const sections=byCode('required-sections'), ribbon=byCode('ribbon-reconciliation');
    assert(sections?.status==='pass' && sections.metrics.requiredSections===3 &&
      sections.metrics.missingSections===0 && sections.metrics.emptySections===0 &&
      positive(sections.metrics.rateRows),'NONEMPTY_SECTIONS_UNVERIFIED');
    assert(ribbon?.status==='pass' && ribbon.metrics.accountingPresent===true &&
      ribbon.metrics.accountingValid===true && ribbon.metrics.declaredCountMismatches===0 &&
      count(ribbon.metrics.quarantineRateImpact),'PUBLISHED_RATE_ACCOUNTING_UNVERIFIED');
    // Shipping accounting validator proves published_rates = normalized rows +
    // exact integrity quarantine rate impact, including original source exclusions.
    const published=sections.metrics.rateRows+ribbon.metrics.quarantineRateImpact;
    assert(positive(published),'PUBLISHED_RATE_COUNT_UNVERIFIED');
    receipt.published_rates={verified:published, normalized_rows:sections.metrics.rateRows,
      exact_quarantine_rate_impact:ribbon.metrics.quarantineRateImpact,
      source_excluded_rates:ribbon.metrics.explainedSourceRateExclusions};
    assert(zones.every(z=>day(new Date(),z)===expected),'LOCAL_DATE_CHANGED_DURING_AUDIT');
    if (a.status==='FAIL' || a.publication_verified!==true) {
      receipt.status='PAYLOAD_AUDIT_FAILED'; return;
    }
    assert(a.status==='PASS' || a.status==='WARN','PAYLOAD_STATUS_UNKNOWN');
    receipt.status=a.status==='WARN'?'VERIFIED_WITH_AUDIT_WARNINGS':'PASS';
    receipt.stage='complete';
  } catch(e) {
    const blocked=acquisition(e);
    if (blocked) Object.assign(receipt, {status:blocked.classification,http_status:blocked.http_status});
    else if (e.checkCode) Object.assign(receipt,{status:'VERIFICATION_HOLD',reason:e.checkCode});
    else Object.assign(receipt,{status:'CHECKER_OR_VALIDATION_FAILURE_UNCLASSIFIED'});
  } finally {
    receipt.finished_at=new Date().toISOString();
    const json=JSON.stringify(receipt,null,2)+'\n';
    // One exact receipt per fresh hosted job. No raw payload, key or error body.
    fs.writeFileSync('daily-android-delivery-receipt.json',json,{flag:'wx'});
    process.stdout.write(json);
    process.exitCode=receipt.status==='PASS'?0:1;
  }
}
main().catch(()=>{console.error('Daily delivery receipt could not be persisted; no verification claim.');process.exitCode=1;});
