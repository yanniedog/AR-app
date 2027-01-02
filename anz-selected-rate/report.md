# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 1608 |  | 33/50 | 150 | 312 | 1 errors; start 1446ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 7031 |  | 15/29 | 250 | 452 | 1 errors |
| 3 | offer | 16 |  |  |  | 415 |  |
| 4 | terms-upper | 797 |  | 21/41 | 65 | 420 |  |
| 5 | terms-middle | 731 |  | 17/40 | 65 | 424 |  |
| 6 | terms-lower | 3001 |  | 18/46 | 53 | 544 |  |

## Errors

### 1 launch true
```
01-02 11:12:54.691 E/australianrates( 9823): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-02 11:13:12.329 E/australianrates(10084): Not starting debugger since process cannot load the jdwp agent.
```
