# App explorer: 1.0.563 (619)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4289 |  | 35/55 | 200 | 305 | 1 errors; start 1486ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 5161 |  | 16/24 | 69 | 449 |  |
| 3 | offer | 14 |  |  |  | 451 |  |
| 4 | terms-upper | 752 |  | 20/42 | 57 | 446 |  |
| 5 | terms-middle | 780 |  | 18/43 | 69 | 450 |  |
| 6 | terms-lower | 872 |  | 19/31 | 73 | 442 |  |

## Errors

### 1 launch true
```
12-17 05:40:52.826 E/australianrates( 4834): Not starting debugger since process cannot load the jdwp agent.
```
