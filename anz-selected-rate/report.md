# App explorer: 1.0.604 (660)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-29

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1731 |  | 37/55 | 200 | 326 | 1 errors; start 1603ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 12 |  | 14/23 | 133 | 649 |  |
| 3 | offer | 13 |  |  |  | 648 |  |
| 4 | terms-upper | 774 |  | 22/39 | 69 | 649 |  |
| 5 | terms-middle | 703 |  | 13/26 | 69 | 652 |  |
| 6 | terms-lower | 770 |  | 21/40 | 57 | 654 |  |

## Errors

### 1 launch true
```
12-28 19:02:49.953 E/australianrates(10160): Not starting debugger since process cannot load the jdwp agent.
```
