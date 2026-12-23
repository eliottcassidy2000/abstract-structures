# Break divisors classify conditional Moore-57 packing deletions through 374 edges

Suppose G is a degree-57 Moore graph. All inclusion-minimal sets of at most 374 edge deletions that obstruct packing 28 spanning trees have the following exact description.

1. Name an induced connected graph K=G[T] on at most 14 sites with 29|T|-|E(K)|+1<=374.
2. Choose a connected spanning subgraph H of K, and a break divisor y of H. This is an effective integer vector of degree g(H)=|E(H)|-|T|+1 whose sum on each nonempty connected induced S is at least |E(H[S])|-|S|+1.
3. Delete K minus H internally. At each v in T delete exactly 30-deg_K(v)-y(v) edges to the outside. Delete no other edges.

Distinct choices produce distinct F. In particular the number of deletion-degree profiles at any fixed K,H is the number of spanning trees of H, by the [break-divisor theorem of An, Baker, Kuperberg and Shokrieh](https://arxiv.org/abs/1304.4259). The exact number of physical F at fixed K,H is the sum over break divisors of the product over v of binomial(57-deg_K(v),30-deg_K(v)-y(v)). This is not a sum over all tree/edge-endpoint decompositions of a divisor, which can overcount.

## Reduction to a bounded local witness

The partition theorem in the [earlier fence](./moore57-28-tree-packing-three-site-fence.md) gives a failure with initial slack at most 373. Every cut contributes |delta(S)|/2-28>=1/2, so each part cut is at most 746. The spectral bound for the smaller shore s is 50s(1-s/3250), exceeding 746 for 15<=s<=1625. Therefore every part either has at most 14 sites or its complement does. If all parts are small, each term |delta(S)|/2-28 is at least |S|/2: this is equality for a singleton and follows from |delta(S)|>=57s-s(s-1)>=44s for 2<=s<=14. The total slack would be at least 1653. So there is one large part. Split all other parts into singletons; the crossing-edge gain is at most binomial(s,2)<28(s-1) for each nontrivial small part. Failure survives. Thus it is enough to test D(T)<=29|T|-|E(G[T])| for all |T|<=14, where D counts deleted edges that touch T once.

## Deriving and reversing the dictionary

For an inclusion-minimal deletion supported by T, all edges touch T and the constraint fails by one. Every proper subset S of T passes: its threshold is strictly smaller than the full threshold, since adding a site among at most 14 sites adds at most 13 induced edges but raises 29|S| by 29. Hence failure on a proper subset would give a smaller obstructing sub-deletion. Define x_v=29-deg_F(v) and H by keeping exactly the internal edges not deleted. The constraints are x(T)=|E(H)|-1 and x(S)>=|E(H[S])| for every proper S. They force H connected by summing over its components. The case |T|=1 gives the 30-edge star. In all cases define y_v=deg_H(v)-1-x_v. Taking the complement of each singleton gives y_v>=0. The total degree is g(H). Taking complements in the other inequalities gives y(S)>=|E(H[S])|-|S|+1 for each nonempty S, equivalently the stated connected tests (sum over components for the stronger disconnected bound). This is precisely the break-divisor condition. The outside deletion count follows on substituting for x.

Conversely every such divisor obeys y_v<=deg_H(v)-1 for |T|>=2 by the singleton condition for x. Thus the outside quota lies between 4 and 30, and is at most the available outside degree 57-deg_K(v). For the singleton it is exactly 30. On removing any one selected deletion all constraints on subsets of T pass. A test set S of at most 14 with outside sites U has D(S)<=D(S intersect T)+14|U|, because each outside deletion degree is at most 14, while at most 13|U| extra induced edges are introduced. Since 14+13<29, it passes as well. This proves inclusion-minimality.

Finally T is recoverable from F. For a vertex v of H with degree d, each component of H-v containing at least two neighbors of v must give each such neighbor a distinct nonneighbor of v: no two neighbors are adjacent or have a common other neighbor, by girth five. Thus d-c(H-v)<=|T|-1-d. The break-divisor inequality on each component of H-v gives y_v<=d-c(H-v), so d+y_v<=|T|-1. For |T|>=2 every vertex of T has deletion degree 30-d-y_v>=17, while outside degrees are at most 14. The singleton is immediate. This also recovers H, the quota profile and every outside edge choice. Trees have the zero break divisor; a pentagon has one chip at any site if kept intact, or the zero divisor if opened along one edge, reproducing the earlier census.

## Related archive moves

- [Primitive Farey gluing](https://github.com/eliottcassidy2000/math/blob/af16ebe01b6ea8ebaad3b19a880b7cce3b288eca/research/farey-primitive-frame-count-projective-line-cover.md) distinguishes counting genuine fibers from counting presentations. In this dictionary edge-endpoint presentations can be redundant while the divisor is intrinsic.
- [Geodesic midpoint obstruction](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/geodesic-rotation-parity-tournament-hypergraph-memory-atlas.md) motivates keeping the closed cycle together with its recoverable local mark. Here the mark generalizes from one pentagon chip to a full divisor on the surviving cycle core.
- [July modular path lifting and divisor sidecars](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/07-reflections/modular-free-factors-path-lifting-and-divisor-sidecars-codex-20260728.md) separates what can be locally read from the extension data. Here the divisor alone does not encode the physical witness until the outside edges have also been named.

Conditional on existence. No claim past the 374-edge partition bound.
