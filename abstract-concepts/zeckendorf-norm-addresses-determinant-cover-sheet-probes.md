# Zeckendorf norm addresses and the three determinant-cover sheet probes

The [Zeckendorf–Ferrers golden-norm theorem](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md) counts a different object from the [determinant-cover splitting-line saturation test](https://github.com/eliottcassidy2000/math/blob/6674c84c4755d4d10b42a69d128f5bc8fa1a793e/research/eight-plane-det-cover-complete-saturation-by-splitting-test-line.md). The exact dictionary is the **marked choices inside one norm fiber**, not an equality of their lattices or norms.

## The same Boolean address, read two ways

On the arithmetic side put u=n−B(n)φ, where B(n) is the shifted Fibonacci sum, and retain the unique Zeckendorf seed of the ideal (u) with norm Q(n,B)=−M. Take M=11·19·29=6061. Each prime splits and occurs once, so the three ordered prime-ideal choices are Boolean coordinates. Conjugating just one selected prime ideal changes just its bit without changing M. In the standard coordinates solve φ²−φ−1=0 at those primes; roots in ascending order are (4,8), (5,15), and (6,24). Read which root kills n−Bφ. Exact seed table:
```
address  n     B(n)
000      9444  5837
001      6253  3865
010      5685  3514
011      9855  6091
100      4871  3011
101      8444  5219
110      7677  4745
111      5083  3142
```
The table can be replayed by scanning n<2M, setting B=floor((n+1)/φ), checking Q=−M and the least Zeckendorf index 2, then checking the three indicated residues. The norm alone returns 6061 for all eight. Conjugation of the whole ideal complements all three bits.

On the geometric side use the marked line whose preimage Q under squaring is the Klein-four conic of Kaczynski's proof. For each of the three different involutions g choose one zero from a different free orbit, and transport that zero by g or not. In a coordinate z_g in which g is negation the ratio for one move is (z_g+a)/(z_g−a). Its full group norm is one. On the two fixed points of g its product is −1. Each other involution's pair of fixed points is exchanged by g, so the product there is +1. Products of these ratios keep the same full norm and independently toggle the three half-norm signs. Other restrictions remain on separate free orbits and the same generic extension argument applies: simple zeros, one zero per sign orbit in each section, independent normal jets at the shared branch crossings, and no nodes on the coordinate lines. The deck involution complements the three signs at once. This is not ordinary Fibonacci normalization: the moves here exchange marked conjugate choices, not replace equivalent ropes by a canonical sum.

## A stronger pairing readout

In the [prism lattice](https://github.com/eliottcassidy2000/math/blob/d08c9ad2747df4c3678ba4fcee07cafaa8ef0ffc/research/eight-plane-determinant-cover-prism-coordinate-lattice.md) take the ordered generators (H,C₀⁺,C₁⁺,C₂⁺), where H is the line pullback and C_i⁺+C_i⁻=H. A lifted test line pairs with them as (1,b₀,b₁,b₂), b_i=1 precisely when it meets the plus sheet. The pattern with no moves and its opposite lift gives (1,0,0,0). For each i, the *opposite lift of the one-move test for i* gives (1,e_i). No requirement of simultaneous test lines on one deformation fiber is needed: the coordinate classes are globally marked in the connected smooth family, so transport each integral cohomology test independently to the pinned fiber. The pairings survive.

Subtract the first test from the other three. The resulting four integral pairing rows form the identity. Thus the coordinate lattice is a primitive sublattice on its own and the sum S=C₀⁺+C₁⁺+C₂⁺ pairs to 1 with a test, so S is not divisible by any integer >1. The source's original (+,+,−) lift pairs to 2 and suffices just to rule out a third. This dual pairing certificate does not remove glues involving both node and coordinate classes. The earlier joint calculation gives the full quotient (Z/2)^3, not Z/2; neither this nor the Boolean dictionary produces the fourfold's missing (3,1) correspondence.

## A finer ledger: coordinate sheets plus mixed-node types

Euler noticed that moving a zero also retags **one mixed node**. Keeping that second mark leads to a limitation of this entire test family, not just an extra example. For each nonidentity involution g_i let E_i sum the exceptional curves over mixed X–Y nodes whose two conic/source representatives are related by g_i. The relative sign is globally labeled by the coordinate sign group. We do not aggregate in the 90 self-node exceptions. The identity-type mixed bank is also not one of the seven test columns below.

For this family of test lines, let n_i count the zeros moved by g_i; n_0+n_1+n_2≤12 (the remaining zeros stay where they were). There is one mixed node per zero orbit on the line. The lifted strict section meets its exceptional curve once: after blowing up the transverse branch crossing in the plane, the strict line meets the exceptional base divisor transversely away from its two branch directions, and its chosen lift does the same. It meets no self-node exceptional on the line, since each family has just one zero in each chosen free orbit. Thus the seven actual pairings against (H,C₀⁺,C₁⁺,C₂⁺,E₀,E₁,E₂), with E-index i referring to g_i and not the identity of the group, are
```
(1,b₀,b₁,b₂,n₀,n₁,n₂),      b_i + n_i ≡ λ mod 2,
```
with the **same** λ at all three coordinates: λ=1 for w=D_X, λ=0 for its opposite. This is the precise placement register for the combined test. The norm sees none of the n_i, and the coordinate sheets see their parities only up to the common deck bit.

The integral span of these pairing rows has **index four** in Z⁷, cut out exactly by the two congruences saying b_i+n_i are all equal modulo two. To see sufficiency use opposite lifts of (i) no move, giving (1,0,0), (ii) one move of type i, giving (1,e_i,e_i), and (iii) two moves in distinct orbits of the *same* type i, giving (1,0,2e_i). Add the positive lift with no move, giving (1,111,0). Subtract case (i). This yields 2 times each separate coordinate and each separate node direction, and generates the four-dimensional permitted binary space on the last six coordinates. Each case is permitted by the same independent zero-orbit construction, and all pairings can be transported back independently. Consequently the test bank detects every odd denominator on this seven-generator lattice, but leaves exactly two mod-two questions invisible. For example it cannot detect the half of C_i⁺+E_i+C_j⁺+E_j; this is merely an annihilator of these tests, not evidence that the half-class exists. Tests involving self-nodes or different carriers are needed to identify the actual full joint glues.

**Why this test cannot simply be repeated at a self-node.** At an X self-node, D_X vanishes but D_Y is a unit: any Y branch there would make a forbidden triple in the marked open family. Thus an equal-restriction test D_X|_L=D_Y|_L cannot pass through that node. The analogous exclusion holds for a Y self-node. A concrete next target is a curve through such a node with D_X D_Y square on the curve but with D_X and D_Y *unequal* on it. At a transverse self-node visit the two local branches already give even order in the product; the challenge is to arrange even orders at its other branch intersections. This would produce a different integer observer rather than a larger sample of the present test family.
