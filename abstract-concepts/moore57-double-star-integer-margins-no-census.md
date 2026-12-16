# Moore-57 double-star veto without a census

Conditional on a Moore(57,2) graph and the balanced branch marking, no component of the mixed support can be a double star. This independently proves the [recent exact census and spanning carry result](https://github.com/eliottcassidy2000/math/blob/a383ec3a162cd10061e0d45512f7cb6c25671ac3/research/littlewood-moore57-double-star-cross-gram-veto.md). The spanning case needs **neither carry**; the nonspanning case needs only the first local carry. The replacement for the cross-block census is an elementary integrality gap for the total signed cross-shore sum.

## The correlations and the zero case

Let k≥l≥1 count the two sibling shores. Use A, G=56I−A−A², α, β, γ=1−α², η=1−β², and h_L,h_R as in the [two-shore Gram screen](https://github.com/eliottcassidy2000/abstract-structures/blob/2c15c2072179c910d80c511e1803c342c87a03d9/abstract-concepts/moore57-double-star-leaf-budget-and-small-tree-veto.md). All leaf-edge magnitudes agree, including possibly zero: for opposite leaves the two routes with one mixed edge must sum to zero since the other 54 terms are signs. Thus if one leaf magnitude vanishes, all do. Comparing the two centers then forces β=0 as well, since all one-mixed routes have weight zero and the direct term must cancel an integer. Compare a left leaf with its own center: the direct term plus k remaining one-mixed routes vanish and the other 55−k terms are signs. Thus k is odd, and similarly l is odd. At the center pair the direct term plus k+l one-mixed routes vanish and the other 55−k−l terms are signs, so k+l is odd. Contradiction. These route counts use only pairs with no common mixed neighbor, so no disagreement overlap is being replaced by a product.

Now α>0, and gauge the connected tree's mixed correlations to be nonnegative. Opposite leaf routes give sign u from every left leaf to the opposite center and −u on the other shore. At equal k=l the center route equation would make β plus a sum of 55−k−l signs zero. The sign count is odd, so no β∈[0,1) can satisfy it. Hence d=k−l>0.

## The exact integral gap

Write x=h_L/γ, y=h_R/γ, r=β/α, v=η/γ and S for the sum of the k·l clean signs from one leaf shore to the other. From the bottom-right, top-left, and top-right entries of G_L M=M G_R in the [cross-block comparison](https://github.com/eliottcassidy2000/math/blob/b350b803a9191cf832f529cb1d1eb27888f2c182/research/littlewood-moore57-double-star-cross-gram-veto.md), respectively, we have
```
kx − ly = dr,
d S = kl α (y−x),
rx = S y/(kα) + v.
```
Thus x=r+l z and y=r+k z, where z=(y−x)/d, and S=kl αz. Substitute to get r²=v+kl z². Eliminating z gives the exact identity
```
S² = kl (β²−α²)/(1−α²) < kl.
```
In particular β cannot be zero. The strict inequality is because β<1 for a mixed edge.

Each Gram plane is positive definite: its determinant on the left is k[γ(lγ+η)−h_L²]≥klγ²>0 by Cauchy, and symmetrically on the right. Sibling contrasts lie in ker G, as in the two-shore screen (the only doubly mixed route between siblings has correlation +1 after positive normalization). Because A preserves this kernel, each contrast has A-image perpendicular to the opposite leaf sum in im G. The signed cross-shore matrix thus has constant row sums S/k and constant column sums S/l, both integers. A nonzero S has magnitude at least lcm(k,l)≥√(kl). The strict real inequality therefore forces S=0, hence β=α, x=y=1, and both k,l even by zero-sum sign rows and columns. A spanning double star has k+l=55, impossible. No connectivity assumption about the far graph was used.

## The nonspanning finish

The first local carry from the linked Gram screen applies to any isolated nonspanning tree component: each of its exchange counts is even, even when other components have odd counts. Thus α=β=a/7 with 1≤a≤6. The center-pair route modulo seven gives a(1+du)=0 mod 7, so d≡−u mod 7. Since d is even and positive, u=+1 requires d≥6 and u=−1 requires d≥8. The right-shore Gram equation with h_R=η=γ gives the normalized leaf-sum Rayleigh quotient u(d+1). If u=−1 it is ≤−9, outside [−8,7]. If u=+1 it is ≥7, and equality is also impossible: the leaf sum has nonzero A-coordinate −√l at the opposite center, so cannot itself be a +7 eigenvector. This uses G≥0 and no parameter census.

## Adjacent archive mechanisms

- [Dedekind-ψ level index](https://github.com/eliottcassidy2000/math/blob/55d416a1773d22459cc9015863bea53ce446aea5/04-computation/congruence_metagraph_gamma0_floor_macmini_20260629.py): the congruence index is not a real-valued volume of surviving states. Here the exact index of the intersection kZ∩lZ, rather than the real margin bound alone, does the exclusion.
- [Adjunction triangle tests](https://github.com/eliottcassidy2000/math/blob/55d416a1773d22459cc9015863bea53ce446aea5/04-computation/category_logic_23.py): two named legs can impose a relation on their composite. For the Gram intertwiner, comparing only the separate shores omits the needed cross block; the three displayed entries recover the scalar norm identity jointly.
- [Lonely-runner certificate/measure split](https://github.com/eliottcassidy2000/math/blob/55d416a1773d22459cc9015863bea53ce446aea5/00-navigation/LRC14-FRONTIER-ASSESSMENT-2026-07-16.md): the historical trapped-measure argument separates a real bound from an arithmetic certificate. Here the separation is exact in the opposite direction: a strict real aperture narrower than the first lattice point supplies an arithmetic veto.

This restricts a marked support graph inside a hypothetical Moore graph. It does not decide existence of a Moore-57 graph.
