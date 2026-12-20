# Four staircase reads pay an exact two-location penalty

**Status: exact first-order coefficient for a forced split in the local staircase model.** Source: [unrestricted four-read theorem](https://github.com/eliottcassidy2000/math/blob/da39ea09e0dfb2392b11cb43fd9ec83e49c64fd4/research/gilbreath-staircase-four-mixed-adaptive-exact-optimum.md), [observation gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md).

Take independent copies of the local score model, with a common bulk amplitude. Require that on **every transcript** of four adaptive reads at least two regions are used. With the same normalization as the unrestricted theorem, the exact slope is **5/8 + 4/π²**, strictly below 3/8 + 116/(15π²). The lower construction only needs two copies with a few consecutive sites of each parity. This is not a theorem on actual primes.

A cross-region triple may have one short reciprocal, so it does **not** in general vanish. However if its inactive site is in the same region as just one active, its coefficient can approach C=4/π². This matters: a proof for the actual staircase cannot discard these triples. The exact formula above is for the **direct sum of independent local score models**, not the physical cross-region staircase, even when the two windows separate within one sublinear bulk window. We record this distinction explicitly: in the direct sum, the only possible triple lives entirely in one region, with coefficient 0≤h≤H=16/π². In the physical setup the coefficient is C or smaller in that example; the direct-sum theorem is neither a bound nor an optimum for that setup.

## Exact computation for the direct sum

A read adds a fair sign e. An active read adds e to the score. On completion of a local AAI triple, subtract h times the product of its signs, and keep the offset for remaining reads. The terminal payoff is absolute score, with leaves that have not split inadmissible. Back up by uniform averaging over e=±1, then maximizing over choices of region and type. For an upper bound allow a new region at every step, and any h in [0,H] when forming the triple. At that step it is enough to test 0 and H: each fixed continuation gives a convex function of h before averaging, and the maximum remains convex. There can be only one local triple on an admissible leaf. Any four reads in one region are inadmissible and need not be priced.

For reproducibility the recursion is:
```text
Value(state, score, 0) = abs(score) if split, else -infinity
Value(state, score, d) = max over existing regions / one new region,
  type A or I, and h in {0,H} if completing a local AAI triple (else h=0):
  mean over e=±1 of Value(state + (region,type,e),
      score + [type=A]*e - h*e*product(previous signs in triple), d-1)
```
With first sign +, the two columns below condition on second sign +/−. An AI opening can occur in either order. These are raw payoffs before dividing by two. Substitute 8/5 < H < 5/3 in the finite recursion.
```text
Opening   same region?        +              -
AA        no                 (3+H)/2         1+H/2
AA        yes                (3+H)/2         H
AI        no                 (3+H)/2         1+H/2
AI        yes                 3/2            1+H
II        no                  1+H/2          1+H/2
II        yes                 1               1
```
Overall sign reversal preserves the score magnitude, so allowing choice of opening type and region after the first sign cannot improve the maximum. The best raw payoff is 5/4+H/2.

An attaining rule begins with an active read at each of two locations. On agreement read a second active in the first location, two sites from its first active. On unanimous agreement read another active; otherwise read the common intervening inactive (h=H). The two raw outcomes averaged over the last sign are 3 and H. On disagreement read the inactive neighbor of the first active. Then read the active on the other side of that inactive, giving conditional payoff 1 or 1+H. These are genuine local stencils, so none of the relaxed choices is needed for attainability.

The next test is to price the **one short reciprocal** across two physical windows instead of silently replacing the staircase score by a direct sum. This is exactly the atlas distinction between labelling a cut and proving that its interaction disappears.
