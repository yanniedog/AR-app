# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3964 |  | 29/45 | 250 | 316 | 1 errors; start 1319ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6712 |  | 22/28 | 300 | 436 | 1 errors |
| 3 | offer | 15 |  |  |  | 382 |  |
| 4 | terms-upper | 772 |  | 23/39 | 69 | 386 |  |
| 5 | terms-middle | 763 |  | 22/40 | 61 | 388 |  |
| 6 | terms-lower | 715 |  | 21/38 | 65 | 391 |  |

## Errors

### 1 launch true
```
01-02 15:13:49.267 E/australianrates(11852): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-02 15:14:07.519 E/australianrates(12131): Not starting debugger since process cannot load the jdwp agent.
```
