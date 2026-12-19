# App explorer: 1.0.587 (643)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 7497 |  | 33/47 | 300 | 358 | 1 errors; start 2407ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2272 |  | 12/21 | 101 | 680 |  |
| 3 | offer | 20 |  |  |  | 679 |  |
| 4 | terms-upper | 804 |  | 25/36 | 69 | 679 |  |
| 5 | terms-middle | 780 |  | 24/34 | 77 | 681 |  |
| 6 | terms-lower | 734 |  | 16/23 | 69 | 683 |  |

## Errors

### 1 launch true
```
12-19 10:58:05.257 E/australianrates(11192): Not starting debugger since process cannot load the jdwp agent.
```
