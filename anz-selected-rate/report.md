# App explorer: 1.0.570 (626)

Runner payload check: manifest HTTP 200, 3991 bytes, latest published run date 2026-12-17

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4498 |  | 27/47 | 250 | 326 | 1 errors; start 1836ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7345 |  | 22/28 | 300 | 355 | 1 errors |
| 3 | offer | 15 |  |  |  | 382 |  |
| 4 | terms-upper | 733 |  | 14/25 | 69 | 438 |  |
| 5 | terms-middle | 782 |  | 25/39 | 61 | 447 |  |
| 6 | terms-lower | 970 |  | 19/40 | 65 | 445 |  |

## Errors

### 1 launch true
```
12-17 10:24:17.367 E/australianrates( 8898): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-17 10:24:35.781 E/australianrates( 9191): Not starting debugger since process cannot load the jdwp agent.
```
