# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 4206 |  | 32/50 | 200 | 319 | 1 errors; start 1392ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6836 |  | 20/27 | 200 | 425 | 1 errors |
| 3 | offer | 14 |  |  |  | 388 |  |
| 4 | terms-upper | 776 |  | 18/41 | 57 | 392 |  |
| 5 | terms-middle | 797 |  | 18/42 | 57 | 396 |  |
| 6 | terms-lower | 3023 |  | 20/43 | 57 | 359 |  |

## Errors

### 1 launch true
```
01-02 10:56:09.938 E/australianrates(11568): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-02 10:56:27.890 E/australianrates(11848): Not starting debugger since process cannot load the jdwp agent.
```
