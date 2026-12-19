# App explorer: 1.0.587 (643)

Runner payload check: manifest HTTP 200, 5900 bytes, latest published run date 2026-12-20

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1242 |  | 26/48 | 150 | 340 | 1 errors; start 1148ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6300 |  | 17/31 | 129 | 509 | 1 errors |
| 3 | offer | 12 |  |  |  | 463 |  |
| 4 | terms-upper | 740 |  | 14/45 | 44 | 468 |  |
| 5 | terms-middle | 766 |  | 16/46 | 53 | 473 |  |
| 6 | terms-lower | 748 |  | 16/49 | 53 | 443 |  |

## Errors

### 1 launch true
```
12-19 19:13:33.418 E/australianrates( 7733): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 19:13:49.513 E/australianrates( 8010): Not starting debugger since process cannot load the jdwp agent.
```
