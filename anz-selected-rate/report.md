# App explorer: 1.0.587 (643)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 7792 |  | 31/42 | 300 | 334 | 1 errors; start 2539ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7120 |  | 23/27 | 300 | 552 | 1 errors |
| 3 | offer | 21 |  |  |  | 554 |  |
| 4 | terms-upper | 884 |  | 26/34 | 93 | 558 |  |
| 5 | terms-middle | 781 |  | 26/33 | 85 | 559 |  |
| 6 | terms-lower | 774 |  | 26/37 | 77 | 563 |  |

## Errors

### 1 launch true
```
12-19 08:29:19.048 E/australianrates( 9466): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 08:29:40.362 E/australianrates( 9773): Not starting debugger since process cannot load the jdwp agent.
```
