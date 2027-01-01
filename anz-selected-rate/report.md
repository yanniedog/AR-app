# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 3418 |  | 28/53 | 133 | 325 | 1 errors; start 848ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6514 |  | 14/28 | 200 | 421 | 1 errors |
| 3 | offer | 13 |  |  |  | 384 |  |
| 4 | terms-upper | 718 |  | 16/41 | 53 | 389 |  |
| 5 | terms-middle | 731 |  | 16/45 | 53 | 405 |  |
| 6 | terms-lower | 721 |  | 17/45 | 48 | 431 |  |

## Errors

### 1 launch true
```
01-01 17:02:52.661 E/australianrates( 9808): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-01 17:03:08.963 E/australianrates(10084): Not starting debugger since process cannot load the jdwp agent.
```
