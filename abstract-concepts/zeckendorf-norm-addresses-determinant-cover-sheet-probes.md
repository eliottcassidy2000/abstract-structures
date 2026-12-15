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
