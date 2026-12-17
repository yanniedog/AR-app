# App explorer: 1.0.556 (612)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1155 |  | 29/63 | 150 | 326 | 1 errors; start 1076ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2211 |  | 14/27 | 93 | 506 |  |
| 3 | offer | 12 |  |  |  | 472 |  |
| 4 | terms-upper | 739 |  | 13/47 | 48 | 470 |  |
| 5 | terms-middle | 703 |  | 9/43 | 36 | 479 |  |
| 6 | terms-lower | 720 |  | 12/48 | 46 | 470 |  |

## Errors

### 1 launch true
```
12-17 01:46:04.960 E/australianrates( 4023): Not starting debugger since process cannot load the jdwp agent.
```
