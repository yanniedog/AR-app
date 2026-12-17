# App explorer: 1.0.567 (623)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4322 |  | 31/50 | 200 | 306 | 1 errors; start 1700ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4964 |  | 15/26 | 77 | 478 |  |
| 3 | offer | 15 |  |  |  | 477 |  |
| 4 | terms-upper | 742 |  | 18/41 | 61 | 476 |  |
| 5 | terms-middle | 717 |  | 16/41 | 65 | 484 |  |
| 6 | terms-lower | 1027 |  | 19/45 | 65 | 478 |  |

## Errors

### 1 launch true
```
12-17 08:42:48.320 E/australianrates( 3520): Not starting debugger since process cannot load the jdwp agent.
```
