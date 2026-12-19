# App explorer: 1.0.584 (640)

Runner payload check: manifest HTTP 200, 5880 bytes, latest published run date 2026-12-19

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 1

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1405 |  | 29/48 | 150 | 326 | 1 errors; start 1186ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 12 |  | 12/22 | 69 | 673 |  |
| 3 | offer | 14 |  |  |  | 673 |  |
| 4 | terms-upper | 721 |  | 16/45 | 48 | 677 |  |
| 5 | terms-middle | 750 |  | 16/46 | 46 | 680 |  |
| 6 | terms-lower | 735 |  | 13/47 | 46 | 768 |  |

## Errors

### 1 launch true
```
12-19 02:43:02.226 E/australianrates( 9655): Not starting debugger since process cannot load the jdwp agent.
```
