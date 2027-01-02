# App explorer: 1.0.611 (667)

Runner payload check: manifest HTTP 200, 5528 bytes, latest published run date 2027-01-01

Mode script | 6 steps | crashes 0 | step failures 0 | settle timeouts 0 | steps with JS/native errors 2

| # | step | settle ms | Δ vs base | jank | p90 ms | mem MB | notes |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | launch true | 6634 |  | 34/52 | 150 | 320 | 1 errors; start 2942ms |
| 2 | open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13 | 6847 |  | 23/30 | 200 | 438 | 1 errors |
| 3 | offer | 14 |  |  |  | 384 |  |
| 4 | terms-upper | 732 |  | 25/39 | 65 | 387 |  |
| 5 | terms-middle | 756 |  | 20/38 | 73 | 389 |  |
| 6 | terms-lower | 730 |  | 20/39 | 65 | 392 |  |

## Errors

### 1 launch true
```
01-02 02:03:01.646 E/australianrates(12293): Not starting debugger since process cannot load the jdwp agent.
```

### 2 open /product/ANZ%7C2d41a5d3-0c8d-d5e9-cadc-195410627e08%7CTERM_DEPOSITS%7CANZ%20Advance%20Notice%20Term%20Deposit?ri=13
```
01-02 02:03:20.574 E/australianrates(12571): Not starting debugger since process cannot load the jdwp agent.
```
