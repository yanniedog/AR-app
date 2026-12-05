# App explorer: 1.0.483 (539)

Runner payload check: manifest HTTP 200, 3768 bytes, latest published run date 2026-12-05

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 10003 |  | 25/31 | 93 | 275 | 1 errors; start 4457ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 60 |  | 17/21 | 200 | 289 |  |
| 3 | offer | 15 |  | 3/3 | 85 | 360 |  |
| 4 | terms-upper | 714 |  | 14/23 | 65 | 393 |  |
| 5 | terms-middle | 791 |  | 23/38 | 77 | 392 |  |
| 6 | terms-lower | 733 |  | 26/34 | 81 | 395 |  |

## Errors

### 1 launch true
```
12-05 06:19:03.748 E/australianrates( 1448): Not starting debugger since process cannot load the jdwp agent.
```
