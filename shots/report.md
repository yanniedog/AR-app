# App explorer: 1.0.558 (614)

**Loading outside the scripted session:** 1 observed for at least 15 s, 0 with incomplete hierarchy evidence

- #1 cold start: 35.0 s observed loading

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 55 steps | crashes 0 | step failures 2 | settle timeouts 0 | steps with JS/native errors 4

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | cold start | 41506 |  | 58/65 | 300 | 498 | 1 errors; start 4537ms |
| 2 | browse-open | 48 |  |  |  | 587 |  |
| 3 | browse | 5772 |  | 16/20 | 200 | 502 |  |
| 4 | save-alert-open | 42 |  |  |  | 518 |  |
| 5 | save-alert-tap-contains | 128 |  | 12/15 | 150 | 556 |  |
| 6 | save-alert | 35 |  |  |  | 605 |  |
| 7 | save-alert-dismiss-alert | 99 |  | 2/2 | 250 | 583 |  |
| 8 | watchlist-seed-open | 45 |  | 1/1 | 32 | 596 |  |
| 9 | watchlist-seed-2 | 107 |  | 1/1 | 48 | 608 |  |
| 10 | watchlist-seed-2-dismiss-alert | 27 |  |  |  | 592 |  |
| 11 | watchlist-open | 24 |  | 13/17 | 150 | 596 |  |
| 12 | watchlist-tap-1 | 66 |  | 2/2 | 32 | 594 |  |
| 13 | watchlist | 27 |  |  |  | 593 |  |
| 14 | research-policy-path-open | 23 |  | 16/23 | 117 | 611 |  |
| 15 | research-policy-path-tap-1 | 2669 |  | 30/39 | 97 | 645 |  |
| 16 | research-policy-path-tap-2 | 71 |  | 1/1 | 32 | 620 |  |
| 17 | research-policy-path | 27 |  |  |  | 620 |  |
| 18 | product-disclosures-open | 2902 |  | 20/25 | 600 | 321 | 1 errors |
| 19 | product-disclosures | 820 |  | 26/33 | 97 | 310 |  |
| 20 | published-savings-open | 25 |  | 16/19 | 300 | 410 |  |
| 21 | published-savings | 25 |  |  |  | 418 |  |
| 22 | published-td-open | 4960 |  | 14/20 | 81 | 466 |  |
| 23 | published-td | 22 |  |  |  | 460 |  |
| 24 | filtered-lender-mortgages-open | 29 |  |  |  | 471 |  |
| 25 | filtered-lender-mortgages | 808 |  | 25/34 | 89 | 500 |  |
| 26 | projections-open | 4804 |  | 27/32 | 109 | 501 |  |
| 27 | projections-scroll | 884 |  | 30/40 | 109 | 500 |  |
| 28 | projections | 19 |  |  |  | 497 | timeout waiting for {"label":"Regular repayment"} |
| 29 | product-facts-open | 2942 |  | 23/28 | 550 | 338 | 1 errors |
| 30 | product-facts | 755 |  | 27/39 | 85 | 326 |  |
| 31 | rba-open | 40 |  | 13/17 | 117 | 399 |  |
| 32 | rba | 24 |  |  |  | 417 |  |
| 33 | market-open | 4720 |  | 24/34 | 77 | 443 |  |
| 34 | market | 22 |  |  |  | 446 |  |
| 35 | rba-response-open | 21 |  | 18/25 | 150 | 453 |  |
| 36 | rba-response | 22 |  |  |  | 450 |  |
| 37 | bank-behaviour-open | 21 |  | 18/24 | 250 | 468 |  |
| 38 | bank-behaviour | 22 |  |  |  | 463 |  |
| 39 | settings-open | 23 |  | 14/22 | 89 | 474 |  |
| 40 | settings | 3135 |  | 60/80 | 93 | 471 |  |
| 41 | debug-log-open | 21 |  | 14/19 | 85 | 478 |  |
| 42 | debug-log-tap-1 | 60 |  | 17/26 | 65 | 477 |  |
| 43 | debug-log-tap-2 | 55 |  | 16/22 | 77 | 483 |  |
| 44 | debug-log | 22 |  |  |  | 482 |  |
| 45 | profile-open | 21 |  | 16/24 | 77 | 491 |  |
| 46 | profile-tap-id | 54 |  | 14/14 | 150 | 492 |  |
| 47 | profile-scroll | 2764 |  |  |  | 492 |  |
| 48 | profile | 19 |  |  |  | 492 |  |
| 49 | product-history-open | 8539 |  | 23/28 | 400 | 326 | 1 errors |
| 50 | product-history | 20 |  |  |  | 313 |  |
| 51 | bank-history-open | 21 |  | 25/32 | 133 | 519 |  |
| 52 | bank-history | 20 |  | 1/2 | 48 | 587 | timeout waiting for {"label":"Move detail"} |
| 53 | mortgage-history-open | 28 |  | 2/2 | 150 | 601 |  |
| 54 | mortgage-history-tap-1 | 58 |  | 220/323 | 85 | 611 |  |
| 55 | mortgage-history | 20 |  |  |  | 602 |  |

## Errors

### 1 cold start
```
12-17 02:26:57.902 E/australianrates( 4902): Not starting debugger since process cannot load the jdwp agent.
```

### 18 product-disclosures-open
```
12-17 02:30:56.030 E/australianrates( 9189): Not starting debugger since process cannot load the jdwp agent.
```

### 29 product-facts-open
```
12-17 02:33:14.106 E/australianrates(10860): Not starting debugger since process cannot load the jdwp agent.
```

### 49 product-history-open
```
12-17 02:36:39.135 E/australianrates(13440): Not starting debugger since process cannot load the jdwp agent.
```
