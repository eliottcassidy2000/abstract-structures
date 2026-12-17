# A subpower loss above log squared suffices for the marked Chowla test

In the [root-summed logarithmic budget](https://github.com/eliottcassidy2000/math/blob/af1935a7a8427da12ba0196a4ded5bfb84a13006/research/hardy-littlewood-marked-chowla-single-log-budget.md), the root discrepancy S_q is multiplied by g(q)=2^ω₂(q), where ω₂(q) counts primes whose squares divide q. A fixed Hölder moment charges a fixed power of log X. The tail of ω₂ under the actual occupancy measure is much smaller: factorial, not geometric. Consequently the root-summed hypothesis can be weakened to a subpower loss above log squared.

Keep either exponent regime of that note, and use either all roots or the [restricted named roots](https://github.com/eliottcassidy2000/abstract-structures/blob/d8b4c9a6205147b32d07a945d1a483298a3fe554/research/twin-chowla-criterion-balanced-named-root-factors.md) in the Dirichlet-GRH version. Let S_q be the sum over these roots of the maximal absolute Liouville-product prefix discrepancy. For any fixed C>2 log 2 it suffices to assume

    Σ_(q≤X^θ, q odd) S_q  ≪  X/(log X)^2 · exp(−C log log X / log log log X).

This is a weaker input than every fixed extra log power. It still assumes an unproved moving-progression estimate.

## Uniform tail in the occupancy measure

Set z(q)=ω₂(q) and R(q)=2^ω(q); then S_q≪XR(q)/q since θ<1. For each fixed s≥1, and each squarefree d with exactly m prime factors, sum over q divisible by d². Since s^z R is multiplicative, direct Euler majorization gives

    Σ_(q≤X^θ, d²|q) s^z(q) R(q)/q
       ≪_s (log X)^2 · (C_s)^m/d².

Indeed, at primes outside d the first-order factor is 1+2/p with uniformly summable higher terms. At primes in d the local series begins at exponent two, so its total is O_s(1/p²). If z(q)≥m, at least one such d exists. Summing over d, the sum of 1/d² for m distinct primes is at most (Σ_p p^−2)^m/m!. Thus with s=2,

    Σ_(q: z(q)≥m) g(q) S_q ≪ X(log X)^2 · C_0^m/m!

for an absolute C_0. The bound needs no independence of the arithmetic discrepancies: the occupancy inequality is enough. Restrictions on which roots qualify only reduce S_q.

## Sharpen the tail using distinctness

Instead of bounding the m-th elementary symmetric sum of p^−2 by a factorial estimate, bound it by t^−m product_p(1+t/p²). At t=m² the product is exp(O(m)): dominate by all integers j≥1, sum log(1+m²/j²) over j≤m using log(m!), and sum m²/j² over j>m. Thus the sharper occupancy tail is X(log X)^2 exp(−2m log m+O(m)), including the harmless C_s^m. No prime number theorem is needed for this step.

## Optimize the split

Write U=log log X and V=log U. Choose a constant β with 2<β<C/log 2, and m=ceil(β U/V). For z<m, multiply the assumed total by 2^m. After the exterior log² X weight this is O(X exp(−(C−β log 2+o(1))U/V))=o(X). On the sharper tail, the exponent −2m log m+O(m) is −(2β+o(1))U, so the exterior log² X times the tail is O(X exp((4−2β+o(1))U))=o(X). The truncation of square factors and product cutoff are exactly those in the cited reduction. This proves the conditional implication with no fixed additional power of log.

The constant 2 log 2 is sufficient for this elementary distinct-prime bound, not asserted optimal. The important distinction is that the **first** prime factor earns an ordinary root sign, but only a second copy can open another squarefree-gate choice. That choice has summable density and a low tail even over the measured root bank.
