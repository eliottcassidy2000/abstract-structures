# Four fixed staircase reads, reciprocal minors, and an equal-span prime witness

Use the common-bulk small-clock normalization in the [adaptive four-read theorem](https://github.com/eliottcassidy2000/math/blob/da39ea09e0dfb2392b11cb43fd9ec83e49c64fd4/research/gilbreath-staircase-four-mixed-adaptive-exact-optimum.md). Put (C=4/\pi^2). A raw four-name score is the sum of active signs minus each active–active–inactive triple sign times its coefficient (C(r-s)^2), where (r,s) are reciprocals of the two active distances from the inactive name. Twice the slope is the uniform average of the absolute raw score.

## Exact nonadaptive optimum

Four fixed reads have optimum **(1/2+C)**, so feedback adds exactly (56/(15\pi^2)-1/8).

- Four active names give slope 3/4. Zero or one active name gives slope at most 1/2.
- Two active and two inactive give raw mean (1+\max(h_1,h_2)/2). On agreement the singleton magnitude 2 dominates because (h_1+h_2\le40C/9<2); on disagreement the singleton vanishes and the mean of the signed two-term sum is its larger coefficient. Adjacent opposite reciprocals −1 and +1 attain (h=4C).
- Three active and one inactive give raw mean ((3+\sum_b \max(1,2C|(b-r)(b-s)|))/4), where (b) runs through the three reciprocals and (r,s) are the other two. The all-agree contribution is 3 because the coefficient sum is at most (56C/9<3). If both ±1 occur, the middle reciprocal lies in [−1/3,1/3], contributes 1, and the two extremes contribute terms summing to (8C) (each exceeds 1). If only one extreme occurs, only that term can exceed 1 and is at most (32C/9); without extremes all three terms equal 1. This gives the same optimum.

## An all-order factorization

The [reciprocal-area rule](https://github.com/eliottcassidy2000/math/blob/24c9cd701acfa5ad54de183bcd17aaf34a46df5b/research/euler-staircase-five-read-reciprocal-area.md) says the first derivative on (s+1) active sites (a_i) and (s) inactive sites (j_k) is ((-1)^s C^s\det[1,(a_i-j_k)^{-1}]^2). The squared determinant equals
```
prod_{i<i'}(a_i-a_i')² prod_{k<k'}(j_k-j_k')² / prod_{i,k}(a_i-j_k)².
```
Multiply each row by (D(a_i)), where (D(X)=\prod_k(X-j_k)). The new columns are evaluations of (D) and (D/(X-j_k)), whose coefficient determinant has absolute value the inactive Vandermonde (evaluate the degree-<s columns at the (j_k)). The evaluation determinant contributes the active Vandermonde. Thus no balanced, distinct, finite set has a zero coefficient at this order. This does not say that measuring every coefficient suffices for the prime problem.

## What parity, total span and every comparison still miss on real primes

All entries in each listed interval are verified consecutive by trial division. The two six-prime intervals
```
121139 121151 121157 121169 121171 121181
146347 146359 146369 146381 146383 146389
```
have span 42, both start at 3 mod 4, and have identical site residues mod 4, because their half-gap vectors (6,3,6,1,5) and (6,5,6,1,3) have the same parity. Every comparison sign (including ties) in the two difference triangles agrees, encoding a decrease/tie/increase as 0/1/2: 0202120200. The apices are respectively 1 and 3. This is an exact obstruction to determining the apex of these *interior half-gap windows* from those marks, even at cap 6 and with genuine prime adjacency. It is not a left-wall counterexample to Gilbreath.

## Archive routes

- [Petersen and golden-ratio friezes](https://github.com/eliottcassidy2000/math/blob/21521436ac2fb4a0a925a1dcba837f4674ab1a6f/05-knowledge/results/petersen_frieze_345_20261206/replay.js): conjugate trace parameters share the projective fifth return but give different tournament path counts. Test exact marked minors rather than just a return clock.
- [Lonely Runner interval endpoints](https://github.com/eliottcassidy2000/math/blob/21521436ac2fb4a0a925a1dcba837f4674ab1a6f/07-reflections/lrc-pvsnp-inclusion-exclusion-cancellation-many-fields-s599.md): the fixed-read scores are also piecewise affine, now in (C); breakpoints are precisely sign flips of leaf scores.
- [Guarded aliquot transitions](https://github.com/eliottcassidy2000/math/blob/21521436ac2fb4a0a925a1dcba837f4674ab1a6f/04-computation/experiments/aliquot_guarded_cycles_20261014e.py): the public checker verifies every proposed edge from a full factor receipt. The analogous certificate here checks every intervening odd composite, not just the listed prime vertices.
