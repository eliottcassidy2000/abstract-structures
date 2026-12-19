# Registered transfer: an E8 tree, its three arms, and the first chord

Source: [the Ising–E8 manuscript](https://github.com/TrishenGunaratnam/Integrable-qfts/blob/main/Exceptional%20E8%20Lie%20symmetry%20in%20the%202d%20Ising%20model/E8-Toda-Ising-Conjecture.tex), introduction and definition of E8 data. The manuscript compares a cylinder transfer model with a scattering model and uses marked pole filters to recover modes that overlap a continuum. The argument below uses only its displayed E8 Dynkin tree, not its claims about the continuum theory.

Three archive links supply three distinct operations: the [Petersen collar](https://github.com/eliottcassidy2000/math/blob/fa831578803e19b390e39c0383cdab8d6314c097/research/petersen-collar-gram-matrix-tiling-parity-vs-stretch.md) distinguishes a binary port from its actual norm; the [registered tournament tensor](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ramanujan_tournament_frobenius_registered_seam_tensor_20261212.md) inserts the actual interface P into A P B; and the [Neményi pentagon](https://github.com/eliottcassidy2000/math/blob/fa831578803e19b390e39c0383cdab8d6314c097/research/hardy-nemenyi-marked-pentagon-tournament-compression-forest.md) distinguishes rebracketing from changing return transport. In the E8 tree these differences can all be seen in one finite calculation.

## Three arms, one center, and the integral budget

The tree has arm lengths (1,2,4), hence local endpoint denominators (2,3,5). If C=2I−A and every arm is eliminated while preserving its marked endpoint, its contribution to the central Schur complement is l/(l+1). The arm determinant is l+1 (both identities follow by the tridiagonal recurrence). Thus

    det C = 2·3·5 [2−1/2−2/3−4/5] = 30·(1/30) = 1.

More generally, arms of lengths a−1,b−1,c−1 give determinant abc(1/a+1/b+1/c−1); positive, zero, and negative correspond to positive definite, one-dimensional nullspace, and one negative direction because the arms themselves are positive definite. This is the archived (2,3,5), (2,3,6), (2,3,7) curvature transition as an exact marked matrix operation. The number 30 is forced here by the product of the three arm denominators; in this particular E8 case it is also the Coxeter number, as cataloged in [the older E8/Golay notes](https://github.com/eliottcassidy2000/math/blob/fa831578803e19b390e39c0383cdab8d6314c097/04-computation/grand_rosetta_S80.py). The calculation neither identifies the groups nor derives the physics.

## A chord with the exact same local sign statistics changes the global spectrum

Use a signed symmetric edge kernel: undirected edge ij has sign ε_ij, with vertex switching ε_ij→g_i ε_ij g_j, g_i=±1. This is separate from choosing an orientation of each tournament arc. The tournament interpretation is a sparse active-edge mask of the complete graph, with a separate sign register. On a tree all sign choices are switching-equivalent. Add a chord between any two nonadjacent vertices; now the single surviving mark is the sign product σ on the fundamental cycle of length g.

If F is the forest obtained by deleting all cycle vertices from the chorded tree, then the two characteristic polynomials satisfy the exact formula

    det(tI−A_+) − det(tI−A_−) = −4 det(tI−A_F).

Expand the determinant in permutations. Fixed points and transpositions ignore the sign choice. The only permutations that can detect it contain one of the two directed traversals of the unique cycle; each contributes −σ times the complement determinant. Thus the first g−1 trace moments agree, and trace(A_+^g)−trace(A_−^g)=4g (also count the oriented closed walks that traverse the cycle). The mechanism works over integers and is invisible to all lower walk moments.

Example: add a chord from the end of the length-two arm to the end of the length-four arm. This creates a seven-cycle and leaves the length-one leaf isolated. The two transfer polynomials differ by −4t, and at t=2 the signed Cartan determinants are −7 and 1 respectively. Consequently the negative-cycle kernel retains a positive definite, even, unimodular form: deleting the chord endpoint on the length-four arm gives a positive definite principal 7×7 matrix (arms 1,2,3), and its positive determinant together with the full determinant gives a positive final Schur pivot. The positive-cycle kernel has one negative direction by the same pivot test. They agree on traces through 6 and split by 28 at trace 7. In particular an equal list of low-order trace tests is weaker than preserving the actual registered cycle, even in the eight-mode toy model. This is a finite analogue of the manuscript's model-selection problem, not an explanation of its physical spin-seven charge.
