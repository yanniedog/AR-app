# App explorer: 1.0.587 (643)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 6135 |  | 37/47 | 250 | 327 | 1 errors; start 2839ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7126 |  | 19/25 | 300 | 551 | 1 errors |
| 3 | offer | 21 |  |  |  | 553 |  |
| 4 | terms-upper | 765 |  | 26/33 | 69 | 556 |  |
| 5 | terms-middle | 791 |  | 25/35 | 81 | 558 |  |
| 6 | terms-lower | 763 |  | 29/35 | 77 | 562 |  |

## Errors

### 1 launch true
```
12-19 08:59:40.421 E/australianrates(11462): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 09:00:02.225 E/australianrates(11792): Not starting debugger since process cannot load the jdwp agent.
```
