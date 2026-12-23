# Conditional Moore-57: pentagons are the first cyclic tree-packing obstructions

Suppose a degree-57 diameter-two Moore graph exists. Through 142 deletions the inclusion-minimal obstructions to 28 edge-disjoint spanning trees are exactly the following:

1. For any induced tree T on t<=5 vertices, leave all its internal edges and delete 30-deg_T(v) outside edges at each v in T. This costs 28t+2.
2. For any induced pentagon, either keep the whole pentagon, delete 29 outside edges at one marked vertex and 28 outside edges at the other four, or delete one marked pentagon edge and 28 outside edges at each of its five sites. Both cost 141.

In particular 141 is the first budget with a new cyclic core and precedes the first five-site tree budget (142). If C=3250*57*56²/10 is the number of pentagons, the exact number of minimal 141-edge obstructions is

    5 C [ binom(55,29) binom(55,28)^4 + binom(55,28)^5 ].

## Proof

In the partition criterion a violating partition through 142 deletions has slack at most 141. Every part contributes |delta|/2-28>=1/2, so its cut has size at most 282. The spectral bound 50s(1-s/3250), with s the smaller shore, exceeds 282 for 6<=s<=1625. Consequently every part either has at most five sites or has complement at most five. The all-small alternative has at least 650 parts and excessive slack. Split all small parts of the remaining partition into singletons; the requirement rises by 28 per additional part, more than any crossing edges can be gained. A minimal witness is therefore supported on edges touching T with |T|<=5. The same additivity argument as in the [four-site census](./moore57-minimal-28-tree-deletion-witness-census.md) makes G[T] connected.

For |T|>1 put x_v=29-deg_F(v), and H=G[T] with deleted internal edges removed. Minimality makes x(T)=e(H)-1 and x(S)>=e_H(S) for each proper S of T. Indeed if any proper S had already failed, its constituent bound 29|S|-e_G(S)+1 is strictly smaller than the exhibited threshold 29|T|-e_G(T)+1, so one could retain only that smaller number of touching deletions. Applying the inequalities across the components of H makes H connected. Taking each S=T minus one vertex gives x_v<=deg_H(v)-1. In a tree H these upper bounds sum to x(T), and hence hold with equality. In a pentagon H they are 1 at each site and sum to 5, while x(T)=4. Thus x is 1 except for one marked zero. Since G[T] has girth at least five and at most five sites, it is a tree or exactly a pentagon. In the latter case connected H is the pentagon or the path obtained by deleting exactly one cycle edge. Translating x back to outside deletions gives the stated cases.

These constructions pass the inequalities of all proper subsets of T: for tree H each component of a proper induced subset has an edge to its complement, and for pentagon H a proper subset spans at most |S|-1 edges. Any tested set of at most five that includes an outside vertex has at most 5 outside deletion incidences per outside site and at most 29 per inside site (30 only in the singleton construction), so it cannot violate. Removing any chosen deletion restores the exact-one-unit failure on T. The pivot vertices are recognized from their deletion degrees, so the product census has no double count. Every ordered simple path of length three lies in one pentagon by the unique common neighbor of its endpoints; each pentagon gives ten ordered paths, proving the value of C.

## Archive comparisons

- [Triangle and pentagon Collatz certificates](https://github.com/eliottcassidy2000/math/blob/af16ebe01b6ea8ebaad3b19a880b7cce3b288eca/research/collatz-triangle-pentagon-certified-descent-atlas.md) keep a marked local verification circuit. This packing obstruction likewise requires the actual pentagon and distinguishes marking its vertex from marking its edge.
- [Petersen cut-cycle parity](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/fermat-cubic-parity-petersen-metagraph-cut-cycle.md) distinguishes cycles from their underlying cut read. Here a pentagon carries one extra internal edge, advancing failure by one deletion.
- [Moore endpoint gluing](https://github.com/eliottcassidy2000/math/blob/3dbc861da7c8d5d3c8e7c012d53e2885ac42c03e/research/moore-dynkin-endpoint-affine-relations-63-64.md) shows how named relationships survive a global projection. The packing criterion uses a global partition first, then recovers the named cycle sites from high deletion degrees.

Conditional only. This does not determine whether the Moore graph exists.
