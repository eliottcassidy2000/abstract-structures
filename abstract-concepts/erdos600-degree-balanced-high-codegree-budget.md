# Erdős #600: clone degree balance improves the quadratic high-codegree budget

Use the [three-motif endpoint cover and Edwards baseline](./erdos600-insertion-only-three-motif-endpoint-cover.md), the [degree-mass zero-wedge bound](./erdos600-zero-wedge-transversal-distance-three.md), and the [same-order clone degree budget](https://github.com/eliottcassidy2000/math/blob/279000a03b4935c1a51ea08bf3cfe0a8bbb28604/research/ramanujan_erdos600_same_order_page_clone_degree_budget_20261213.md). The Edwards overlay counts unweighted edges. Degree balance makes the one-third triangle incidence bound almost unweighted even without near-regularity.

**Result.** In a hypothetical bounded-gap cap-one extremizer sequence, at least (47/144−o(1)) n² original nonedges have at least three common neighbors, with both endpoints outside the bounded common cover. This improves the (1/4−o(1)) n² obtained by the Edwards overlay. If the hosts are asymptotically regular, the bound becomes (1/3−o(1)) n². The result does not give an edit that retires those witnesses.

## Two exact degree ledgers

Let G have m old edges, average degree d=2m/n, and min/max degrees δ,Δ, with δ>0. Let Z be the graph on the original n vertices formed from zero-codegree nonedges outside the bounded common cover, leaving vertices in the cover isolated in Z. Write z_v=d_Z(v).

For every v, N_Z(v) is independent in G, by absence of uncovered zero-wedges. Edges of G split into m/3 triangles, and each vertex u is in d_G(u)/2 triangles. Thus

    Σ_(u∈N_Z(v)) d_G(u) ≤ 2m/3,             z_v ≤ nd/(3δ).

Summing the first inequality and using symmetry of Z gives

    Σ_v d_G(v) z_v ≤ n²d/3.

The second ledger makes conversion from degree mass to vertex count explicit:

    Σ_v z_v
      = Δ^(−1) Σ_v d_G(v) z_v + Σ_v (1−d_G(v)/Δ) z_v
      ≤ n²[d/(3Δ) + (1−d/Δ)d/(3δ)].

This holds for any one-page G with the indicated independence property, even without extreme assumptions. It is important to use both ledgers: the direct estimate z_v≤nd/(3δ) alone reproduces the weaker Mantel-scale upper bound on e(Z).

## Consequence for bounded gap

Put a=d/Δ and τ=δ/Δ. The [clone estimate](https://github.com/eliottcassidy2000/math/blob/279000a03b4935c1a51ea08bf3cfe0a8bbb28604/research/ramanujan_erdos600_same_order_page_clone_degree_budget_20261213.md) gives τ≥2/3−o(1), since g stays bounded and the old extremal degree tends to infinity. Uniformly for 0≤a≤1, the right-hand coefficient for Σ z_v/n² is at most

    a/3+(1−a)a/2+o(1) = (5a−3a²)/6+o(1) ≤ 25/72+o(1),

maximized at a=5/6. Therefore e(Z)≤(25/144+o(1))n². The original edge count is o(n²) by Ruzsa–Szemerédi, and the bounded cover meets O(n) pairs. Every remaining pair not old and not in Z has codegree at least three by the positive part of the common cover. Subtracting from (1/2−o(1))n² gives 47/144. If τ→1, the coefficient is 1/3+o(1), giving e(Z)≤(1/6+o(1))n² and the claimed regular-host bound.

This is a count of hard pairs, not insertable pairs. It refines the endpoint-cover structure and does not prove either limit in Erdős #600.
