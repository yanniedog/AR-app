# App explorer: 1.0.508 (564)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4073 |  | 31/53 | 250 | 373 | 12 errors; start 3924ms; boot js-start 2687037, layout-mounted 2687210, cache-read 2688350, core-ready 2688998, rows-prepared 2689084, search-index-idle 2689084, detail-filters-idle 2689084, last-intent 2689084, manifest 2689857, hydrated 2689922, splash-hide 2689922, leading-requested 2689954, pricing-ready 2690076, last-catalogue 2690076, resolved 2690461, details-cache-read 2694701, suitability-built 2694701, rates-ready 2694784, pricing-starts 1 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 46 |  |  |  | 375 |  |
| 3 | offer | 12 |  | 13/24 | 53 | 412 |  |
| 4 | terms-upper | 785 |  | 19/43 | 65 | 392 |  |
| 5 | terms-middle | 757 |  | 25/45 | 69 | 415 |  |
| 6 | terms-lower | 760 |  | 23/39 | 69 | 424 |  |

## Fatal lines
```
1 E/ReactNativeJS(26002): [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874)
1 E/unknown:ReactNative(26002): console.error: [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874), stack:
```

## Errors

### 1 launch true
```
12-06 11:32:46.218 E/australianrates(26002): Not starting debugger since process cannot load the jdwp agent.
12-06 11:32:51.329 E/ReactNativeJS(26002): [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874)
12-06 11:32:51.334 E/unknown:ReactNative(26002): SyntheticError@1:164048
12-06 11:32:51.334 E/unknown:ReactNative(26002): Wrapper@1:164563
12-06 11:32:51.334 E/unknown:ReactNative(26002): _callSuper@1:149436
12-06 11:32:51.334 E/unknown:ReactNative(26002): _construct@1:164911
12-06 11:32:51.334 E/unknown:ReactNative(26002): anonymous@1:1982257
12-06 11:32:51.334 E/unknown:ReactNative(26002): append@1:864975
```
