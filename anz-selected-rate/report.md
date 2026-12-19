# App explorer: 1.0.584 (640)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5221 |  | 27/53 | 200 | 338 | 1 errors; start 1631ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6888 |  | 20/30 | 300 | 479 | 1 errors |
| 3 | offer | 15 |  |  |  | 432 |  |
| 4 | terms-upper | 763 |  | 21/42 | 57 | 437 |  |
| 5 | terms-middle | 746 |  | 20/41 | 61 | 440 |  |
| 6 | terms-lower | 749 |  | 18/42 | 53 | 445 |  |

## Errors

### 1 launch true
```
12-19 00:39:58.795 E/australianrates( 8800): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-19 00:40:16.484 E/australianrates( 9095): Not starting debugger since process cannot load the jdwp agent.
```
