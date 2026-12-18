# App explorer: 1.0.584 (640)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 6702 |  | 35/47 | 300 | 325 | 1 errors; start 1586ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 18 |  | 13/20 | 300 | 671 |  |
| 3 | offer | 17 |  |  |  | 672 |  |
| 4 | terms-upper | 803 |  | 21/35 | 89 | 673 |  |
| 5 | terms-middle | 774 |  | 25/35 | 89 | 675 |  |
| 6 | terms-lower | 811 |  | 25/36 | 81 | 677 |  |

## Errors

### 1 launch true
```
12-18 22:53:59.302 E/australianrates(12168): Not starting debugger since process cannot load the jdwp agent.
```
