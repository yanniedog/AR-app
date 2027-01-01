# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 10300 |  | 35/46 | 300 | 293 | 1 errors; start 5066ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2699 |  | 17/19 | 300 | 599 |  |
| 3 | offer | 18 |  |  |  | 602 |  |
| 4 | terms-upper | 748 |  | 23/36 | 69 | 604 |  |
| 5 | terms-middle | 791 |  | 24/35 | 73 | 605 |  |
| 6 | terms-lower | 805 |  | 23/36 | 81 | 608 |  |

## Errors

### 1 launch true
```
01-01 19:55:44.710 E/australianrates(11260): Not starting debugger since process cannot load the jdwp agent.
```
