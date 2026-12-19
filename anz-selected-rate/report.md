# App explorer: 1.0.585 (641)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3936 |  | 34/56 | 150 | 323 | 1 errors; start 1237ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6761 |  | 19/29 | 250 | 506 | 1 errors |
| 3 | offer | 15 |  |  |  | 459 |  |
| 4 | terms-upper | 705 |  | 22/39 | 65 | 464 |  |
| 5 | terms-middle | 763 |  | 24/41 | 65 | 466 |  |
| 6 | terms-lower | 811 |  | 19/41 | 61 | 471 |  |

## Errors

### 1 launch true
```
12-19 05:05:45.213 E/australianrates( 8513): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 05:06:02.769 E/australianrates( 8818): Not starting debugger since process cannot load the jdwp agent.
```
