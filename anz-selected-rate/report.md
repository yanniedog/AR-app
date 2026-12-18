# App explorer: 1.0.584 (640)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5165 |  | 33/49 | 250 | 343 | 1 errors; start 2227ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6869 |  | 19/24 | 400 | 570 | 1 errors |
| 3 | offer | 21 |  |  |  | 572 |  |
| 4 | terms-upper | 847 |  | 17/24 | 77 | 575 |  |
| 5 | terms-middle | 825 |  | 23/34 | 85 | 577 |  |
| 6 | terms-lower | 820 |  | 28/35 | 73 | 581 |  |

## Errors

### 1 launch true
```
12-18 19:27:37.878 E/australianrates(10118): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-18 19:27:58.496 E/australianrates(10416): Not starting debugger since process cannot load the jdwp agent.
```
