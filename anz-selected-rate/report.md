# App explorer: 1.0.509 (565)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-06

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3976 |  | 18/28 | 300 | 377 | 12 errors; start 3859ms; boot js-start 2605266, layout-mounted 2605447, cache-read 2606579, core-ready 2607217, rows-prepared 2607298, search-index-idle 2607298, detail-filters-idle 2607298, last-intent 2607298, manifest 2607984, hydrated 2608119, splash-hide 2608119, leading-requested 2608138, pricing-ready 2608249, last-catalogue 2608249, resolved 2608679, details-cache-read 2611153, suitability-built 2611153, rates-ready 2611244, pricing-starts 1 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4374 |  | 11/25 | 85 | 386 |  |
| 3 | offer | 13 |  |  |  | 381 |  |
| 4 | terms-upper | 757 |  | 23/44 | 69 | 408 |  |
| 5 | terms-middle | 774 |  | 21/43 | 69 | 407 |  |
| 6 | terms-lower | 744 |  | 20/43 | 69 | 432 |  |

## Fatal lines
```
1 E/ReactNativeJS(25869): [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874)
1 E/unknown:ReactNative(25869): console.error: [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874), stack:
```

## Errors

### 1 launch true
```
12-06 12:19:16.076 E/australianrates(25869): Not starting debugger since process cannot load the jdwp agent.
12-06 12:19:20.875 E/ReactNativeJS(25869): [AR error] perf-audit: interrupted state restoration failed: Error: Encrypted rate scenario restore did not persist: scenario changed before the write completed\n    at ?anon_0_ (address at index.android.bundle:1:2316630)\n    at next (native)\n    at asyncGeneratorStep (address at index.android.bundle:1:595642)\n    at _next (address at index.android.bundle:1:595900)\n    at tryCallOne (address at InternalBytecode.js:1:1180)\n    at anonymous (address at InternalBytecode.js:1:1874)
12-06 12:19:20.880 E/unknown:ReactNative(25869): SyntheticError@1:164048
12-06 12:19:20.880 E/unknown:ReactNative(25869): Wrapper@1:164563
12-06 12:19:20.880 E/unknown:ReactNative(25869): _callSuper@1:149436
12-06 12:19:20.880 E/unknown:ReactNative(25869): _construct@1:164911
12-06 12:19:20.880 E/unknown:ReactNative(25869): anonymous@1:1982257
12-06 12:19:20.880 E/unknown:ReactNative(25869): append@1:864975
```
