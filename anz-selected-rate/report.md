# App explorer: 1.0.533 (589)

Runner payload check: manifest HTTP 200, 3767 bytes, latest published run date 2026-12-11

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4491 |  | 21/31 | 101 | 282 | 1 errors; start 4346ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 4180 |  | 20/26 | 300 | 256 | 1 errors |
| 3 | offer | 15 |  |  |  | 252 |  |
| 4 | terms-upper | 746 |  | 22/39 | 61 | 334 |  |
| 5 | terms-middle | 769 |  | 29/34 | 101 | 383 |  |
| 6 | terms-lower | 708 |  | 13/24 | 65 | 382 |  |

## Errors

### 1 launch true
```
12-11 22:50:58.800 E/australianrates( 6685): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-11 22:51:15.503 E/australianrates( 6934): Not starting debugger since process cannot load the jdwp agent.
```
