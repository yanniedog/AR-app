# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 7895 |  | 38/52 | 250 | 344 | 1 errors; start 2422ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 2328 |  | 14/20 | 350 | 647 |  |
| 3 | offer | 22 |  |  |  | 650 |  |
| 4 | terms-upper | 723 |  | 15/20 | 77 | 651 |  |
| 5 | terms-middle | 776 |  | 24/33 | 77 | 653 |  |
| 6 | terms-lower | 810 |  | 24/33 | 85 | 655 |  |

## Errors

### 1 launch true
```
12-26 02:53:08.265 E/australianrates(11513): Not starting debugger since process cannot load the jdwp agent.
```
