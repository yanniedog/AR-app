# App explorer: 1.0.585 (641)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5653 |  | 32/54 | 200 | 341 | 1 errors; start 1869ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7101 |  | 17/29 | 200 | 660 | 1 errors |
| 3 | offer | 14 |  |  |  | 613 |  |
| 4 | terms-upper | 760 |  | 23/41 | 61 | 618 |  |
| 5 | terms-middle | 741 |  | 21/43 | 57 | 418 |  |
| 6 | terms-lower | 740 |  | 19/42 | 61 | 422 |  |

## Errors

### 1 launch true
```
12-19 03:23:53.544 E/australianrates( 8892): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 03:24:11.881 E/australianrates( 9188): Not starting debugger since process cannot load the jdwp agent.
```
