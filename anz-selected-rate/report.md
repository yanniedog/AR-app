# App explorer: 1.0.587 (643)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3685 |  | 25/49 | 150 | 335 | 1 errors; start 993ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7309 |  | 21/31 | 150 | 509 | 1 errors |
| 3 | offer | 16 |  |  |  | 446 |  |
| 4 | terms-upper | 722 |  | 19/43 | 53 | 450 |  |
| 5 | terms-middle | 761 |  | 19/42 | 61 | 453 |  |
| 6 | terms-lower | 782 |  | 21/41 | 57 | 458 |  |

## Errors

### 1 launch true
```
12-19 13:30:33.711 E/australianrates( 8533): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 13:30:51.361 E/australianrates( 8825): Not starting debugger since process cannot load the jdwp agent.
```
