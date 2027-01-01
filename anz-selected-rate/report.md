# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 6062 |  | 33/42 | 300 | 318 | 1 errors; start 2209ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 8330 |  | 23/33 | 200 | 357 | 1 errors |
| 3 | offer | 25 |  |  |  | 353 |  |
| 4 | terms-upper | 840 |  | 26/36 | 85 | 356 |  |
| 5 | terms-middle | 811 |  | 24/35 | 85 | 358 |  |
| 6 | terms-lower | 807 |  | 21/33 | 77 | 362 |  |

## Errors

### 1 launch true
```
01-01 15:26:06.941 E/australianrates(10994): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-01 15:26:28.591 E/australianrates(11352): Not starting debugger since process cannot load the jdwp agent.
```
