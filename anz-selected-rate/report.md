# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8079 |  | 38/45 | 300 | 347 | 1 errors; start 2177ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2549 |  | 15/17 | 350 | 602 |  |
| 3 | offer | 21 |  |  |  | 604 |  |
| 4 | terms-upper | 750 |  | 24/35 | 81 | 606 |  |
| 5 | terms-middle | 758 |  | 26/30 | 93 | 609 |  |
| 6 | terms-lower | 770 |  | 25/35 | 81 | 612 |  |

## Errors

### 1 launch true
```
01-01 23:20:41.211 E/australianrates(10916): Not starting debugger since process cannot load the jdwp agent.
```
