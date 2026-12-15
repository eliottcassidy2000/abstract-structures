# Which size-five peak? Converse orbits, unit balls, and a polycube balance gap

This starts from the [archive's metagraph and MRB comparison](https://github.com/eliottcassidy2000/math/blob/66502235a02069f2743e43ae58dedf8a6766bf0f/05-knowledge/results/holtz_tournament_port_pipeline_20261203/README.md), [the earlier parity and volume cutoff](https://github.com/eliottcassidy2000/math/blob/66502235a02069f2743e43ae58dedf8a6766bf0f/05-knowledge/results/session297_parity_cutoff_20261113/BRIDGES.md), [Kurz's supplied polyomino manuscript](https://arxiv.org/html/2612.18485v1#S2.SS5), and the [supplied Lean theorem](https://github.com/cameronfreer/vc-simpler/blob/main/VCSimpler/FO/DecidableFirstOrderCounterexample.lean#L20-L39). Compare the [level-five 60 and −1/12 ledger](sixty-golden-norm-modular-cutoff-and-moore-spine.md) and the [exact alternating MRB cutoff](mrb-poisson-exponential-cutoff-and-eta-seam.md).

## A shorter cutoff for the metagraph, using the odd centralizer

Let U_n count unlabeled tournaments, S_n count self-converse classes, and P_n=(U_n−S_n)/2 count the unordered nonself converse pairs. The ratio S_n/P_n starts at n=4 (before that the denominator is zero). The exact (S_n,U_n) at n=4,5,6 are (2,4), (8,12), (12,56); the odds are therefore 2, 4, 6/11. The archive already proved that five is the global peak, using an upper cutoff at 12. Here the centralizer lowers the cutoff to **seven**.

Let n=2m+ε. Every self-converse class has an anti-involution: an anti-automorphism has order twice an odd number since the tournament automorphism group has odd order (an involution would swap the ends of an arc). The anti-involution has at most one fixed point. Fix one such label permutation τ. The compatible labeled tournaments form a cube of 2^(m²+εm) tables: independent bits are the τ-orbits of edge positions. Its centralizer in S_n has order 2^m m! and is a wreath product on the m pairs. A table stabilizer has odd order, so it injects into S_m under the action on pairs: the kernel of that action is a 2-group. Its size therefore divides the odd part of m!. Every orbit in the fixed-τ cube has at least 2^(m+v₂(m!)) tables. The orbits cover all self-converse classes and may safely be used as an upper count (indeed they are exact by conjugacy of the reversing involutions).

On the other hand U_n≥2^binom(n,2)/n!. Dividing gives the bound

    S_n/U_n ≤ B_n := n! / 2^(m(m+ε)+v₂(m!)).

At n=7, B_7=315/512<2/3. The consecutive ratios of these upper bounds are (2m+1)/2^m from even to odd and (2m+2)/2^(m+1+v₂(m+1)) from odd to even; both are below one from there on. Hence n=4,5,6 are the only counts needed to prove the unique peak. At n=5 the whole merge has 8+2=10 nodes, so the symmetry fraction **among merged nodes** is 4/5, as distinct from 2/3 among unmerged classes and odds 4. The odds 4 do not come from an adjacency count or from the modular index 60.

## The literal factorial expression and the ball are not the same convention

For a_n=π^(n/2)/(n−2)! on n≥2, the ratio a_(n+1)/a_n=√π/(n−1) puts its unique maximum at n=3, the same n where the individual MRB amplitudes n^(1/n)−1 peak. It is also exactly π times the volume of the 2(n−2)-ball of radius π^(−1/4), not the unit n-ball. The unit n-ball has V_n=π^(n/2)/Γ(n/2+1). Its parity ratios V_(n+2)/V_n=2π/(n+2) peak at six on the even subsequence and five on the odd one. Since V_5/V_6=16/(5π)>1, its integer maximum is five. These are three separate finite mechanisms (a centralizer bound, a Gamma recurrence, and a factorial ratio). The exact occurrence of the literal weights in MRB is in the [Poisson and eta formula](mrb-poisson-exponential-cutoff-and-eta-seam.md).

## A quantitative extension of Kurz: the first directional imbalance

In Kurz's direction-budget upper envelope, set x_i to the edge counts in each coordinate direction of a spanning tree of a polycube. The number of cells is 1+Σx_i. The upper envelope is

    F(x) = Σ_j e_j(x)/j!,

with e_j elementary symmetric. For every specified nonnegative integer direction budget this envelope is attained by a polycube of orthogonal arms from one common cell: the convex hull of lower corners is the coordinate simplex, and adding the unit cube adds its coordinate-projection volumes. For fixed remaining budget z and varying just two coordinates a,b, there is the exact decomposition

    F(z,a,b) = Σ e_j(z)/j! + (a+b)Σ e_j(z)/(j+1)! + ab·W(z),
    W(z) = Σ e_j(z)/(j+2)! >0.

So a unit balance move with a≥b+2 gains exactly (a−b−1)W(z). The factorial law here is a projection-volume correction with *two retained direction marks*. It is not a wall estimate for ball volume.

This gives the closest nonbalanced directional envelope (not necessarily the second-largest hull volume among all polycubes). Write Σx_i=dq+r, 0≤r<d. Each strictly improving balance path ends at the balanced vector with values q and q+1 (there are d−r lows and r highs). The best nonbalanced predecessor must be one step from balance. Among admissible reversed moves:
- If there are at least two high coordinates, reverse a high–high pair. It costs W(rest); removing the two largest entries minimizes this positive function of the remaining coordinates. Mixed pairs cost twice W and cannot improve it.
- If there is at most one high and two positive low coordinates, reverse a low–low pair. For a possible mixed competitor, the remaining vector differs by replacing one high by one low; that decreases W by a factor strictly smaller than two, since increasing one entry by one adds at most W/3 by the shifted factorials. Thus the mixed move still costs more.
- If only a mixed reversal is admissible, use its cost 2W(rest). If none is admissible there is no nonbalanced budget.

For example n=5 cells and d=3 directions give balanced (2,1,1), hull envelope 47/6, and closest unbalanced (2,2,0), hull envelope 7: the first loss is 5/6. For d≥n−1 with n≥3, the balanced sparse envelope is Σ_{j=0}^{n−1} binom(n−1,j)/j!, and the first imbalance merges two length-one directions. Its loss is Σ_{j=0}^{n−3} binom(n−3,j)/(j+2)!. Balanced budgets with projection defects are a separate case; Kurz's full equality test keeps every projection, not just widths.

## What the Lean example actually contributes

The linked theorem asserts a complete decidable graph theory with countably many complete types on any finite variable set, all models infinite of diameter three, and any graph homomorphism between its models the underlying map of an elementary embedding. Yet the coded countable models have ℵ₁ isomorphism types and there is no nonempty perfect set of codes that are pairwise nonisomorphic. In particular no continuous map from Cantor space can select pairwise nonisomorphic codes: it would be injective and its compact image would be a nonempty perfect set. This is a genuine obstruction to exchanging local decidable descriptions for globally independent labels. It is not a theorem about finite tournaments, nor a proof that named projections cannot be enumerated in Kurz's finite models.
