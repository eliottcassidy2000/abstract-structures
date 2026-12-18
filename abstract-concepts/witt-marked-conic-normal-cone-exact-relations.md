# The conic-order degeneration has 42 generators and exact relations 50, 234, 253

This complements the [19-generator marked conic presentation and its 27,40,6 relations](https://github.com/eliottcassidy2000/math/blob/b64c5bf802820f489798556c380b7d8311da606e/research/witt-marked-conic-minimal-relations-27-40-6.md). We count the associated graded algebra for the *decreasing filtration by order along Q*, not the support semigroup [with parity holes](https://github.com/eliottcassidy2000/abstract-structures/blob/29c372a2a7c0caa40094f45ab903ca5d586dfc02/abstract-concepts/witt-conic-cap-normalization-conductor-and-three-arms.md). The distinction is important: the algebra and its associated graded have the same plane-weight/tag Hilbert function, but not the same minimal presentation.

Let r≥1 points be distinct rational marks of a split smooth conic. Keep all their tags separately. Write A for the marked plane-form algebra of the linked note and A_{m,n} for plane degree m and tag vector n. Put F^k A_{m,n}=A_{m,n}∩(Q^k). With k the new associated-graded index, the following presentation is exact.

* There are L=binom(r+3,2) minimal line generators of bidegree (m,k)=(1,0), from pairing r marked binary factors and two free coordinates.
* There are 3^r minimal conic generators q_a of bidegree (2,1), with a in {0,1,2}^r. All must be kept: no product of generators of smaller plane weight can have positive conic index. In contrast the original 19-generator presentation when r=3 absorbs 23 of these tagged Q's as differences of line products, cancellations invisible at index zero.
* Only three types of minimal relations are needed, with the counts below.

## Exact counts

The numbers of generators for the defining ideal are
```
plane weight 2, conic index 0:
  binom(L+1,2) − binom(r+5,4)
plane weight 3, conic index 1:
  L·3^r − [z²] (3−2z)^r/(1−z)^(r+2)
plane weight 4, conic index 2:
  binom(3^r+1,2) − 5^r .
```
There are no other minimal relations (all these counts are for separately retained tags). At r=3 this is 15+27=42 generators and **50,234,253** relations. The jump from 27,40,6 is not a change of the marked vector-space Hilbert function, but a change in which cancellations count as lower-order products.

For the proof, the index-k, plane-weight-m piece at tag n identifies with binary forms of degree 2(m−2k) divisible by ∏ℓ_i^max(n_i−2k,0), by dividing Q^k and restricting to Q. Surjectivity onto these binary forms is direct: allocate min(n_i,2k) marks to the k conic variables; pair the residual marked factors and free binary factors to obtain a product of lines. The multiplication law is multiplication of the binary images together with the total k and tags. This is valid even when a tag transfer introduces a *linear combination* of untagged binary factors; we do not claim the whole algebra is a toric monomial algebra.

At index zero the line-pairing switches are exactly all boundary Veronese relations, so the rank of the line-line products is binom(r+5,4). At plane weight 3 and index 1 the line-conic products span the binary degree-two pieces. A residual exponent zero has three possible original tag values, and each positive residual exponent forces just one. Hence the rank is the indicated coefficient at fixed total binary degree two, including the two free coordinates. At plane weight 4 and index 2 only total tag a+b matters; all 5^r choices occur. In each of these three bidegrees, the relations have no possible lower-degree predecessor of the same index: for instance multiplying an index-zero degree-two relation by a conic yields index 1, not 2. Thus their full kernel dimensions are the minimal counts.

Finally all higher relations reduce via precisely those bidegrees. Push marks onto the fixed k conic copies by the degree-three tag transfers, then redistribute tags between conic copies using the degree-four relations. After packing, the remaining pairs of tagged and free binary factors are reconciled by the degree-two pairing switches. In the associated graded a line switch has zero, not cQ, as residual. This is exactly why one no longer eliminates the lower tagged Q's. The procedure holds for arbitrary r and over the original field.

The [full marked algebra normality note](https://github.com/eliottcassidy2000/math/blob/38c40ee27c9dbe9b00c3399363c6d9c07d049d6e/research/witt-conic-marked-normal-ring-with-parity-holes.md) already separates normality from degree holes. The [Witt composition versus product carry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/585e57c6be2006213c30032574eabcb60a2293ea/sources/heraclitus-witt-higher-precision-exact-tensor-carry.md) is a separate occurrence of a split read gaining relations when a product sees more than its marginal registers. The [Ferrers and Zeckendorf summand graph](https://github.com/eliottcassidy2000/math/blob/e992a76d60dac6308eecc55ff4983922f50751b4/07-reflections/lucas-summand-graph-zeckendorf-geometry.md) suggests sorting each inventory separately before reconciling their pairings. This is a graded local model, not a presentation of the full original Witt coefficient algebra.
