# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4547 |  | 32/49 | 250 | 316 | 1 errors; start 1592ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 16 |  | 11/21 | 150 | 596 |  |
| 3 | offer | 16 |  |  |  | 600 |  |
| 4 | terms-upper | 741 |  | 24/37 | 77 | 600 |  |
| 5 | terms-middle | 767 |  | 24/36 | 73 | 603 |  |
| 6 | terms-lower | 794 |  | 28/39 | 73 | 604 |  |

## Errors

### 1 launch true
```
01-02 07:46:11.198 E/australianrates(11256): Not starting debugger since process cannot load the jdwp agent.
```
