# App explorer: 1.0.586 (642)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 6881 |  | 36/47 | 250 | 285 | 1 errors; start 1719ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4651 |  | 14/21 | 150 | 668 |  |
| 3 | offer | 17 |  |  |  | 671 |  |
| 4 | terms-upper | 780 |  | 21/36 | 77 | 673 |  |
| 5 | terms-middle | 786 |  | 23/35 | 77 | 676 |  |
| 6 | terms-lower | 705 |  | 11/23 | 57 | 678 |  |

## Errors

### 1 launch true
```
12-19 08:03:29.032 E/australianrates(10414): Not starting debugger since process cannot load the jdwp agent.
```
