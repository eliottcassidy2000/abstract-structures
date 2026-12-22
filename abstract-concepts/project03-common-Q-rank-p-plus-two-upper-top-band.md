# Common-Q rank p+2 in the upper top band

For an odd prime p, use the single-unit-root Pascal bank, D=d−1, Q=p^L, L=floor(log_p D)≥1. Suppose **2Q≤D<pQ** and p+2 distinct selected addresses agree modulo Q. With W the sum of their pairwise p-valuations, the exact p+2 minor valuation is
```
W − L binom(p+2,2) + Σ_{j=1}^{p+1} h_j,
h_j=j−min(j,floor((pD−jQ)/((p−1)Q))).
```
This extends the [common-Q first-carry proof](https://github.com/eliottcassidy2000/abstract-structures/blob/f0c60db60c7c8cba06606628d5229259dbcd66ea/abstract-concepts/project03-common-Q-first-carry-shallow-smith.md) and [Littlewood's independent first-carry formula](https://github.com/eliottcassidy2000/math/blob/ef77454708583401e28fb153983232ac0fd13d09/research/littlewood-project03-first-carried-rank-p-plus-one-common-cluster.md). The lower top band D<2Q and p=2 are not included.

Use F_i(U)=[t^i]exp(UH(t)) after the same integral Artin–Hasse row transform, writing H=Σ_{a=0}^L p^a t^(Q/p^a). Coefficient-valuation cost is Σ(a m_a−v_p(m_a!)); deleting a summand cannot increase it since m_a<p^(a+1).

## Lower bound

For column degrees k≥j with j≤p, coefficient valuations are ≥h_j. The no-carry cases j<p follow by deletion. For j=p the first-carry case has only the potentially cheap pure term at row Q, of value p−1, and this is already ≥h_p since D≥2Q.

Write h=h_(p+1), so h≤p. In degree p+1 the noncarried minimum is governed by balanced deficits as before: whenever h<p, the minimizing choice has ≥2 top summands and no carry. The only cheaper-than-p carried choice is p summands of deficit 1 and a single top summand; it costs p−1 at row 2Q. All other carried choices cost at least p. In the consecutive-degree minor, eliminate that row from column p+1 by subtracting its coefficient at row 2Q times twice the degree-2 column. The degree-2 column is p-integral with unit at 2Q and its other entries are divisible by p, so this subtraction changes no other coefficient modulo p^p. The resulting last column has valuation at least h as needed.

For any column k>p+1 the coefficient valuations are already ≥h even before correction. Delete to p+1 summands. If h≤p−1 the previous minimum suffices. If h=p and the chosen submultiset is the one cheap carried choice, there is at least one extra summand. An extra of deficit 1 permits p+1 copies of deficit 1 at cost p. A deeper extra can replace one deficit-1 summand, making a mixed noncarried submultiset at cost at least p. An extra top summand is impossible: together with the cheap witness it would already reach degree 3Q>D in this case (indeed h=p implies D<(3−1/p)Q). Thus every nonconsecutive Taylor-degree determinant pays all h_j by the ordered-column lower bounds, and the consecutive one pays them by the column operation above. The integral alternant quotients after dividing out the Vandermonde give the desired lower bound.

## Attainment

For j≤p take the first-carry attaining rows. Since D≥2Q these are canonical index choices reducing to unit multiples of U^j; for j=2 choose row 2Q. If h<p, take the minimizing noncarried degree-(p+1) row, which also has unique lowest monomial. If h=p, use
```
F_(Q+Q/p) − 2p F_(2Q).
```
It cancels degree 2. In each of these two rows the digit sum of the index is 2, so no degree strictly between 2 and p+1 occurs (each carry reduces the digit sum by p−1). At degree p+1 the first row has the term from p+1 deficit-one factors, with coefficient p^(p+1)/(p+1)!, and possibly one deeper term from a carry at deficit 2. The second row's degree-p+1 coefficient is p^p/(p+1−1)! (the p deficit-one factors and one top factor). After subtraction the leading coefficient is `[1−2(p+1)] p^(p+1)/(p+1)!`, of valuation p, plus deeper terms. (Equivalently count the top factor's p+1 possible placements in H^(p+1).)
 
For degree >p+1 in either row, a representation using a factor of deficit ≥2 must use at least p such factors, since their positive total is a multiple of Q/p. Their cost exceeds p: v_p(m!)≤m/(p−1). A representation with only deficits 0 and 1 can have degree >p+1 only at row 2Q with 2p deficit-one factors, costing 2p−2≥p+1. Thus the corrected row divided by p^p reduces exactly to a unit U^(p+1). The normalized rows give consecutive monomials, so their Vandermonde quotient is a p-adic unit regardless of collisions among the scaled residues. This proves attainment. Direct integer evaluation checked 480 scattered common-Q banks at p=3,5,7, L=1,2.

Three archive analogies: [the coimage resonance note](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/coimage-yoneda-2n-minus-1-resonance-s605.md) suggests comparing after removing the exact kernel; [the endpoint SC collision census](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/endpoint-sc-collision-s95.md) suggests isolating the newly colliding block; [ternary carry in dyadic fibres](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/lrc-dyadic-fibre-grid-ternary-carry-and-boolean-quartet-codex-20260815.md) suggests tracking the first changed digit sum. No mixed-root or geometric descent conclusion.
