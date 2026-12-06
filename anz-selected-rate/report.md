# App explorer: 1.0.507 (563)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 17593 |  | 44/54 | 400 | 377 | 12 errors; start 5024ms; boot js-start 2839215, layout-mounted 2839451, cache-read 2840931, core-ready 2841791, rows-prepared 2841914, search-index-idle 2841914, detail-filters-idle 2841914, last-intent 2841914, manifest 2842660, hydrated 2842975, splash-hide 2842975, leading-requested 2842995, pricing-ready 2843102, last-catalogue 2843102, resolved 2843180, details-cache-read 2848862, suitability-built 2848864, rates-ready 2849125, pricing-starts 1 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4758 |  | 13/21 | 150 | 387 |  |
| 3 | offer | 19 |  |  |  | 376 |  |
| 4 | terms-upper | 799 |  | 25/37 | 81 | 376 |  |
| 5 | terms-middle | 765 |  | 16/25 | 73 | 376 |  |
| 6 | terms-lower | 772 |  | 27/37 | 97 | 405 |  |

## Fatal lines
```
1 E/ReactNativeJS(25481): [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874)
1 E/unknown:ReactNative(25481): console.error: [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874), stack:
```

## Errors

### 1 launch true
```
12-06 10:44:31.105 E/australianrates(25481): Not starting debugger since process cannot load the jdwp agent.
12-06 10:44:36.818 E/ReactNativeJS(25481): [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874)
12-06 10:44:36.820 E/unknown:ReactNative(25481): SyntheticError@1:164048
12-06 10:44:36.820 E/unknown:ReactNative(25481): Wrapper@1:164563
12-06 10:44:36.820 E/unknown:ReactNative(25481): _callSuper@1:149436
12-06 10:44:36.820 E/unknown:ReactNative(25481): _construct@1:164911
12-06 10:44:36.820 E/unknown:ReactNative(25481): anonymous@1:1982257
12-06 10:44:36.820 E/unknown:ReactNative(25481): append@1:864975
```
