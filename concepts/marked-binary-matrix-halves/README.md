# Matrix halves

## Operation

Mark both index sets and the reflexive diagonal before folding a binary relation into an orientation chart.

## Scope and smallest useful check

Tournament reversal-complementarity is not arbitrary binary independence. Extra tiling rows give an empirical reconstruction test, not a universal inverse. [Source](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd)

[Originating atlas entry](../../cards/kaczynski-observation-gluing-atlas.md).


## Integral tensor separation and future Smith probes

[Proof on math/main](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849). Two extensions to the marked two-tiling dictionary:

- **Replace the Fourier projector, not the mark.** For M matched sectors sharing one tensor leg, Fourier orthogonality in the 9/4 construction can be replaced by taking the middle coefficient of a polynomial of degree at most 6M−6. An unramified extension with at least 6M−5 residue points makes the interpolation matrix invertible over integers. A coefficient functional on the extension then descends the three separable legs; it costs at most k² copies per evaluation for extension degree k. The following weight filter survives unchanged, with total degree (g−h)² on the retained monomials. Distinguish integral coefficient selection from selecting an asymptotic spectrum or discarding the higher-weight terms.
- **Minimal continuation state.** Two matrices on a named middle module have equal Smith data after every right continuation if and only if their embedded row submodules coincide. Rank-one primitive continuations already recover the submodule; over F₂ at least three ports allow them to be implemented by at most two zero-diagonal binary tilings. Smith type forgets the embedding: diag(π,1) and diag(1,π) contribute different Smith data against the same continuation diag(π,1). Modulo π^s, a fixed type has a residue flag (Gaussian multinomial choices) and a prescribed number of further independently variable digits.

The first operation makes a local integral comparison; the second says exactly what that comparison must retain for a stated family of probes. Neither implies that the local frames or their archimedean norms come from a global absolute shtuka.


## Perpendicular boundary matching: topology and trace duality

[Full geometric dictionary and minimum Smith depths](https://github.com/eliottcassidy2000/math/commit/4ee030eb6cb0c4242770bc7bd41e41b7153c11f1). With the diagonal duplicated, the shared bits are the distance-two chords in the n+2 spine. Reflecting one shore turns those slots into anti-diagonal slots. Straight and reflected products are AB and AJB, while the two closures give tr(A) and tr(AJ). For a general relative permutation the overlay cycles are its marked winding carriers; registered blocks compose as polynomials modulo their orbit periods.

Saving just the two folded sums identifies a skew, reflection-commuting difference space. At widths at least four the only single left/right product operators descending to that quotient are αI+βJ. Keeping the full matched tilings leaves the full product law intact. If the reflection acts freely, dividing the raw trace by two perfects the integral pairing. A fixed port blocks any perfect cyclic trace on the same order. In the generalized prime-sheet order, a fixed port forces minimum elementary factors p² (one per ordered moving orbit pair at odd p) and p (two per moving/fixed pair). This links the position of a fixed mark directly to a duality defect rather than to the unnormalized scalar trace alone.


## Staircase legs, transverse addresses, and higher moments

[Exact address-preserving move](https://github.com/eliottcassidy2000/math/commit/63904d73ed3c273fe42775012d9e965f4434eb97). One new cell along the two-legged boundary per signed diagonal address matches one cell on the next two hypotenuse levels. The bijection fixes the old cells and preserves the transverse coordinate and radial parity, not the radial height. The same distinction organizes the signed moment balances: equally spaced reflections give exact linear and square centers, whereas the growing higher-power rung must vary its positions. The recorded cubic, quartic elliptic and quintic shift families are infinite primitive distinct-base examples, not a claim for every exponent.

[Periodic duals and degree jump](https://github.com/eliottcassidy2000/math/commit/5cdddaee828efe4f18f8715796e3b9b0582bec46). K₅ and K₃,₃ are not mutual duals in the periodic planar-net comparison: the square torus K₅ is self-dual and the honeycomb torus K₃,₃ has a triple-edge triangular dual. Mark the ten K₅ edges and lift by disjointness to obtain Petersen with two pentagonal shores. Edge-sign holonomy gives a separate precise odd-cycle/free-coordinate distinction, and the weighted affine Collatz cycle has its own integral winding denominator.

## Recovering output masks from the geometry of the multiplication tensor

[Paired least-rank slice reconstruction and exact replay](https://github.com/eliottcassidy2000/math/blob/ec48bbeceeaf3cf5ae8b3e47e62c24ee9b56fb98/research/masked_multiplication_tensor_biclique_slices_and_score_blindness_20261213.md). The least positive output-slice rank is the inner dimension, and the geometric irreducible components at that rank are the maximal allowed rectangles. Pair the image and dual-image spans of the **same** component. The intersection dimensions count vertex membership signatures, and a shared signature entry is exactly an allowed output. This recovers the entire uncoloured bipartite support without fixing an input or output basis. Retain the full input factors if isolated ports matter.

For named seams, keep each seam's output-dual subspace but not necessarily a basis; the same paired-span construction then recovers arbitrary overlaps. With those names dropped, cyclic and Klein four-port translation banks have the same masked tensor but different pair overlays. In the other direction, the whole squared-score law and the full list of slice ranks can agree for distinct trees, while the geometry of the least-rank locus still separates them. These are exact finite carriers and loss tests, not a construction of absolute shtukas.

## Primitive simplex frieze checks and MC3 return fibers

[Use the normalized simplex-seam test](simplex-frieze-mc3.md) when a common bracket factor can hide choices from all raw four-face tests. The same card gives the exact real-sign obstruction on the finite-field simplex and identifies the equianharmonic Petersen mark.
