# App explorer: 1.0.491 (547)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 15455 |  | 38/53 | 150 | 437 | 14 errors; start 3133ms; boot js-start 2642777, layout-mounted 2642932, hydrated 2643017, cache-read 2643851, core-ready 2644383, rows-prepared 2644473, search-index-idle 2644473, detail-filters-idle 2644473, leading-requested 2644473, last-pricing 2644473, splash-hide 2644474, manifest 2645835, leading-scoped 2646577, leading-page 2646577, resolved 2646638, pricing-ready 2647047, last-rows 2647047, rates-ready 2647353, pricing-starts 1, pricing-cand-ms 0, pricing-resolve-ms 0, pricing-yields 18, pricing-tier-scan 1, pricing-tier-scan-reused 1, pricing-scope-ms 1195, filter-runs 2, filter-rows 37686, filter-yields 9, filter-ms 166, sort-runs 1, sort-rows 2145, sort-yields 1, sort-ms 40 |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 42 |  |  |  | 477 |  |
| 3 | offer | 12 |  | 11/25 | 117 | 481 |  |
| 4 | terms-upper | 730 |  | 14/46 | 53 | 474 |  |
| 5 | terms-middle | 759 |  | 15/47 | 53 | 473 |  |
| 6 | terms-lower | 773 |  | 20/49 | 53 | 501 |  |

## Fatal lines
```
1 E/ReactNativeJS(28744): [AR error] store: refresh failed: java.lang.OutOfMemoryError: Failed to allocate a 780 byte allocation with 25165824 free bytes and 122MB until OOM, target footprint 98500776, growth limit 201326592; failed due to malloc_space fragmentation (largest possible contiguous allocation 32 bytes, space in use 59048320 bytes, capacity = 60674048)\n	at java.lang.Object.internalClone(Native Method)\n	at java.lang.Object.clone(Object.java:267)\n	at android.icu.impl.coll.CollationSettings.clone(CollationSettings.java:102)\n	at android.icu.impl.coll.CollationSettings.clone(CollationSettings.java:26)\n	at android.icu.impl.coll.SharedObject$Reference.copyOnWrite(SharedObject.java:140)\n	at android.icu.text.RuleBasedCollator.getOwnedSettings(RuleBasedCollator.java:351)\n	at android.icu.text.RuleBasedCollator.setDecomposition(RuleBasedCollator.java:665)\n	at com.facebook.hermes.intl.h.d(SourceFile:17)\n	at com.facebook.hermes.intl.Collator.<init>(SourceFile:22)\n	at com.facebook.jni.NativeRunnable.run(Native Method)\n	a…
1 E/unknown:ReactNative(28744): console.error: [AR error] store: refresh failed: java.lang.OutOfMemoryError: Failed to allocate a 780 byte allocation with 25165824 free bytes and 122MB until OOM, target footprint 98500776, growth limit 201326592; failed due to malloc_space fragmentation (largest possible contiguous allocation 32 bytes, space in use 59048320 bytes, capacity = 60674048)\n	at java.lang.Object.internalClone(Native Method)\n	at java.lang.Object.clone(Object.java:267)\n	at android.icu.impl.coll.CollationSettings.clone(CollationSettings.java:102)\n	at android.icu.impl.coll.CollationSettings.clone(CollationSettings.java:26)\n	at android.icu.impl.coll.SharedObject$Reference.copyOnWrite(SharedObject.java:140)\n	at android.icu.text.RuleBasedCollator.getOwnedSettings(RuleBasedCollator.java:351)\n	at android.icu.text.RuleBasedCollator.setDecomposition(RuleBasedCollator.java:665)\n	at com.facebook.hermes.intl.h.d(SourceFile:17)\n	at com.facebook.hermes.intl.Collator.<init>(SourceFile:22)\n	at com.facebook.jni.NativeRunnable.run(Native Method)\n	a…, stack:
```

## Errors

### 1 launch true
```
12-05 15:11:38.166 E/australianrates(28744): Not starting debugger since process cannot load the jdwp agent.
12-05 15:11:47.909 E/ReactNativeJS(28744): [AR error] store: refresh failed: java.lang.OutOfMemoryError: Failed to allocate a 780 byte allocation with 25165824 free bytes and 122MB until OOM, target footprint 98500776, growth limit 201326592; failed due to malloc_space fragmentation (largest possible contiguous allocation 32 bytes, space in use 59048320 bytes, capacity = 60674048)\n	at java.lang.Object.internalClone(Native Method)\n	at java.lang.Object.clone(Object.java:267)\n	at android.icu.impl.coll.CollationSettings.clone(CollationSettings.java:102)\n	at android.icu.impl.coll.CollationSettings.clone(CollationSettings.java:26)\n	at android.icu.impl.coll.SharedObject$Reference.copyOnWrite(SharedObject.java:140)\n	at android.icu.text.RuleBasedCollator.getOwnedSettings(RuleBasedCollator.java:351)\n	at android.icu.text.RuleBasedCollator.setDecomposition(RuleBasedCollator.java:665)\n	at com.facebook.hermes.intl.h.d(SourceFile:17)\n	at com.facebook.hermes.intl.Collator.<init>(SourceFile:22)\n	at com.facebook.jni.NativeRunnable.run(Native Method)\n	a…
12-05 15:11:47.910 E/unknown:ReactNative(28744): ?anon_0_@1:2084194
12-05 15:11:47.910 E/unknown:ReactNative(28744): SyntheticError@1:163572
12-05 15:11:47.910 E/unknown:ReactNative(28744): Wrapper@1:164087
12-05 15:11:47.910 E/unknown:ReactNative(28744): _callSuper@1:148960
12-05 15:11:47.910 E/unknown:ReactNative(28744): _construct@1:164435
12-05 15:11:47.910 E/unknown:ReactNative(28744): _throw@1:595472
```
