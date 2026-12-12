# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4462 |  | 27/35 | 150 | 265 | 1 errors; start 4251ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4381 |  | 25/30 | 250 | 254 | 1 errors |
| 3 | offer | 16 |  |  |  | 251 |  |
| 4 | terms-upper | 749 |  | 21/39 | 69 | 341 |  |
| 5 | terms-middle | 788 |  | 25/35 | 73 | 387 |  |
| 6 | terms-lower | 777 |  | 22/39 | 69 | 378 |  |

## Errors

### 1 launch true
```
12-12 10:43:50.696 E/australianrates( 6060): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-12 10:44:08.533 E/australianrates( 6347): Not starting debugger since process cannot load the jdwp agent.
```
