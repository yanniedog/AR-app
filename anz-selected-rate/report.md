# App explorer: 1.0.602 (658)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-29

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1524 |  | 35/61 | 150 | 334 | 1 errors; start 1385ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 12 |  | 13/22 | 53 | 648 |  |
| 3 | offer | 17 |  |  |  | 652 |  |
| 4 | terms-upper | 738 |  | 20/42 | 57 | 655 |  |
| 5 | terms-middle | 831 |  | 20/46 | 61 | 658 |  |
| 6 | terms-lower | 745 |  | 18/43 | 57 | 566 |  |

## Errors

### 1 launch true
```
12-28 17:28:53.180 E/australianrates( 9173): Not starting debugger since process cannot load the jdwp agent.
```
