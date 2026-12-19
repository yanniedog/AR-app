# App explorer: 1.0.584 (640)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 6066 |  | 47/59 | 250 | 295 | 1 errors; start 2829ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 5662 |  | 17/20 | 250 | 685 |  |
| 3 | offer | 22 |  |  |  | 686 |  |
| 4 | terms-upper | 825 |  | 18/23 | 81 | 688 |  |
| 5 | terms-middle | 813 |  | 23/32 | 89 | 690 |  |
| 6 | terms-lower | 788 |  | 26/32 | 81 | 693 |  |

## Errors

### 1 launch true
```
12-19 02:32:05.554 E/australianrates(10703): Not starting debugger since process cannot load the jdwp agent.
```
