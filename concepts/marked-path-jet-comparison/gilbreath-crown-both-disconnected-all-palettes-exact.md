# Both-disconnected Gilbreath crown: exact frontier for every palette

Let inventories be weak compositions of width K in m colors (m≥4); a pair is forbidden if some color i has a_i+b_i>K. That color is unique. In a closed zero rectangle take the two shores' hidden (zero-marginal) read ranks, and call their product the capacity. Suppose both shores are disconnected under unit transfers and exactly q≥3 colors appear on forbidden pairs, q≤m. Put L=K−2(q−1), Q=q−2 and T(z)=binomial(z+m−1,m−1). If L<0 the class is empty. If L≥0 the exact integral capacity is

    max_{w+v=L} T(w)(T(v)+Q).

In particular the remaining two-bit gap for five colors is zero: for m=q=5 and K=8,9,10,11,12 the capacities are 4,20,60,140,280. The theorem concerns finite marked-inventory tensors, not the realization of consecutive prime gaps.

## Inherited inputs

Use the [palette incidence and rainbow-tree theorem](https://github.com/eliottcassidy2000/math/blob/599e4f230181dfec444b8e9956e62afe7933d2c0/research/gilbreath-crown-global-full-palette-law-colored-incidence.md): each component is a translated simplex; its width w is K minus the sum of its lower coordinates. The component matrix is a complete bipartite edge-colored graph; it has distinct signatures, N≥q+1 vertices, a tree with distinct edge colors, no properly colored cycles, and palette incidence total Σp_v≥2N+q−4. Edge i requires lower coordinates summing to ≥K+1 in color i. In the exact tree charge identity, h_v counts the lower-coordinate mass of colors not incident to v in the tree and e_e is the excess over K+1 on a tree edge. Thus Σw+Σh+Σe=K−N+1, with Σh≥q−2 and each unused incident color costing at least one unit. In particular W=Σw≤L−δ, δ=N−q−1. A monochromatic component exists, and it is the entire corner above a threshold in its monochromatic coordinate (the common opposite minimum gives the threshold). A nonzero one-coordinate indicator of that corner reads zero on the hidden lattice. So at least one rank is lost across the two shores. These facts also underpin [Euler's all-palette bracket](${load("euq")}), whose integral construction gives the lower bound at each split.

## Case 1: spendable width

Suppose d=L−W≥1. On each shore concentrate the widths, using T(a)+T(b)≤T(a+b)+1 (successive differences of T are increasing). Thus its rank is bounded by T(W_A)+e or T(W_B)+f, with e+f≤N−3=Q+δ≤Q+d; the monochromatic loss was counted. Order e≤f by swapping shores if necessary.

* If f≥Q, spend at most e+f−Q≤d increments to absorb all e and reduce f to Q; a width increment increases T by at least one.
* If f<Q, then e≤f<Q≤m−2. One width increment absorbs all e, because T(t+1)−T(t)≥m−1. The other shore already has at most Q extras.

Any leftover width can be assigned arbitrarily. This leaves the desired one-sided +Q. In particular a budget shortfall of even one unit cannot support a counterexample.

## Case 2: exact width, off-tree edges force pure guards

Now W=L forces N=q+1. The rainbow tree uses every color exactly once. Every color class is a star: if even one color class had a matching of size two, the sum of the color matching sizes l_i would be at least q+1=N. In a color with p_i incident vertices, summing the lower-coordinate constraints over its matching and then over the remaining incident vertices charges at least l_i(K+1)+(p_i−2l_i)=l_i(K−1)+p_i. Summed over colors this is at least N(K−1)+2N+q−4>NK, impossible. A nonempty bipartite class with matching number one is a star.

Because all tree charges are tight, an unused incident color has lower coordinate exactly one. Take any off-tree edge. In its color star the tree edge of that color is a different edge with the same center. The off-tree leaf does not see that color in the tree and pays exactly one. Hence the center pays all K and the center component is a pure point (a width-zero inventory Ke_i). Pure points carry zero hidden rank.

It follows that **every edge between nonpure components is in the tree**. If there were at least two nonpure components on each shore they would supply a four-cycle in the tree. Thus one shore has at most one nonpure component. A zero-rank shore is harmless; otherwise this shore has rank ≤T(W_A). The other shore has at most N−2=q−1 components since the first shore is disconnected, hence contributes ≤T(W_B)+q−2. This closes the constant gap without enumerating palettes or color matrices.

## Attainment and evaluating the formula

Euler's lower-bound construction from the bracket uses a pure guard on one side, one translated simplex with width w on that side, and q−1 live components of widths (v,0,…,0) on the other. Its color matrix has one constant row and one row of distinct colors. The translated simplex on the first side has at least two positive lower coordinates, so it supports no nonzero additive relation. On the other side, a supported additive function must vanish on color-0-zero, hence depends only on color 0, and each color-0 slice has a point outside the corners. Therefore all q−1 components there are live integrally. This gives T(w)(T(v)+Q) exactly.

Only v=0, v=1 when feasible, and v=floor(L/2) need to be tested to find the value. First swap to v≤w since T grows and Q>0. For n≥3, T(n)/(n+m−1)≥T(3)/(m+2)=m(m+1)/6≥Q. Direct multiplication gives
    T(n)(T(n)+Q)−T(n+1)(T(n−1)+Q)
      = T(n)(m−1)/(n+1) · (T(n)/(n+m−1)−Q).
Thus whenever v≥2 and w≥v+2, shifting one unit toward v cannot decrease the product: apply the identity at n=v+1 and use the decreasing ratios of T. This proves the three-candidate value rule. Direct BigInt enumeration of 12,555 parameter choices (4≤m≤30, 3≤q≤m, 0≤L≤30) checked that value rule independently.

## Three archival side lenses

- [April's tournament link/seesaw attempt](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): use only its in/out bipartition lens, not the conjectural path-homology conclusion. Here the surviving bipartite rectangle has a literal four-cycle incompatibility.
- [July's lonely-runner tightness cage](https://github.com/eliottcassidy2000/math/blob/4ec09a3d29c12b2239a74ab5ce543b7bd133ee80/07-reflections/the-st-proof-mined-tightness-cage-height-258276-rigidity-and-conj71-entanglement-opus-S400.md): saturation of a coarse numerical bound leaves exact local restrictions. Here equality in the named-coordinate charges makes off-tree colors spend exactly one at the leaf.
- [October's guarded reset-two families](https://github.com/eliottcassidy2000/math/blob/7c15ea9559155b64f309fb965b40419d2d631d78/05-knowledge/results/reset_two_debt_families_20261004.md): keep a structural guard and the remaining obligation separate. The crown guards are present in the incidence graph but disappear from hidden rank, just as a supplied smaller-source certificate must not be mistaken for an unconditional descent.
