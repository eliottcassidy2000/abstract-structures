# The four-tag return needs three survival bits plus parity, or four survival bits

Use the [exact four-tag return law](https://github.com/eliottcassidy2000/math/blob/bd5a0a6b7d6777e060d190608bdfca2579e4864d/research/gauss-four-tag-excursion-exact-optimal-partner-observer.md). Compare one return against uniform on S4. The following are the total variations of the reports made by any fixed t distinct original-partner survival indicators, with or without the sign of the permutation. The numerator rows share denominator 4,079,592:
```
t                  0       1        2        3        4
without sign       0     412080   462320   463878   605250
with sign          0     412080   556568   605250   605250
```
Unlike its failure to help with a single partner, sign pays for one named survival probe when two or three are retained. In particular adding parity to two probes increases TV from 57,790/509,949 to 69,571/509,949, but still misses 241/20,196. Three probes plus sign realize full TV, exactly 33,625/226,644.

## Why

In the class order identity, transposition, three-cycle, double transposition, four-cycle, the signed excess masses over uniform are (104386, 97364, −62832, −41554, −97364)/1359864. Their numbers of fixed points are (4,2,1,0,0); signs are (even,odd,even,even,odd). In each class the fixed set is uniform among sets of that size. For the sum of t named survival bits, the class-conditional weight of h survivors is binom(F,h)binom(4−F,t−h)/binom(4,t). Exchangeability makes this sum as informative for TV as the full t-bit vector; adding permutation sign simply separates the class contributions by sign before summing absolute differences. This yields the table without a second absorption calculation.

Equivalently the optimal test is whether there are at least two fixed labels. With parity known, on the even side it asks only whether the permutation is identity: two yes answers suffice. On the odd side it asks whether there is one fixed label: a transposition has two, and a four-cycle has none. Three survival probes suffice because their complement is a singleton. With only two fixed probes, the odd zero-zero cell still mixes the one transposition fixing the two unqueried labels with four-cycles. Its negative signed mass masks exactly that transposition's positive contribution. Without sign, even three probes still mix a transposition and a three-cycle in the one-yes cells.

This is a precise observer tradeoff, not a change in the excursion dynamics. It continues the [K4 optimal return read](https://github.com/eliottcassidy2000/math/blob/60a4baf1cd8234fa3922fc2cdbcb6739932686a3/research/nine-clock-k4-exact-return-and-hundred-interaction.md): perfectly carrying two supplied bits is different from giving the best possible answer about the original matching.
