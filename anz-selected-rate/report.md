# App explorer: 1.0.597 (653)

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4300 |  | 28/46 | 250 | 316 | 1 errors; start 1427ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6780 |  | 18/28 | 200 | 481 | 1 errors |
| 3 | offer | 14 |  |  |  | 438 |  |
| 4 | terms-upper | 755 |  | 20/38 | 69 | 441 |  |
| 5 | terms-middle | 778 |  | 21/40 | 65 | 443 |  |
| 6 | terms-lower | 726 |  | 20/38 | 69 | 446 |  |

## Errors

### 1 launch true
```
12-25 11:20:37.410 E/australianrates(10872): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 11:20:55.582 E/australianrates(11218): Not starting debugger since process cannot load the jdwp agent.
```
