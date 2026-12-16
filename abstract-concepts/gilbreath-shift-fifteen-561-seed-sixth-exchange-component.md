# The 561-reserve shift-15 seed adds a sixth exchange component

Start from the [explicit 561-reserve class](https://github.com/eliottcassidy2000/math/blob/87de608969b5ad70376e4589cc5d0fc1e049df17/research/gilbreath-shift-fifteen-561-reserves-with-zero-flags.md), with CRT start 26696485185915939692313173830284354594693793. Under the [exact two- and three-residue exchange rule](https://github.com/eliottcassidy2000/abstract-structures/blob/86da1fa6b2631defef89d1c9c9d8db063cb90fc2/abstract-concepts/gilbreath-shift-fifteen-residue-exchange-components.md), its component has 86 vertices at either radius. At radius two it has 275 edges; at radius three it has 713. None of its classes are among the previous 1,046 reached classes, leaving six components and 1,132 reached vertices in the combined pool at radius three. This remains a union of seeded components, not a global count.

For r arbitrary erased divisor buckets, these are the minimum reserve costs in the new component:

| r | Min reserves | Cap | Tied classes |
|---|---:|---:|---:|
| 1 | 102 | 739 | 1 |
| 2 | 243 | 1747 | 2 |
| 3 | 401 | 2999 | 11 |
| 4 | 561 | 4297 | 11 |

The class `241113153477238663600737762555484928087093953` attains the two-loss minimum; the original seed attains the three-loss minimum. These lower the former 1,046-class minima from 245 to 243 and 403 to 401. A different published 560-reserve class already beats this component at four losses.

Screened indices 0 through 99,999 for every one of the 86 classes. Counts after the small-prime sieve and ten successive strong base-two tests are 12963, 1879, 268, 32, 2, 1, 0, 0, 0, 0, 0; no ten-prime packet was found.

Replay: in the linked exchange census, replace `S` by `["26696485185915939692313173830284354594693793"]`. Check `[a2.starts.length,a2.edges.length,a3.starts.length,a3.edges.length]` is `[86,275,86,713]`, and run its same `screen` on the new `a2.starts` with the counts above. Use `cost(BigInt(s),r)` from the [frozen-class matching proof](https://github.com/eliottcassidy2000/math/blob/fc7821651bf97b6a16922106d5053ba59e2fd21f/research/heraclitus_gilbreath_shift15_ten_class_reserve_crossover.md), coordinate 2, for a direct reserve replay. These are coverage and finite-search results, not Gilbreath's conjecture.
