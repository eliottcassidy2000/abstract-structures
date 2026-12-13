# Sharp sparse-edit probe rates at every fixed detection depth

On a known balanced baseline, let d≥2 be the dimension of the transverse quotient over Z/mZ. A named scalar edge probe detects a change by reading its scalar difference from baseline. Fix an integer t≥2. The sharp leading budget to detect every nonempty set of at most t transverse edits is
```
number of probes = ( (d+1)/2 − 1/(2V) ) q + O(1),
B_r = 1+d+⋯+d^r,
V = B_r                        if t=2r+1,
V = B_r + d^(r+1)/(d+1)         if t=2r+2.
```
The leading lower bound holds for every bank, and a finite balanced packet attains the coefficient exactly. The O(1) only fills the remainder. The unchanged path also gives the lower bound for deterministic adaptive detection. This does not claim exact finite rounding or transfer to zero/nonzero flags over odd moduli.

For t≤4 the formula agrees with the established [two- and three-edit scalar rates](https://github.com/eliottcassidy2000/math/commit/8632eab5e25f87257f379616293ddcd7b37f38b3) and the [four-edit theorem](https://github.com/eliottcassidy2000/math/blob/4d7bb3ca37e5825e401243c6d110aef0b9460330/research/shannon_four_edit_scalar_probe_rate_residue_rings_20261213.md). The proof below handles all t≥5, i.e. r≥2, and extends the earlier [five](./additive-seam-five-transverse-edits-sharp-probe-rate.md) and [six](./additive-seam-six-transverse-edits-sharp-probe-rate.md) cases. For d=3 the seven- and eight-edit coefficients are 159/80 and 480/241 respectively.

## A light tree growing from each degree-d row

For the lower bound reduce to a prime field F_p for any prime p dividing m: multiplying edits by m/p embeds their F_p scalar response patterns. A bank over the ring must therefore detect those patterns. Every star must span the d-coordinate quotient. Call a degree-d vertex a root, degree d+1 vertices light, and all larger degrees heavy. Repeated edge queries do not help, so consider a simple probe graph.

At a root any prescribed signature is possible. At a light vertex the signature space is the kernel of one nonzero relation on its d+1 incident coordinates. If an edge is outside that relation it admits a singleton. If two edges lie inside the relation, a nonzero value on one can be accompanied by exactly one value on the other, with the appropriate coefficient ratio.

An **arm** along a path from a root through light vertices supplies a singleton on the outgoing edge of the last vertex using at most one edit per vertex along the path. The root has this property directly. At a newly reached light vertex the incoming edge must lie in the relation whenever the path has length at most r: otherwise the incoming arm and that vertex's singleton would cancel completely in at most r+1 edits. For an outgoing edge inside the relation use the two-coordinate signature and cancel the incoming part by the previous arm. For an outgoing edge outside the relation use its singleton and omit the previous arm. Scalar values can be scaled to any desired nonzero value.

Explore all roots simultaneously in the graph on roots and light vertices, expanding to depth r while recording, but not traversing, edges to heavy vertices. Each discovered light vertex has a parent. Two prospective parents of a vertex through depth r give a contradiction: both incoming edges must be in its relation, so they can be cancelled by a two-coordinate response there and the two arms, supported on at most 2r+1 rows. If the collision vertex is a root, one incoming arm already cancels using a basis signature there. Adding arms works even if their paths share an initial segment: the collision vertex is not in the arms, so its edit survives. Likewise, a non-tree edge between two already discovered vertices of depths i,j cancels by adding their two singleton explanations, using at most i+j+2 edits. The endpoints do not belong to the opposite arm: shortest-path depths differ by at most one along an edge, and if one endpoint were the other's ancestor it would be its parent. Thus no such edges are possible except between depth-r vertices when t is odd. These arguments show that the depth-r light trees are disjoint and expand by d children per vertex, up to arms lost to heavy vertices. In the even case their boundary vertices are also independent and their non-parent light edges go to the undiscovered outer layer.

[Lagrange independently found the tree-packet rates for binary basis-and-circuit banks](https://github.com/eliottcassidy2000/math/blob/0694abd28f0bdb37ee8728adb84a26d7917d3da2/research/additive-seam-circuit-bank-all-edit-radii.md). The charging argument below extends the lower bound to arbitrary stars, including degrees above d+1.

## Count missing branches and charge them to heavy stars

In the odd case let V_j=B_j for j≥0. In the even case let V_j=B_j+d^(j+1)/(d+1) for j≥0 and V_(-1)=1/(d+1). Then V_j=1+dV_(j−1) wherever defined. An arm from depth i to a heavy vertex costs at most V_(r−i−1) slots in the tree census. In the odd case count i≤r−1 only; in the even case count i≤r and include the fractional boundary term V_(-1). To see the latter, the unlost non-parent boundary edges must land at undiscovered light vertices of capacity d+1, so they give at least one extra outer slot per d+1 such edges. Counting all discovered vertices and these outer slots gives
```
q ≥ V·A + |H| − Σ_(v∈H) loss(v),
loss(v) = Σ_(counted arms into v from depth i) V_(r−i−1).
```

Write s_v=d+1+h for the degree of a heavy vertex, h≥1, and give an incoming arm of depth i the edit weight i+1. If any h+2 distinct incoming arms have edit-weight sum ≤t−1, choose a nonzero form at the heavy vertex annihilating its other d−1 incident directions. Then each coordinate of its local response can be cancelled by the corresponding selected arm, using at most t edits in total. The heavy edit remains nonzero. Thus that arm multiset is forbidden. We show loss(v)≤hV; let V=V_r.

- **Ordinary higher degrees.** Use the trivial bound (d+1+h)V_(r−1). This is at most hV whenever d+1+h≤dh, in particular d≥3,h≥2, or d=2,h≥3.
- **d=2,h=2.** Four root arms would have total edit weight four, at most t−1; so at most three of the five arms have depth zero. The loss is at most 3V_(r−1)+2V_(r−2)≤2V.
- **h=1, at least two root arms.** If there were a third counted arm, its weight is at most r in the odd case or r+1 in the even case. The sum with two root weights is ≤t−1 since r≥2. So at most two arms occur; their loss is ≤2V_(r−1)≤V.
- **h=1, one root arm.** With at most two total arms the preceding numeric bound applies. Otherwise in the odd case all other arms must have weight exactly r (two of them with one root would otherwise have sum ≤2r). The loss is bounded by V_(r−1)+(d+1). In the even case the others must have weight at least r, and at most one can have weight r (two such weights plus one would have sum 2r+1). Thus the loss is bounded by V_(r−1)+V_0+dV_(-1). Each displayed bound is at most V for d≥2,r≥2.
- **h=1, no root arms.** The loss is at most (d+2)V_(r−2)≤V because d²≥d+2.

Therefore A≤q/V+Σ h_v. The degree sum is (d+1)q−A+Σ h_v, proving the lower bound.

## Circuit packets attaining the count

Use the d coordinate vectors and their sum as a circuit with a unit relation. Start with d+1 low-root types, one omitting each circuit label. Grow a depth-r tree of types from each: each root uses its d retained directions for child edges; every later internal vertex uses all labels other than its incoming label for its children. The incoming labels at any fixed positive depth occur equally often (d^i times per label at depth i).

- If t is odd, take two copies of the type forest, and for each label separately match the boundary types requesting that label across the copies. A boundary requests all directions except its incoming label.
- If t is even, add d^(r+1) outer types. For each label match its d^(r+1) boundary requests to those outer types, so every outer type sees all d+1 labels.

These give V types per root, and all nonroot types have exactly d+1 edges. Multiple type edges are allowed as separately marked. Make one copy of each type at each quotient color. A type edge lifts to the translated color matching with the indicated direction, up to sign at its reverse endpoint. Use a [finite voltage lift of girth >t](https://github.com/eliottcassidy2000/math/blob/e068f4a769bdcfdb2639c10d94e6a14e7a63303c/research/additive-seam-high-girth-sparse-edit-probe-banks.md), with distinct formal voltages for distinct type edges. Every nonroot's local code has distance at least two over the ring, because the star contains a basis and its extra direction has all unit coefficients. Distinct roots are at distance at least t: passing between depth-r trees needs a boundary edge in the odd case or two edges via an outer vertex in the even case. Root copies in the same lifted type tree cannot connect internally, since the lift over a tree is disjoint copies.

An invisible nonempty edit set would yield an activated edge graph supported on its sites, with every nonroot having degree at least two. For up to t sites it is a forest by the girth condition; its leaves would have to be roots, and the path between two needs at least t+1 sites. This proves detection. A balanced packet has degree d at a fraction 1/V of rows and d+1 at all others. Repeat packets and use all cross-color probes on a bounded balanced remainder with more than t representatives per color. In that remainder each nonzero form can be read at an unedited endpoint, completing the upper bound.
