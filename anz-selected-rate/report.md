# App explorer: 1.0.601 (657)

**Loading outside the scripted session:** 1 capture windows of at least 15 s, 0 with incomplete hierarchy evidence

- #1 launch true: 158.2 s loading capture window · loading samples at least 151.7 s apart

Runner payload check: manifest HTTP 200, 5730 bytes, latest published run date 2026-12-25

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 159036 |  | 70/106 | 85 | 845 | 1 errors; start 1660ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 22 |  | 15/25 | 85 | 865 |  |
| 3 | offer | 13 |  |  |  | 863 |  |
| 4 | terms-upper | 751 |  | 21/42 | 61 | 868 |  |
| 5 | terms-middle | 738 |  | 20/42 | 61 | 870 |  |
| 6 | terms-lower | 690 |  | 7/18 | 200 | 870 |  |

## Errors

### 1 launch true
```
12-25 15:01:16.988 E/australianrates(11314): Not starting debugger since process cannot load the jdwp agent.
```
