# Critical pole directions are generically fully secant-covered

In the finite coefficient-chart [critical q-pole secant formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2368240c9075dac72874f2256399bd3a05a1611d/sources/gauss-project04-critical-pole-secants-and-sharp-trace-threshold.md), take q distinct polar directions spanning a projective plane and j≥2 input-selected rows, each individually pole-faithful. With M_j=(q^(j+1)−1)/(q−1), the first possible trapping budget is M_j−q−s, where s counts points not on any secant to the poles. Here are an exact opposite extreme and a generic law. They concern the local chart, not global descent.

## Almost all pole planes attain the largest threshold

Write V=q²+q+1 and select a uniform q-subset P of PG(2,q). A marked point X lies off every secant precisely when it is not in P and the q poles occupy q distinct lines through X. Thus its favorable count is A=(q+1)q^q. Two specified distinct points X,Y are both off the secants in exactly B=q!(q²−q+1) configurations. Indeed, off XY the points form the q×q intersection grid of the non-XY lines through X and Y. If no pole lies on XY, the poles are a permutation matrix, giving q!. If there is one, it can be any of the q−1 internal points of XY. The remaining q−1 poles form a partial permutation obtained by omitting one row and one column, giving (q−1)q²(q−1)! additional configurations. This is the rank-three trace test turned into a literal permutation tiling, not merely a common number.

Let C=binom(V,q). For the uniform distribution conditioned on P spanning the plane, remove V(q+1) collinear subsets. In the count at X remove q²(q+1), representing lines not through X. In the count at X and Y remove (q²−q)(q+1), representing lines containing neither. Consequently
```
E[s]          = V (A−q²(q+1)) / (C−V(q+1))
E[binom(s,2)] = binom(V,2) (B−(q²−q)(q+1)) / (C−V(q+1)).
```
The second expression is o(E[s]); their ratio is asymptotic to sqrt(2π) q^(7/2) e^(−q)/2. The first two inclusion–exclusion terms then give
```
Pr(s>0) ~ E[s] ~ sqrt(2π/e) q^(7/2) e^(−q),
Pr(s=1 | s>0) -> 1.
```
For the first asymptotic use C ~ e^(1/2) q^(2q)/q! and Stirling's formula. A random rank-three pole set therefore has full threshold M_j−q, except on an exponentially small set of inputs.

## Exact best possible threshold

Every prime power q≥7 admits a rank-three pole set with s=0. For q≥9, the unconditioned expectation is at most V(q+1)q!/q^q, using C≥q^(2q)/q!. This is below 1 at q=9 and decreases: the ratio at q+1 is bounded by (1+1/q)^(3−q). A set with s=0 cannot be collinear. For q=7 or 8, explicit zero-center witnesses in coordinates are:
```
F7: 100 010 001 111 011 012 142
F8: 100 010 001 111 011 012 013 125
```
For F8 encode the three binary coefficients by the corresponding integer, with α³=α+1. Taking the union of the seven-point or eight-point set's secants fills the respective plane. The exact largest possible threshold for rank-three critical sets is therefore M_j−q over every field of order at least seven.

At the opposite extreme, q−1 poles on a line and one outside it give s=2(q−1): the secant union is the line together with the q−1 distinct lines joining the off-line point to the poles. This is maximal for prime q and for odd squares of primes, by the nuclei bound of [Gács–Sziklai–Szőnyi](https://link.springer.com/article/10.1023/A%3A1008236202741) (Corollary 3.5 and Theorem 3.8). That gives the exact smallest possible trace threshold M_j−3q+2 in those cases. A different explicit family comes from deleting one point of an odd conic for q≥5, giving s=1: every off-conic point lies on at least (q−1)/2 conic secants, of which deletion removes at most one. In characteristic two, deleting two points of a hyperoval for q≥4 gives s=2: off the hyperoval each point has (q+2)/2 secants, of which at most two are removed. These are real projective configurations, not extrapolations from a small census.

The moment count draws on the [two-sided primitive-ideal ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e352537596b09bcacb84e4c86ca611cac8c731f/sources/project04-two-traces-recover-both-clearing-ideals.md), the [fixed marked Smith chart](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md), and the [physical-address Gilbreath wheel test](https://github.com/eliottcassidy2000/math/blob/04cbc284f28a78fe8f00fede9391d5395c8017be/research/gilbreath-3617-pin-prefix-holes-excludes-31-through-33.md): the shared lesson is to count compatible pairs of named addresses before discarding their geometry.
