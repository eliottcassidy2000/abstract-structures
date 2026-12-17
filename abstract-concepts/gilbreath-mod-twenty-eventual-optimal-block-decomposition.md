# Modulus 20: eventual extraction despite a five-dimensional optimal face

The [modulus-20 saturation calculation](https://github.com/eliottcassidy2000/math/blob/f906a8cdbb22ddf47d9b06e7f09a7bc3a340efad/research/gilbreath-mod-twenty-primitive-slope-and-optimal-bank-polytope.md) gives 3,120 primitive 59-report banks at distance 42, all on a five-dimensional face. Unlike [modulus four](https://github.com/eliottcassidy2000/abstract-structures/blob/00a011ca22118a6fa9ffe3557c06ad21004b935b/abstract-concepts/gilbreath-mod-four-eventual-primitive-block-extraction.md), there is no one block to subtract from every large optimum. There is nevertheless an eventual block decomposition: **every sufficiently large optimal bank is the sum of one of finitely many bounded optimal remainders and some exact-slope banks of distances 42 or 84**. In particular the optimal length satisfies f(D+42)=f(D)+59 for all sufficiently large D. The result does not give a numerical onset.

## Exact-slope banks are generated in degrees one and two

Use k=D/42 and the five parameters v,r,u,a,b in the cited calculation. Their nonnegativity inequalities can be written
```
9k≤2v≤18k,   r≤11k−v,   u≤2v−9k,   a≤5k,   b≤3k.
```
All are nonnegative integers. Every v in the admissible integer interval splits into a sum of admissible v's at degrees 1 or 2 with those degrees summing to k. For even k, take k/2 degree-two summands: their v intervals are [9,18], whose k/2-fold sum contains all integers from 9k/2 through 9k. For odd k take one degree-one summand with v in [5,9] and (k−1)/2 degree-two summands; the range is [ceil(9k/2),9k]. Once the v's are fixed, the nonnegative integer capacities for each of r,u,a,b add to the corresponding total capacity. Split each parameter independently into bounded integer contributions. The published multiplicity map is linear in these six variables, so this gives a sum of actual degree-one and degree-two banks.

A degree-two bank really can be necessary: its v=9 slice has no decomposition into two degree-one banks (each needs v≥5). Thus in this problem the primitive block family alone does not generate every exact-slope bank.

## A general finite-remainder argument

Let x be the vector of row multiplicities, D the nominated distance and z=Ax−D·1 the vector of nonnegative pair slacks, with A the finite separation matrix. All feasible triples (x,D,z) are nonnegative integer solutions of a homogeneous linear system and add under concatenation. They form a finitely generated monoid: their nonzero elements minimal in coordinatewise order are finite by the elementary finite-dimensional ascending-subsequence lemma (each infinite sequence of natural number vectors has an infinite coordinatewise nondecreasing subsequence, by extracting one coordinate at a time). Any other element can subtract a nonzero minimum below it; the difference remains a homogeneous nonnegative solution. Induct on the total coordinate sum.

The additive excess E=42·sum(x)−59D is a nonnegative integer by the fractional bound. An optimal bank has excess O(1) uniformly in D, by concatenating degree-one exact blocks and a bounded bank for the residue. In any generator decomposition of an optimum, at most O(1) generators of positive excess can appear. Their sum is from a finite list of possible remainders, and is itself optimal for its nominated distance: replacing it by a cheaper feasible remainder would improve the whole optimum. Every other generator has excess zero and is an exact-slope bank (with D divisible by 42 by coprimality). The degree-one/two decomposition above now proves the stated structural result. In particular every sufficiently large optimum contains either a degree-one or a degree-two block that can be removed without losing optimality.

Finally f(D+42)≤f(D)+59 holds at every D. The nonnegative integer function E(D)=42f(D)−59D is therefore nonincreasing along each residue class modulo 42 and eventually constant there. This proves period 42 for the cost, independent of whether a specific optimal bank admits removal of a degree-one block. The finite palette coding theorem has no implication about prime occurrence estimates.
