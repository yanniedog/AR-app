# App explorer: 1.0.584 (640)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1722 |  | 36/56 | 150 | 334 | 1 errors; start 1629ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6990 |  | 22/32 | 150 | 480 | 1 errors |
| 3 | offer | 15 |  |  |  | 433 |  |
| 4 | terms-upper | 734 |  | 21/40 | 69 | 437 |  |
| 5 | terms-middle | 769 |  | 19/43 | 57 | 440 |  |
| 6 | terms-lower | 762 |  | 20/41 | 57 | 444 |  |

## Errors

### 1 launch true
```
12-18 23:27:44.743 E/australianrates( 8395): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-18 23:28:02.392 E/australianrates( 8724): Not starting debugger since process cannot load the jdwp agent.
```
