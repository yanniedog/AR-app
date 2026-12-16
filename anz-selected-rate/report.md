# App explorer: 1.0.544 (600)

Runner payload check: manifest HTTP 200, 3989 bytes, latest published run date 2026-12-16

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 8735 |  | 41/55 | 109 | 273 | 1 errors; start 4797ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 8973 |  | 24/27 | 250 | 337 | 1 errors |
| 3 | offer | 18 |  |  |  | 327 |  |
| 4 | terms-upper | 820 |  | 27/35 | 81 | 417 |  |
| 5 | terms-middle | 1139 |  | 23/32 | 77 | 505 |  |
| 6 | terms-lower | 793 |  | 24/34 | 85 | 485 |  |

## Errors

### 1 launch true
```
12-16 13:01:26.570 E/australianrates( 6685): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-16 13:01:47.087 E/australianrates( 6954): Not starting debugger since process cannot load the jdwp agent.
```
