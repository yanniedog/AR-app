# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5686 |  | 35/44 | 300 | 326 | 1 errors; start 1920ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 40 |  | 16/21 | 89 | 598 |  |
| 3 | offer | 18 |  |  |  | 601 |  |
| 4 | terms-upper | 748 |  | 24/36 | 69 | 602 |  |
| 5 | terms-middle | 819 |  | 26/40 | 73 | 604 |  |
| 6 | terms-lower | 758 |  | 25/38 | 69 | 606 |  |

## Errors

### 1 launch true
```
01-02 00:30:07.940 E/australianrates(11375): Not starting debugger since process cannot load the jdwp agent.
```
