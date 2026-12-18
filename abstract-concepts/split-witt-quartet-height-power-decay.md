# A quartet height measures power decay of the split Witt product

This extends [the graphic forest estimate](https://github.com/eliottcassidy2000/math/blob/83e8d0d23d3a3e9aeafce7fd9994f8dafe110a14/research/frobenius-witt-graphic-forest-factor-uniform-euler-upper.md) under its same split critical hypotheses: even d >= 4, g=3d/2 named distinct rational points of the projective line. It is a statement about the normalized finite product U, not about global shtuka descent.

For each unordered quartet Q, take any ordering and write its cross-ratio as A_Q/C_Q in lowest terms. Set B_Q=C_Q−A_Q, and put
```
H_4 = product_Q |A_Q B_Q C_Q|.
w(h) = binom(h,2) binom(g−h,2).
gamma(h) = [h(g−h)/(g−1) − 1_(3 does not divide h)]/3.
a_g = min_(2<=h<=g−2) gamma(h)/w(h).
b_g = max_(2<=h<=g−2) gamma(h)/w(h).
```
All three integers of a quartet are nonzero and pairwise coprime. Reordering permutes them up to signs. Thus H_4 is intrinsic and independent of frames. For every epsilon>0,
```
c_(g,epsilon) H_4^(−b_g−epsilon) <= U <= C_(g,epsilon) H_4^(−a_g+epsilon).
```
In particular a_g>0, so U decays along any family with H_4 tending to infinity. At g=6 these exponents before epsilon are 1/30 and 1/15.

## Why quartets are enough

Fix p and represent the marks by primitive integral pairs with brackets [ij]. For a quartet take the three bracket pairings [ij][kl], [ik][jl], [il][jk]. Up to signs they sum by the Plücker relation. Dividing by their common valuation at p gives three valuations whose least value is zero and occurs at least twice. Their spread is precisely v_p(A_Q B_Q C_Q). This is the quartet version of the tree-metric relation of [Speyer and Sturmfels](https://arxiv.org/abs/math/0304218).

Here the needed identity can also be proved directly in any integral projective chart. The pair valuation is the sum of lengths of the congruence clades containing both endpoints. On a quartet a clade meeting it in fewer than two points contributes zero to every pairing. A clade meeting it in three or four adds equally to all three. A clade meeting it in two adds its length to just one. By laminarity any two clades meeting the quartet in two points pick either the same pair or opposite pairs, hence vote for the same pairing. Consequently
```
v_p(H_4) = sum_C w(|C|) l_C.
```
Equivalently a stable tree edge of length l separating h marks from g−h is counted l times in each of the w(h) quartets that cross it two by two. Complementary clades represent the same split with additive lengths. Common and pendant depths vanish. This gives the sharp comparison of the local exponential charge with the quartet height: a_g v_p(H_4) <= sum_C gamma(|C|) l_C <= b_g v_p(H_4). Each individual ratio is attained by one h|g−h split of arbitrary depth when p is large enough (put h points in one disc, split them into distinct children at its chosen depth, and separate all remaining marks at the root); this is local sharpness, not a claim about putting a global rational configuration in only one bad place.

## Converting the local estimate to a global one

The forest estimate is U_p comparable, uniformly in p, to P_p times p^(−sum_C gamma(|C|) l_C), with P_p >= 1 and P_p <= product_C (1+l_C) over nonloop forest edges. Every such edge contributes to v_p(H_4). For all p beyond a fixed cutoff depending on g and epsilon, the comparison constant and the forest factor are absorbed by p^(epsilon v_p(H_4)), since 1+l<=2^l. At each of the finitely many smaller p a polynomial in the lengths is dominated by that same exponential up to a constant. If v_p(H_4)=0 and p>=g, there is a residue-separated chart as in the forest estimate, hence U_p=1. Remaining small places with v_p(H_4)=0 contribute bounded factors. Multiply the local inequalities.

## Exact marked readout with two anchors

If the report includes the signed valuations of lambda and 1−lambda, the quartets containing any fixed two targets are sufficient. Normalize those targets to 0 and infinity, and a third to 1. For other coordinates x_i, these quartets give v(x_i/x_j) and v(1−x_i/x_j), using a fixed prior ordering for each pair; comparison with 1 supplies v(x_j), and multiplying back gives v(x_j−x_i). Together these reconstruct all affine bracket valuations in that frame, and therefore every quartet spread and the charge. No quartet can be removed **within this two-anchor design**: omitting the pair i,j makes an isolated deep i,j collision away from both anchors indistinguishable from full separation. Choose a large prime and unit coordinates, including 1, such that the only repeated residue in the colliding example is i,j. All remaining reports are (0,0), exactly as in the separated example. This recovers intrinsic depth from signed reports, not numerical node coordinates or a general Frobenius comparison.

Archive lenses: [endpoint conservation in shared-clock girth margins](https://github.com/eliottcassidy2000/abstract-structures/blob/e505c081a8a90b0a2d499bef9d4d4bf539e49408/abstract-concepts/gilbreath-shared-clock-bipartite-girth-margins.md), [mixed relations surviving Kummer projection](https://github.com/eliottcassidy2000/abstract-structures/blob/a8d323c1376f1e4a6c309e54cba17d6f9a7ae54d/abstract-concepts/kummer-marked-face-minimum-auxiliary-bank.md), and [the pressure/rotation/translation separators in the stress pentagon](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/nemenyi-pentagon-global-pressure-and-scale-monodromy.md). They suggest, respectively, using conserved pairings, retaining the signed relative read, and separating projective depth compatibility from arithmetic effectivity.
