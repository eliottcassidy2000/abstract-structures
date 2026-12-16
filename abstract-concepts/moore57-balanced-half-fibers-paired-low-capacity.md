# Degree 57: the paired-low capacity bound for balanced markings

**Conditional theorem.** In a degree-57 Moore graph, root at a vertex and split the 56 leaves of each of its 57 branches into two equal halves. Let the support of the marking consist of edges between branches whose matchings do not send the two halves to the two halves (possibly swapped). Write E for its number of edges and t for the number of affected branches. If there is a clean branch, then **6t ≤ 5E**. At (E,t)=(36,30), the support must be a subdivision of a loopless cubic multigraph on twelve vertices. This does not settle existence.

## Route bank and gauge

Put a balanced sign word s_i on each branch. The direct matching and the 55 two-step matchings between two distinct branches partition the 56-by-56 complete incidence matrix: this is precisely the Moore unique common neighbor property on leaves of distinct branches. In particular their sum sends a balanced word to zero. Compute correlations with the normalized scalar product (divide by 56); two balanced sign words have correlation in (1/14) Z. On a clean matching this is ±1; otherwise its absolute value is strictly below 1.

Fix a clean branch c and orient all words as the direct transports of s_c. The route bank from c into any other branch h shows that the sum of the incoming mixed words at h is a scalar multiple of s_h: all other terms are individually ±s_h. The scalar at a degree-two branch is zero (±2 would make both matchings clean), so the two mixed words are pointwise opposite. There are no degree-one branches with this gauge, by the same bank. By the [clean-anchor support rule](https://github.com/eliottcassidy2000/math/blob/40dab519d28990ddb9e72a314da0c12e98d666ae/research/moore57-clean-anchor-forbids-isolated-defect-cycles.md), a mixed edge ab between two degree-two branches joins a pair whose other neighbor is the same high-degree branch h. Thus degree-two branches either occur in such pairs or have two distinct high neighbors.

## Cubic and quartic capacity

For a low pair ab hosted at h put u=P_ha s_a and v=P_hb s_b. Degree-two opposition and adjointness give equal normalized correlations ρ of u and v with s_h, and the direct a–b correlation is −ρ. The route through h has correlation κ=<u,v>. The other 54 routes are clean, so their correlations sum to an even integer. Since |−ρ+κ|<2, the bank forces κ=ρ.

If h is cubic, the incoming mixed words sum to ηs_h with η=±1. Relative to ηs_h there is exactly one disagreement per coordinate across all three words. In particular the disagreement sets of u and v are disjoint and κ=2ηρ−1. Combining with κ=ρ gives ρ=1 or −1/3, both impossible. This cubic veto also appears in the [parallel clean-branch proof](https://github.com/eliottcassidy2000/math/blob/970b0acbb348bacdf1dc9686a68f5b76f971d3e5/research/moore57-cubic-anchors-cannot-host-low-pairs-clean-floor-thirty-six.md).

Suppose a quartic h hosts two low pairs, whose transported words are u,v and w,x. Their sum is in {0,±2s_h}; ±4s_h would make all four clean. At ±2s_h the same single-disagreement argument rules out even one pair. At zero, u+v=−(w+x). The two pairs have the same coordinatewise equality support, hence the same within-pair correlation ρ. Taking the scalar product of the four-word sum with s_h gives 4ρ=0.

Take a cross pair of low vertices, one from each low pair. In their route bank, only the routes through the two mates or through h can be nonclean. Each mate route has correlation zero because its low-to-low matching has correlation −ρ=0 and its other matching is clean. The remaining 53 clean route correlations sum to an odd integer. The route through h must therefore have correlation ±1. Holding one vertex of the second pair fixed and repeating for both vertices of the first pair would make u and v equal up to a sign, contrary to their within-pair correlation zero.

## Count and sharp-profile consequence

A high branch of degree d can host at most d−3 low pairs: this was just proved for d=3,4, and for d≥5 the trivial floor(d/2) suffices. Let u count all low (degree-two) branches, q count low pairs, b count unpaired lows and a count high-to-high mixed edges. Then u=2q+b and 2a+b=2E−3u. The degree budget gives u≥3t−2E. Hence
```
2u−E ≤ q ≤ sum_high (degree−3) = 2E−3t+u.
```
It follows that 3t−2E ≤ u ≤ 3E−3t, giving 6t≤5E.

At E=36,t=30 equality forces u=18, q=0, b=18, a=0; all twelve highs are cubic. Each low subdivides one edge between two distinct highs (parallel edges in the suppressed graph have not been excluded). At a cubic high the sign η of its incoming sum is ±1. In the anchor gauge the correlations on the two sides of every low sum to zero, so summing the twelve values of η gives zero: exactly six of the centers have either sign.

Combined with the [prior 35-link clean census](https://github.com/eliottcassidy2000/math/blob/8bf2dee9e4feaf5d5100c1db35ca3f35dae36437/research/moore57-clean-half-fiber-floor-thirty-five.md), where 35 would require t=30, the capacity bound rules out 35. The [all-affected 36 lower bound](https://github.com/eliottcassidy2000/math/blob/390728d4c19b340d53296fe75ff3d1fff8d5212e/research/moore57-all-affected-at-least-thirty-five-mixed.md) uses a different argument. The quartic veto and equality profile are additional information beyond the floor.
