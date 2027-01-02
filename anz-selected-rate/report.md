# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 5655 |  | 32/47 | 300 | 310 | 1 errors; start 1936ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7171 |  | 20/29 | 350 | 434 | 1 errors |
| 3 | offer | 17 |  |  |  | 380 |  |
| 4 | terms-upper | 798 |  | 26/38 | 77 | 382 |  |
| 5 | terms-middle | 790 |  | 25/35 | 69 | 384 |  |
| 6 | terms-lower | 766 |  | 19/37 | 69 | 387 |  |

## Errors

### 1 launch true
```
01-02 09:26:07.645 E/australianrates(11256): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-02 09:26:28.774 E/australianrates(11545): Not starting debugger since process cannot load the jdwp agent.
```
