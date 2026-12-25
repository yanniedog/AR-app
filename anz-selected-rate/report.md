# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 9946 |  | 32/46 | 200 | 330 | 1 errors; start 4762ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 74 |  | 15/20 | 350 | 662 |  |
| 3 | offer | 21 |  |  |  | 659 |  |
| 4 | terms-upper | 784 |  | 23/39 | 73 | 660 |  |
| 5 | terms-middle | 836 |  | 24/38 | 69 | 662 |  |
| 6 | terms-lower | 733 |  | 15/26 | 81 | 664 |  |

## Errors

### 1 launch true
```
12-25 16:12:23.733 E/australianrates(11866): Not starting debugger since process cannot load the jdwp agent.
```
