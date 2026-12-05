# App explorer: 1.0.477 (533)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8776 |  | 23/27 | 500 | 278 | 1 errors; start 4283ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 62 |  | 13/16 | 350 | 309 |  |
| 3 | offer | 15 |  | 3/4 | 105 | 363 |  |
| 4 | terms-upper | 783 |  | 21/32 | 81 | 425 |  |
| 5 | terms-middle | 756 |  | 24/37 | 81 | 427 |  |
| 6 | terms-lower | 790 |  | 25/37 | 93 | 414 |  |

## Errors

### 1 launch true
```
12-05 01:01:37.121 E/australianrates( 1531): Not starting debugger since process cannot load the jdwp agent.
```
