# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4963 |  | 39/49 | 250 | 308 | 1 errors; start 1982ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 16 |  | 14/21 | 101 | 596 |  |
| 3 | offer | 23 |  |  |  | 599 |  |
| 4 | terms-upper | 788 |  | 24/37 | 69 | 600 |  |
| 5 | terms-middle | 801 |  | 15/25 | 61 | 602 |  |
| 6 | terms-lower | 804 |  | 15/26 | 61 | 604 |  |

## Errors

### 1 launch true
```
01-02 12:33:09.620 E/australianrates(12246): Not starting debugger since process cannot load the jdwp agent.
```
