# A surviving outer swap on the six-hole wheel and a sharp marking test

**Scope.** Exact finite comparison, not a Gilbreath or Collatz proof. The wheel
uses 2·3. The *value* 3 in its fold is not a set of three marked holes.

## The actual block

The consecutive primes beginning at 18,540,463 and ending at 18,540,503
have offsets 0,16,18,28,30,34,36,40 (trial division of the interval suffices).
The half-gap row (8,1,5,1,2,1,2) folds through (0,3) to 3. The six holes in
the wheel are 4,6,10,12,22,24. The old pair is 22,24; the added four and old
two form the undirected hole adjacency graph P4 + P2.

[Riemann's marked obstruction](https://github.com/eliottcassidy2000/math/blob/6a09fc1d1dd86062cff884af0fb3d4e92c5c3f20/research/riemann-gilbreath-six-hole-s6-marked-obstruction.md)
correctly excludes the particular perfect-matching flip as an adjacency
symmetry. But a *different* triple transposition survives as a graph symmetry:

    t = (22 24), r = (4 12)(6 10), u = rt.
    K = Aut(P4 + P2) = {1,t,r,u}.

An automorphism of S6 can exchange t and u and fix r. Indeed the classical outer
automorphism sends t to a triple transposition. Re-label to make the image u;
the image of u is then a transposition commuting with u, hence one of its
three pair flips. The centralizer of u permutes those three flips transitively,
so a second inner adjustment fixes u as the image of t and sets the image of
u to t. It follows by multiplication that r is fixed. This proves normalization
of K with a swap on K, not that the outer automorphism is in K or acts by a
relabeling of the holes. Indeed the two point-fixing counts are 4 and 0,
respectively. Naming any one position on the P4 removes r and u, leaving
{1,t}; no outer automorphism normalizing K then preserves that marked
subgroup, since t is the only single transposition and u the only triple.

## An exact opposite-chart pin threshold

The second six-point action is on the six pentads (one-factorizations of K6).
See [Howard–Millson–Snowden–Vakil](https://www.sciencedirect.com/science/article/pii/S0097316508000125).
The outer swap on K becomes the interchange of the two actions: the fixed
point counts on ordinary holes for (t,r,u) are (4,2,0), and on pentads
are (0,2,4). This uses that the double transposition is the unique even
involution class. Thus even the undirected graph-level survival is not an
unmarked identification of the two actions as K-sets.

More generally fix any three named ordinary positions, without fixing
a wheel graph. Their pointwise group S3 acts freely and transitively on the
pentads. Transpositions act there as triple transpositions. Three-cycles
act as double three-cycles: if the twisted action kept the 3-cycle class,
its three moved points would each be fixed by the twisted images of the
transpositions on its disjoint complement, which is impossible. Equivalently,
a 3-cycle is the product of two transpositions sharing one point; their outer
images are two distinct matchings and the product has order three. On six
points the union of two perfect matchings consists of alternating even cycles
and common pairs. An order-three product requires one alternating 6-cycle,
giving two 3-cycles. This proves freeness.

With only two ordinary positions pinned, the remaining S4 is still transitive
on pentads, since it contains that regular S3. One pentad pin leaves a group
of order four. It cannot be a Klein four: it contains no transpositions;
the remaining Klein four in S4 then consists of double transpositions and
would be normal, forcing those elements to fix every pentad, but they fix
exactly two. So the group is C4. The generator fixes exactly two pentads:
its square fixes two, and transitivity shows each distinct point stabilizer
C4 occurs equally often; there are precisely three cyclic order-four
subgroups in S4, conjugate to one another. The six pentads consequently
form three opposite pairs of equal stabilizer. Cyclic subgroups in
distinct pairs intersect trivially, since their squares are distinct.
So a second pentad pin kills the remaining ambiguity exactly when it is
outside the first pin's opposite pair. Exhaustive permutation replay:
among the 30 ordered distinct pairs, 6 leave order four and 24 leave order
one, for any named two ordinary positions.

## Structural comparison

At two the symmetric-group tower maps C2 to the trivial group. At six it
embeds S6 into an automorphism group of order 1440, index two, not into a
smaller group. Outside two and six the finite symmetric groups are stable
under conjugation (including the trivial case). See [Simon Thomas's automorphism
tower notes](https://sites.math.rutgers.edu/~sthomas/tower.pdf).
On the wheel, the actual new holes do not impose a positive toll on the
surviving value; the scalar fold does not recover the historical marks.
This is a projection loss. Our exact comparison says which symmetry can
survive if the graph alone is retained, and which marked observation kills it.

## Three archive routes

- [Tournament link proof attempt](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): distinguish a single candidate
  relation from a whole adjacency/complex certificate; the P4 middle edge
  distinguishes two different triple swaps. No reliance on its homology claim.
- [Endpoint Galois carry torsor](https://github.com/eliottcassidy2000/math/blob/6c326b221374a70a5444e1d4af1d5d012d94219f/01-canon/theorems/THM-2857-endpoint-galois-carry-torsor-and-phase-alignment-sidecar.md): one point pin on a free
  transitive opposite register kills the whole residual action.
- [Primitive native packets](https://github.com/eliottcassidy2000/math/blob/b58993fdf3d25637d50fa5f28b18cb32a4fbabd0/05-knowledge/results/session45_injective_multisource_moves_20261023/balanced-circuits/THEOREM.md): coarse paired cancellation can
  preserve a readout while a named ordinary port still detects movement.
