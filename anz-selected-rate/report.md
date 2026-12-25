# App explorer: 1.0.598 (654)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 7626 |  | 38/54 | 250 | 297 | 1 errors; start 4707ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7062 |  | 15/23 | 69 | 645 |  |
| 3 | offer | 21 |  |  |  | 648 |  |
| 4 | terms-upper | 745 |  | 26/37 | 77 | 650 |  |
| 5 | terms-middle | 784 |  | 25/36 | 81 | 652 |  |
| 6 | terms-lower | 731 |  | 24/37 | 73 | 654 |  |

## Errors

### 1 launch true
```
12-25 12:51:33.205 E/australianrates(11345): Not starting debugger since process cannot load the jdwp agent.
```
