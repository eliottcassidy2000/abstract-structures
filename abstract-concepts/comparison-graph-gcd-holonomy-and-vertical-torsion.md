# The signed cycle-gain gcd controls vertical torsion in shared-mark comparison graphs

Extend [Hadamard's directed cycle](https://github.com/eliottcassidy2000/math/blob/7adc4d70bd7615039860319010a6f8826b094257/research/rule90_chamber_cycle_arbitrary_vertical_torsion_20261214.md) to any connected oriented graph with at least one edge. For each arrow i→j impose the elementary-coefficient equalities of the multisets {x_i,u} and {x_j,w}, keeping the same u,w on all arrows. Put a=u−w.

Choose a root o at the tail of some arrow and a spanning tree (parallel and opposite arrows are allowed). Let h_i be the signed tree distance from o to i, with gains +1 along an arrow and −1 against it. Let g be the nonnegative gcd of the integer defects h_i+1−h_j over all arrows, with gcd of all zeros defined as 0. Equivalently g is the generator of the subgroup of Z made from signed closed-walk gains, so the choice of tree is immaterial.

If the graph contains a directed two-step walk, choose o to be its initial vertex. The joint ring is exactly
```
Z[w,b,a]/(g a, b a, a²),    b=x_o−w.
```
Linear comparisons eliminate x_i=w+b+h_i a and impose precisely g a=0. The elementary product equation on any arrow i→j is then (b+h_i a)a=0, using the linear equation on that arrow. The first arrow of the chosen walk gives b a=0; on the second arrow the source's height is 1 modulo g, so its equation gives a²=0 using g a=0. For g=0 the height is exactly 1. Conversely these relations imply the original equations, so no new relations were added. The mark a has exact additive order g for g>0 (zero if g=1), and is torsion-free for g=0. For g>0 the entire vertical additive torsion is (Z/g)[w] a. This follows by splitting into the degree-zero polynomial part in a and its surviving coefficient; it also follows from the map into dual numbers over Z/g with b=0.

If there is **no** directed two-step walk, every vertex is a source or sink and all arrows go source→sink. Connectedness forces consistent potentials 0 on sources, 1 on sinks, hence g=0. Every product test now gives the same b a=0 and the ring is Z[w,b,a]/(ba), with no forced nilpotence.

Two directed cycles of coprime lengths sharing a vertex therefore erase the vertical mark altogether, even though the individual cycles retain it. Conversely an even geometric cycle with alternating directions has no vertical torsion. The operative quantity is signed return gain, not the number of local charts. These are finite, prescribed comparison models; actual dependent chambers need not have one globally reused pair of marks.
