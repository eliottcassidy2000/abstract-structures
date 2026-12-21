# One radial 125-channel in the degree-57 Moore lattice

**Conditional on the existence of the graph.** This determines the high-order part of the five-adic eigenlattice gluing, not just the polynomial evaluation order. It does not settle the residual rank or the weight-76 ternary lift.

Let L be the full vertex lattice over Z₅, B=A+8I, and L_λ the saturated integral eigenspace for λ=57,7,−8. Put r=rank(B mod 5)−2. Then

    L/(L_57 + L_7 + L_-8) ≅ Z/125 ⊕ (Z/5)^(r+1).

Modulo five, B has one length-three Jordan block, r length-two blocks and 3247−2r scalar blocks. This extends [the centered two-leg quotient split](https://github.com/eliottcassidy2000/abstract-structures/blob/35aee919c7d94c89f504095ec4dcbc1d21edf8d4/concepts/marked-path-jet-comparison/moore-odd-eigenleg-quotient-lift-projector.md) and uses [Erdős's exact shell eigenvectors](https://github.com/eliottcassidy2000/math/blob/1a478e444f1c34eb2f309b5f98c74f298afca9f6/research/erdos-moore-mod-prime-square-lift-is-terminal.md).

## The root stores the entire deep overlap

At any root the three distance-shell indicators span an adjacency-stable lattice R. Their Gram matrix is diag(1,57,3192), a unit at five. Thus shell averaging is integral, and L=R ⊥ W, with the stable complement W centered. In shell coordinates the adjacency columns are (0,1,0), (57,0,1), (0,56,56), and primitive eigenvectors are columns of

    M = [[1,-399,456], [1,-49,-64], [1,1,1]].

The eigenvectors' last entries are units. The determinant is 48750, of five-adic valuation 4. The matrix has rank one mod five, and the last two rows in columns 1 and 3 give the minor 65 of valuation 1. Thus its Smith exponents are 0,1,3.

There is also an explicit reader. If x₀,x₁,x₂ are the averages on the three shells, read x₁−x₂ modulo five and x₀+7x₁−8x₂ modulo 125. These vanish on the three eigenvectors: the second contrast has respective values 0,−750,0. The two reads are jointly onto by varying x₀ and x₁ with x₂ fixed. Their index is 625, exactly the five-part of det M. Hence these are the two complete radial channels, not just necessary checks. In particular the weighted shell contrast alone recovers the entire deep channel in the full graph regardless of the uncomputed complement. Modulo five, B²=J and B³=0, with J nonzero on R. This is its sole length-three Jordan block.

## The rest is elementary

On W, B²=15B. Over the fraction field P=B/15 is the positive primitive projector. For x in W, Bx belongs to 5W iff Px belongs to W, equivalently both exact projections lie in W. Thus x↦Bx mod five identifies the quotient of W by the sum of its two saturated exact legs with im(B|_W mod five). This gives the r extra single-digit channels. One may also split W orthogonally into r mixed rank-two blocks and scalar lines: when B mod five is nonzero, polarization of the symmetric pairing ⟨x,By⟩ gives an x with ⟨x,Bx⟩ a unit. The span of x,Bx is stable and its Gram determinant is a unit, since ⟨Bx,Bx⟩=15⟨x,Bx⟩. Remove it and iterate. On the final complement B/15 is integral and splits the two remaining exact scalar parts. Each mixed block has one Jordan block of length two modulo five.

For degree seven the radial eigenvectors are (1,1,1), (−14,−4,1), (21,−9,1), with determinant 250 and least two-minor valuation 1. Its radial exponents are 0,1,2 even though the mod-five radial Jordan block still has length three. A first digit alone does not distinguish the two depths.

## Archive bridges

* [Half-address norm split and dyadic Moore seam](https://github.com/eliottcassidy2000/math/blob/5da4cc3a7bd465232cb4996ccaf4b751e2d5767b/05-knowledge/results/absolute_dyadic_completion_moore_half_rails_20261209.md): orthogonal rational legs need not split an integral lattice. Here all precision beyond one five-digit step is isolated by an *integral* orthogonal projection, on a named root.
* [July K4 opposite-edge projector clutch](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/01-canon/theorems/THM-2756-opposite-edge-projectors-parity-cancellation-and-integral-clutch.md): rational matching and standard legs glue in three separate binary directions. Counting common residue directions alone would not distinguish that situation from unequal-depth channels.
* [Zeckendorf–Ferrers carry chambers](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md): the fourth carry value first appears on composition, not in one join. Compare the mod-five Jordan length with the integral Smith depth; these are different readouts, as the degree-seven control shows.
* [Gaussian square-torus covers](https://github.com/eliottcassidy2000/math/blob/c2d36cf6f155c0d6910fce19dc70e0803f2a6984/05-knowledge/results/fermat_square_torus_euler_seams_20261209/TORUS_COVERS.md): the marked cover has an integral index that short return moments do not see. Here the explicit shell-average projection and eigenvector minors replace an inference from short spectral data.
