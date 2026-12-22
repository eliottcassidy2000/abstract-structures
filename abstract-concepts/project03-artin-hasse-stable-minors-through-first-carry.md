# A closed stable Artin–Hasse correction through rank p+1

Use the [Erdős stable single-root compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/851d2143d8c49cc8c7e040c7fcc4f8cb58c8e91f/research/erdos-project03-artin-hasse-all-rank-stable-cluster-smith.md). Write D=d−1, L=floor(log_p D), Q=p^L. For 1≤r≤min(d,p+1), the minimum ordered coefficient minor g_r has the following closed formula:
```
g_r = Σ_{j=1}^{r−1} h_j,
h_j = j − min(j, floor((pD−jQ)/((p−1)Q)))   (L≥1).
```
For L=0 all the h_j are zero. Consequently the stable deep-cluster minor is exactly W−L binom(r,2)+g_r when the cluster depth exceeds L+g_r, as in the compiler. This extends [Littlewood's four-column formula](https://github.com/eliottcassidy2000/math/blob/a83e2a11f68234bc572dabbc38b1d5d86f85724e/research/littlewood-project03-deep-cluster-four-minor-top-digit-stabilization.md), not the shallow or mixed-root model.

## No carry: columns j<p

The columns are coefficients of H(t)^j/j!, with H=Σ_{a=0}^L p^a t^(Q/p^a). Any monomial in the jth column selects j terms of H. Its index has base-p digit sum j, and the index uniquely specifies the multiset of deficits a. Its coefficient valuation is the sum h of these deficits, since all multiplicity factorials are p-units. In particular different columns j<p have disjoint supports.

For fixed h, the smallest achievable exponent sum Σ Q/p^a has deficits as evenly distributed as possible: moving one unit from a deficit b to a deficit a with b≥a+2 strictly decreases the sum. For h<j this means h deficits of one and j−h of zero. If h=j, all ones fit below D because j≤p and D≥Q. Thus the cheapest jth column row is attained by k copies of Q and j−k copies of Q/p for the largest feasible k. Solving kQ+(j−k)Q/p≤D gives the formula above.

## The first carry: column j=p

Every non-pure p-term multiset still has no carry, digit sum p, and a p-unit multiplicity denominator. The only support collision is between H and the pure terms of H^p/p!. The t^Q coefficient of H^p/p! is p^p/p!, since the top pure term is truncated at degree pQ. Subtract (p^p/p!) H from that column to kill its Q row using a p-integral column operation. In the remaining pure-power rows the minimum valuation is p, attained at Q/p: the subtracted coefficient has valuation p, whereas the old coefficient has valuation 2p−1>p or is absent. At any lower pure-power row the subtracted term has valuation at least p, and the old term is deeper or absent. If a mixed term achieves h<p, the preceding balancing argument applies unchanged (its balanced choice is mixed). If none does, the residual pure row provides h=p. Other columns have digit sums 0,2,…,p−1. The column H has a unit at Q, where the corrected pth column vanishes, so a minimizing pair of rows for the two-column block is Q plus a row attaining h_p. Every determinant of the complete selected column block costs at least the sum of the individual minima by multilinearity, and the disjoint supports of the other columns give simultaneous attainment. If L=0, H=t and d≤p, so every allowed j has p-unit factorial and each column has one unit.

Exact integer coefficient replay checked 209,442 (p,L,j,D) instances at p=2,3,5,7,11,13, with L≤3 and p^(L+1)≤18,000. The formula for the first carry uses no numerical induction; further columns may have overlapping carry supports and need a new argument.

Three archived lenses: [the independent current-leg digit audit](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/lrc-r5-current-leg-inverse-owner-digit-independent-hostile-audit-codex-20260816.md) suggests preserving the actual active digit; [the factorial nondivisor two-digit hull](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/factorial-nondivisor-sparse-two-digit-residue-hull-closure-codex-20260816.md) suggests pricing only the available top band; [the odd weighted quintic sign resolvent](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/jc-weighted-odd-family-m3-sign-resolvent-effectivity-boundary-codex-20260816.md) suggests checking that the triangular normalization removes the exact collision rather than merely comparing ranks. No global descent claim.
