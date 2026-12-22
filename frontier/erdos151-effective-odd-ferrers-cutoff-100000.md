# Effective odd Ferrers cutoff at 100,000

For odd m≥100,000 the optimum of the local weighted Ferrers tariff is the balanced profile, with k=(m−1)/2 and t=1/2. This supplies an explicit (deliberately conservative) threshold for the [eventual balance theorem](./erdos151-odd-ferrers-cdf-beat-adjacent-pmf-proof.md). With the [exact census through 1,001](https://github.com/eliottcassidy2000/math/commit/38c8b9655d0c07dfb6089ea3d1a061f9c67d7c9e), the remaining finite odd local gap is 1,003 through 99,999. The unrestricted Erdős problem is separate.

Write m=k+l=2n+1, k≤l, d=l−k, t=1/2+η. At an optimizer η≤0 by the complement slope test. Use g_j=(a_j−1)/(2j), a_j=4^j/binom(2j,j), and the [CDF decomposition and exact jump lemma](https://github.com/eliottcassidy2000/math/commit/e22ec8840a80d80cbdd9ca50f6189a7172f3c055):
 F=t g_k+(1−t)g_l+E≤g_n,
where E is the beta-integrated squared CDF distance of t Bin(k,p)/k and (1−t) Bin(l,p)/l. Also F≥2|η|.

## Effective balance window and energy cap

Wallis gives √(πj)≤a_j≤√(π(j+1/2)) and a_j≤2√j, so g_n<1.26/√m and |η|≤.63/√m. Discrete convexity of g ([Euler](https://github.com/eliottcassidy2000/math/commit/ee3f8a6f69b4b1d09498346fac73e000b47d0d2b)) implies that if k<m/3 then g_k+g_l≥g_j+g_(m−j) for j=floor(m/3). The two-sided Wallis bounds give g_j+g_(m−j)>2.61/√m−3/m (use j≥m/4, m−j≥m/2 and m−j≤2m/3+1). Hence F≥(.5−.63/√m)(2.61/√m−3/m)>1.26/√m for m≥100000, contradiction. Thus k≥m/3.

The consecutive differences D_j=g_j−g_(j+1) are ≤1/(2j^(3/2)). Their decrease is
 D_j−D_(j+1)=3a_j/[2j(2j+1)(2j+3)]−1/[j(j+1)(j+2)].
For j≥m/3 this is ≥.65/m^(5/2) when m≥100000, using a_j≥√(πj) and j≥33333. Pairing successive gaps around n,n+1 yields
 (g_k+g_l)/2−g_n ≥ −.71/m^(3/2)+.65(d²−1)/(8m^(5/2)).
Indeed D_n/2≤.71/m^(3/2), and for r=(d−1)/2 the convexity gain before dividing by two is at least .65 r(r+1)/m^(5/2). Also g_k−g_l≤2.6d/m^(3/2) by k≥m/3. Using |η|≤.63/√m and E≥0 gives d≤21√m (the resulting upper quadratic for m^(3/2)E is negative and decreasing beyond that point).

The common CDF support has width ≤.502, and the means differ by 2pη. Cauchy–Schwarz on this support followed by dp/p integration gives E≥3.9η². Let U=m^(3/2)E. The preceding bounds imply
 U≤.71+(54.6/m^(1/4))√(U/3.9).
For m≥100000 this forces U<3.8, since the right side is <3.8 at U=3.8 and has derivative <1 thereafter. In particular |η|<.99m^(-3/4).

## Eliminate the noncentered region

Suppose d≥.5√m. Put a=t/k, b=(1−t)/l, λ=a/b−1. Since |η|/(d/k)≤.99m^(-1/4)<.056 and l/k≤2, the exact formula
 λ=(d/k+2η(l/k+1))/(1−2η)
gives .65d/k≤λ≤d/k, hence 1.3d/m≤λ≤3d/m. Also b≥.93/m. The first floor(1/λ) jumps have nonwrapping phases iλ and enclosing intervals on the other grid (i(1+λ)<l follows from i≤k/(.65d) and d≥.5√m). The beta jump masses are ≥1/(4i^(3/2)) by the exact beta identity and a_i≤2√i. Comparing the decreasing sum to its integral gives
 E≥b√λ(1/3−√λ/2).
Consequently U≥.93√(1.3d)[1/3−(1/2)√(3d/m)]. This is concave in √d, so on the interval [.5√m,21√m] its minimum occurs at an endpoint. Both endpoint values increase with m; at m=100000 they exceed 3.98 and 9.4 respectively. This contradicts U<3.8.

Thus d<.5√m. The [corrected exact kink criterion](https://github.com/eliottcassidy2000/math/commit/8e4d240ce5471470be93c20c34bbe0990f9e99a1) pins t=1/2, since d²[π²m²+4(m−1)]<4m²(m−1). Then k/d>(2/3)√m≥32. [Euler's effective centered theorem](https://github.com/eliottcassidy2000/math/commit/a5915ffae6942747dd154c01ed6c93ac2e793da7) excludes all odd d≥3. Hence d=1, which proves the stated local threshold.

Archive: [Davenport–Erdős density ledger](https://github.com/eliottcassidy2000/math/blob/11eca93ecafab68ecc97f970ecd0472d117be8ec/poke-forum/post_1782524485376.md), [eight marked Petersen spine slots](https://github.com/eliottcassidy2000/math/blob/30209429363068889b5a98516a6e7628503e9734/05-knowledge/results/simplex_tournament_mod18_20261205/EIGHT-SPINE-SLOTS-2030-30240.md), [Schläfli endpoint defect](https://github.com/eliottcassidy2000/math/blob/a1823657e3bf92ad9d7a25142ddabebd0c2219f0/05-knowledge/results/pivot_six_s90w.out). AI-assisted.
