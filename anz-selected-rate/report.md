# App explorer: 1.0.585 (641)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 6644 |  | 40/54 | 250 | 331 | 1 errors; start 1497ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 39 |  | 13/18 | 300 | 667 |  |
| 3 | offer | 17 |  |  |  | 670 |  |
| 4 | terms-upper | 799 |  | 25/36 | 73 | 672 |  |
| 5 | terms-middle | 741 |  | 24/35 | 77 | 675 |  |
| 6 | terms-lower | 735 |  | 25/39 | 73 | 677 |  |

## Errors

### 1 launch true
```
12-19 06:49:08.657 E/australianrates(10487): Not starting debugger since process cannot load the jdwp agent.
```
