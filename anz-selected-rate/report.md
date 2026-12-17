# App explorer: 1.0.555 (611)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5746 |  | 44/59 | 200 | 299 | 1 errors; start 2551ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 8383 |  | 15/22 | 125 | 464 |  |
| 3 | offer | 19 |  |  |  | 468 |  |
| 4 | terms-upper | 782 |  | 23/37 | 77 | 460 |  |
| 5 | terms-middle | 788 |  | 14/25 | 73 | 470 |  |
| 6 | terms-lower | 1057 |  | 21/31 | 89 | 466 |  |

## Errors

### 1 launch true
```
12-17 01:24:42.425 E/australianrates( 3791): Not starting debugger since process cannot load the jdwp agent.
```
