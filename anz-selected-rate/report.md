# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5886 |  | 33/49 | 200 | 335 | 1 errors; start 2949ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7736 |  | 23/27 | 250 | 455 | 1 errors |
| 3 | offer | 15 |  |  |  | 412 |  |
| 4 | terms-upper | 778 |  | 24/38 | 77 | 415 |  |
| 5 | terms-middle | 759 |  | 26/40 | 65 | 417 |  |
| 6 | terms-lower | 779 |  | 20/38 | 69 | 420 |  |

## Errors

### 1 launch true
```
12-25 21:04:00.730 E/australianrates(11999): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
12-25 21:04:20.528 E/australianrates(12299): Not starting debugger since process cannot load the jdwp agent.
```
