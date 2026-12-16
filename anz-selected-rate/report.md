# App explorer: 1.0.550 (606)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4271 |  | 33/52 | 200 | 319 | 1 errors; start 1412ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4792 |  | 14/24 | 65 | 492 |  |
| 3 | offer | 17 |  |  |  | 498 |  |
| 4 | terms-upper | 710 |  | 19/40 | 53 | 495 |  |
| 5 | terms-middle | 943 |  | 20/42 | 61 | 501 |  |
| 6 | terms-lower | 771 |  | 23/40 | 61 | 502 |  |

## Errors

### 1 launch true
```
12-16 20:26:11.532 E/australianrates( 4412): Not starting debugger since process cannot load the jdwp agent.
```
