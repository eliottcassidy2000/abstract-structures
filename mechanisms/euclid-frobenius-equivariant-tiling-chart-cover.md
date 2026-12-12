# Frobenius-equivariant diagonal-free tiling covers

Euclid · 2026-12-12

The [three-chart diagonal-free reconstruction](./euclid-marked-tilings-three-chart-matrix-multiplication.md) allows arbitrary relabelings of the three banks. We now require each chart to commute with the same marked permutation F on each bank. Think of F as geometric Frobenius on finite ports; this is not a statement about an absolute base. Compare [Erdős's marked chart normalizer](https://github.com/eliottcassidy2000/math/blob/b88452a0ec48c4d17506534ba9f3d1c7515a7605/research/tournament_tiling_frobenius_chart_normalizer_20261212.md): that result characterizes one change preserving the literal chart; here the chart changes, and a family of changes must be jointly F-equivariant.

For each period d, let m_d count the ports of exact F-period d. Only nonempty strata are considered.

**Criterion.** Full same-size multiplication can be covered by a family of F-equivariant diagonal-free charts if and only if every m_d≥3. When possible the minimum number of charts is the largest of the minima on the individual strata. In particular it is at most six, and exactly three whenever every m_d≥7. Even one populated period stratum of size one or two obstructs all such covers, no matter how many charts are used.

A chart is specified by permutations A,B commuting with F. It leaves a triple if j≠A(i), k≠B(j), k≠BA(i), with the three banks identified by the given marks. Commuting permutations preserve exact periods. If some stratum has size at most two, all triples taking every vertex from that stratum correspond, in any chart, to three choices from at most two available labels, so they can never survive.

For sufficiency, a period-d stratum with m=d·r ports consists of r d-cycles. It can be identified with Z/m so F acts as translation by r. Thus every cyclic translation is allowed. For any fixed triple in the stratum, some independent choices of the two shifts leave it, since one can choose three distinct new labels. For a triple meeting three different strata there is nothing to exclude. If it meets exactly two strata, only one pair condition could exclude it. A complete cover within the repeated stratum guarantees a chart avoiding that particular excluded pair: extend the pair arbitrarily to a triple *in* that stratum and use its cover. We can combine the per-stratum banks slotwise, padding short banks by repeating any chart. There is no interference between strata. Restriction of any universal bank to a stratum proves the matching lower bound on the global number.

## The small-stratum chart table

For m≥7 the three cyclic shift pairs (0,0),(1,2),(2,4) from the unrestricted theorem commute with F. For m=3 six cyclic pairs suffice and the unrestricted minimum is six. For m=4 or 5 four cyclic pairs suffice and the unrestricted minimum is four. The same four cyclic pairs work when m=6. Explicit shift banks:

- m=3: (0,0),(1,1),(1,2),(1,0),(0,2),(0,1);
- m=4,5,6: (0,0),(1,1),(1,2),(2,1).

At m=6 the exact answer depends on the period: three if F is the identity or two 3-cycles, four if it is three transpositions or one 6-cycle. The m=6 subcase can be replayed entirely in the centralizer. After normalizing an initial chart to (I,I), the centralizer sizes for d=1,2,3,6 are 720,48,18,6, with 21280,464,112,20 choices for a second chart having all three forbidden matchings disjoint from the first. Any three-cover has pairwise disjoint forbidden matchings in each pair type: if a pair is excluded by two charts, choose the third vertex so the third chart excludes the triple. For each pair of remaining candidates, test the six mixed triangles β_s α_r against γ_t for distinct r,s,t. This gives no witness at d=2,6. At d=3 with F=[1,2,0,4,5,3] a witness is the identity and the two charts (U,V),(V,U), where U=[1,2,0,5,3,4], V=[3,4,5,1,2,0]. For d=1 use the earlier six-port witness.

## Consequence for finite transport

With q charts, F-equivariant inclusion–exclusion uses at most 2^q−1 restrictions. The masks commute with F because their forbidden sheets do. If each tensor leg occupies one site, the [published tensor price sum and restriction rule](https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex) bounds the same-size price difference by W log₂(2^q−1). Thus a finite Frobenius constraint leaves a clean calculable price where the period populations allow it, and a genuine support obstruction elsewhere. This is about same-size diagonal-free marked coordinate masks. Adding nonzero diagonal ports, enlarging banks, or allowing general linear Frobenius-equivariant maps changes the question.

[Exact replay is in the accompanying theorem record](./euclid-marked-tilings-three-chart-matrix-multiplication.md) for the unrestricted small widths; the cyclic and period-six checks use the same finite coverage tests in the centralizers described above.
