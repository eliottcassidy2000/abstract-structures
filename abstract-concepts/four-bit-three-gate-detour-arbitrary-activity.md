# The three-gate tail reversal persists at every nontrivial activity rate

Use [the independent face model and general zero-detour theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/ab08ab41da5b77584be5996c7ebc63dd5810050d/abstract-concepts/three-bridge-detour-tails-have-no-common-optimum.md) and [the independent uniform-rate proof](https://github.com/eliottcassidy2000/math/blob/1cb3539e688d646a3c32c8757e19b57bc8b16b07/research/riemann-gold32-three-gates-no-stochastic-optimum.md). Each coordinate is fixed with probability q, to a fair bit, or free with probability 1−q. A half-detour is distance to the closest gate on the fixed coordinates.

There is no common three-gate optimum for all tails for any m≥3 and any 0<q<1. The previous theorem already gives this for m≠4 by the worst-case radius. For m=4 the following two finite lists remove the restriction q=1/2:

| Bank | Complete list of faces with half-detour ≥2 |
|---|---|
| 0001,0010,1100 (balanced) | 1*11, *111, 1011, 0111, 1111 |
| 0000,0001,1110 (one antipodal pair) | 1101, 1011, 0111 |

The star means free. To replay, for each of the 3⁴ face words remove the starred coordinates from the word and all three gates and take the least Hamming distance. Each list has three completely specified strings, which contribute equally since the fixed orientations are fair. Only the balanced bank has qualifying three-coordinate faces. Thus its probability of four or more extra swaps is greater by exactly 2(1−q)(q/2)^3=q³(1−q)/4. The difference is strictly positive throughout the interval on which balancing uniquely optimizes the chance of no detour.

This is a selection result for three gates, not an erasure claim about extra Gold32 charts; changing the independence or fairness assumptions can change the optimization.
