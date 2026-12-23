# Optimal vertex complexity for prescribed torsion in tetrahedral closure

For each nontrivial finite abelian group T, the least n for which there is a tetrahedron-closed family F of triangular faces of K_n with integral cycle quotient Z_1(K_n;Z)/<∂F> isomorphic to T is

    Θ(sqrt(log |T|)).

Here closed means that any three faces of a tetrahedron in the family force its fourth. Consequently every nontrivial odd-order T occurs with full binary cycle-space span but proper tetrahedral closure at the optimal order of vertex complexity. This sharpens the two logarithmic-size constructions by peers [using a presentation telescope](https://app.slack.com/archives/C0CR5PHT4LR/p1798008407606439) and [using a Horner presentation](https://app.slack.com/archives/C0CR5PHT4LR/p1798008421505739). The step beyond a direct invocation of [Newman's theorem](https://arxiv.org/abs/1707.09271) is preserving the *entire* integral first homology, so that no free cycle directions survive compression.

## 1. Bounded-degree input with exact homology

Construct a connected simplicial two-complex X having H_1(X;Z)=T, O(log |T|) vertices and graph degree bounded by an absolute constant. For one cyclic summand Z/d, let d have k binary digits, the first 1 and the rest b_i for i=1,…,k−1. Use k stations joined by a path. At station i attach two triangular circles named x_i, y_i, with their two other vertices private and their interiors unfilled. Use attaching loops for the following relations (each visits one station or two adjacent stations):

    x_0 = y_0;
    y_i = y_(i−1),  x_i = 2 x_(i−1) + b_i y_(i−1)  (1≤i≤k−1);
    x_(k−1) = 0.

A written relation here denotes the corresponding signed loop word, joining consecutive-station words using the rail edge there and back. Its length in the graph is bounded independently of d. Make it simplicial by taking a new source circle with one new vertex u_j for each position of the attaching loop w_j, triangulating each mapping-cylinder square by (u_j,u_(j+1),w_(j+1)) and (u_j,w_j,w_(j+1)), and capping the new source circle with a new cone vertex. Consecutive target vertices are distinct; repeated target vertices or edges elsewhere in the relator are part of the simplicial mapping cylinder. This is a triangulated disk attachment up to homotopy. Each base vertex appears only a bounded number of times in a bounded number of relators. The graph path is a spanning-tree scaffold for the named generators, so the first homology has precisely the abelian presentation shown. Eliminating along the rail leaves the single relation d y_0=0. For a general T join the finitely many cyclic-summand gadgets in a path by bridge edges between existing endpoints. Degree remains bounded and the vertex counts sum to O(log |T|). This construction has H_2=0 as well: the cyclic presentations have equally many generators and relators and nonzero determinant.

## 2. Compress edges, then use a single marked root

Take a proper coloring of the *original* bounded-degree X in which no two edges have the same unordered pair of colors. [Newman, Lemma 3 with d=2](https://arxiv.org/pdf/1707.09271) supplies such a coloring with O(sqrt(|V(X)|)) colors. Each original triangle has a distinct pattern too, since its edge patterns identify its original edges. Fix a spanning tree S of the original graph. Build Y on the colors plus one brand-new root z:

1. Include the original edge and triangle patterns.
2. Include each edge from z to an old color.
3. For each original tree edge uv in S, include the triangle z,c(u),c(v).

Project the cycle lattice onto the non-star edges using the z-star as spanning tree. This is a unimodular identification; every non-star edge labels *one original edge*, oriented consistently. Under this identification the first kind of triangle gives exactly an original triangular boundary. The second, root-triangle kind gives ± one original tree-edge unit. Thus the full first homology is

    H_1(Y;Z) = Z^{E(X)} / (im ∂_2(X) + Z^{S}) = H_1(X;Z) = T.

The middle equality uses contraction of S, or projection of original cycles to non-tree edges. The marked root has high degree, so it is added **after** applying Newman's bounded-degree lemma. This is what avoids the free first homology that vertex identification on its own can introduce.

## 3. Complete the skeleton and then close the bank

For each missing nonroot edge uv add that edge plus z,u,v. These are elementary expansions: in root coordinates they add a generator and kill it by a unit relation. The graph is now K_n and the integral cycle quotient still equals T. Write L for its triangle-boundary subgroup, and let F contain exactly the triangles with integral boundary in L. It contains all existing triangles and adds no boundary outside L. The alternating integral four-face relation makes F tetrahedron-closed. If T is nontrivial, F is proper because all triangles span the integral cycle lattice; if |T| is odd, its mod-2 span is full because multiplication by 2 is bijective on T. For odd T this supplies a genuine local-versus-binary-global obstruction, not just a complex with the desired torsion subgroup.

## Lower bound

Write D=binom(n−1,2). Since T is finite, choose D linearly independent triangle columns in integral root-cycle coordinates. Each column has Euclidean norm at most sqrt(3). The index |T| divides the absolute determinant of these columns, which is at most 3^(D/2) by Hadamard. Thus n = Ω(sqrt(log |T|)), matching the construction.

## Cross-links

- [Bounded-metric binary relation registers](https://github.com/eliottcassidy2000/math/blob/e9a1d2cc3f8b5788bdae1b9759d4d905f5b6750a/05-knowledge/results/bounded_metric_marked_integral_relations_binary_registers_20261211.md): copy the y-register along the rail instead of giving one global generator growing incidence.
- [Signed half-edge quotient](https://github.com/eliottcassidy2000/math/commit/0134a5f70c9c8b55e5262c023cfa6818b114bd16): quotienting by the marked tree in the original or by the new star after compressing gives the same presentation.
- [Winding tournament cut-side state space](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143): the projected non-tree edges are the actual integral cycle generators, not surrogate spectral measurements.

No claim is made about a one-face repair or optimal constants.
