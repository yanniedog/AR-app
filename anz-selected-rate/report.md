# App explorer: 1.0.561 (617)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4135 |  | 31/61 | 150 | 305 | 1 errors; start 1326ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4110 |  | 16/26 | 113 | 426 |  |
| 3 | offer | 27 |  |  |  | 465 |  |
| 4 | terms-upper | 727 |  | 24/40 | 65 | 458 |  |
| 5 | terms-middle | 788 |  | 20/41 | 73 | 452 |  |
| 6 | terms-lower | 816 |  | 21/45 | 61 | 451 |  |

## Errors

### 1 launch true
```
12-17 04:37:45.223 E/australianrates( 5170): Not starting debugger since process cannot load the jdwp agent.
```
