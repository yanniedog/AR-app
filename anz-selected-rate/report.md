# App explorer: 1.0.599 (655)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4751 |  | 40/55 | 150 | 344 | 1 errors; start 1889ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7188 |  | 20/27 | 250 | 532 | 1 errors |
| 3 | offer | 20 |  |  |  | 534 |  |
| 4 | terms-upper | 824 |  | 20/37 | 73 | 538 |  |
| 5 | terms-middle | 771 |  | 22/38 | 69 | 540 |  |
| 6 | terms-lower | 772 |  | 19/39 | 65 | 544 |  |

## Errors

### 1 launch true
```
12-25 13:20:38.449 E/australianrates( 9945): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 13:20:58.426 E/australianrates(10318): Not starting debugger since process cannot load the jdwp agent.
```
