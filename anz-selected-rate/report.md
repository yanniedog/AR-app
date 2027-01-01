# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5139 |  | 33/48 | 250 | 317 | 1 errors; start 1321ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7139 |  | 16/26 | 300 | 422 | 1 errors |
| 3 | offer | 17 |  |  |  | 384 |  |
| 4 | terms-upper | 798 |  | 24/39 | 73 | 387 |  |
| 5 | terms-middle | 766 |  | 20/39 | 65 | 389 |  |
| 6 | terms-lower | 780 |  | 23/43 | 65 | 392 |  |

## Errors

### 1 launch true
```
01-01 22:54:43.427 E/australianrates(11439): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-01 22:55:01.305 E/australianrates(11724): Not starting debugger since process cannot load the jdwp agent.
```
