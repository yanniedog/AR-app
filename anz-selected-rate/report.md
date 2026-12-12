# App explorer: 1.0.534 (590)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3500 |  | 22/31 | 113 | 264 | 1 errors; start 3327ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 5629 |  | 20/29 | 117 | 253 | 1 errors |
| 3 | offer | 13 |  |  |  | 246 |  |
| 4 | terms-upper | 714 |  | 16/42 | 61 | 309 |  |
| 5 | terms-middle | 735 |  | 16/44 | 53 | 376 |  |
| 6 | terms-lower | 753 |  | 18/41 | 57 | 374 |  |

## Errors

### 1 launch true
```
12-12 12:59:09.719 E/australianrates( 6950): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-12 12:59:25.452 E/australianrates( 7268): Not starting debugger since process cannot load the jdwp agent.
```
