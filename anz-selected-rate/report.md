# App explorer: 1.0.594 (650)

Runner payload check: manifest HTTP 200, 5900 bytes, latest published run date 2026-12-21

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4622 |  | 37/67 | 150 | 329 | 1 errors; start 1014ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 13 |  | 15/25 | 121 | 675 |  |
| 3 | offer | 16 |  |  |  | 679 |  |
| 4 | terms-upper | 755 |  | 21/41 | 57 | 681 |  |
| 5 | terms-middle | 717 |  | 19/42 | 61 | 684 |  |
| 6 | terms-lower | 741 |  | 17/45 | 57 | 688 |  |

## Errors

### 1 launch true
```
12-21 06:46:09.926 E/australianrates( 9667): Not starting debugger since process cannot load the jdwp agent.
```
