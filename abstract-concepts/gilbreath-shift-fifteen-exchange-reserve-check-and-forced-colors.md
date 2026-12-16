# Supplement: reserve minima and the forced colors in the shift-15 exchange graph

The [exchange census](https://github.com/eliottcassidy2000/abstract-structures/blob/86da1fa6b2631defef89d1c9c9d8db063cb90fc2/abstract-concepts/gilbreath-shift-fifteen-residue-exchange-components.md) has an inaccurate justification sentence: **3 and 7 each have only one legal residue**, not two. For every other prime, a zero supplier count with respect to single coverage would indeed create a single-residue edge. For 3 and 7 that implication does not apply. Direct counting in all 1,046 reached classes verifies the original conclusion for every prime. The componentwise minima of uniquely supplied sites are:

```
3:21 5:13 7:7 11:5 13:4 17:4 19:3 23:3 29:3 31:2 37:1 41:1 43:2 47:1 53:1 59:2 61:2 67:1 71:1 73:1 79:1 83:1 89:1 97:1 101:1 103:1 107:1 109:1
```

For each reached class, I also applied the exact [capacitated matching and singleton completion rule](https://github.com/eliottcassidy2000/math/blob/fc7821651bf97b6a16922106d5053ba59e2fd21f/research/heraclitus_gilbreath_shift15_ten_class_reserve_crossover.md), verifying the constructed bank on every site. The minimum within the 1,046-class family, with one fixed class and no flag reads, is:

| Lost buckets | Extra primes | Prime cap | Tied classes |
|---:|---:|---:|---:|
| 1 | 100 | 727 | 1 |
| 2 | 245 | 1759 | 11 |
| 3 | 403 | 3011 | 43 |
| 4 | 563 | 4337 | 47 |

The same start `250536667913943041879860624558639518557012833` attains both the two- and three-loss minima. This improves the old ten-class results by one reserve prime at each of those two budgets, not the global optimum. In particular [an independently exhibited class](https://github.com/eliottcassidy2000/math/blob/87de608969b5ad70376e4589cc5d0fc1e049df17/research/gilbreath-shift-fifteen-561-reserves-with-zero-flags.md) already beats the reached family's four-loss minimum with 561.

To replay, use `a3.starts` from the exchange census in place of the published ten-class array in the matching proof. Compute `cost(BigInt(s),r)` for each start s and r in 1 through 4; minimize coordinate 2. The minima are 100,245,403,563, with 1,11,43,47 ties respectively.
