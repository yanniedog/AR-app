# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 7721 |  | 33/45 | 250 | 356 | 1 errors; start 4563ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 38 |  | 14/20 | 350 | 600 |  |
| 3 | offer | 18 |  |  |  | 601 |  |
| 4 | terms-upper | 725 |  | 16/24 | 73 | 603 |  |
| 5 | terms-middle | 728 |  | 21/38 | 69 | 606 |  |
| 6 | terms-lower | 773 |  | 27/39 | 73 | 608 |  |

## Errors

### 1 launch true
```
01-02 04:00:33.152 E/australianrates(11200): Not starting debugger since process cannot load the jdwp agent.
```
