# App explorer: 1.0.601 (657)

Runner payload check: manifest HTTP 200, 5717 bytes, latest published run date 2026-12-26

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5568 |  | 31/45 | 200 | 300 | 1 errors; start 2075ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 15 |  | 14/21 | 117 | 641 |  |
| 3 | offer | 21 |  |  |  | 644 |  |
| 4 | terms-upper | 823 |  | 22/33 | 81 | 644 |  |
| 5 | terms-middle | 756 |  | 22/39 | 73 | 647 |  |
| 6 | terms-lower | 817 |  | 27/37 | 65 | 649 |  |

## Errors

### 1 launch true
```
12-26 09:39:22.110 E/australianrates(12106): Not starting debugger since process cannot load the jdwp agent.
```
