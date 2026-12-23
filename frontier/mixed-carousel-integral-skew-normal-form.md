# The integral skew form reads every mixed carousel rung

Let (C_r), for any odd (rge3), orient a cyclic difference forward if it is in the first half of the nonzero residues. Write (T=C_{r_d}[\cdots[C_{r_1}]]) (bottom rung first), (m_i=prod_{j<i}r_j), and (N=prod_jr_j). Define (S_{xy}=1) if (x\to y), (S_{xy}=-1) in the opposite direction, and (S_{xx}=0).

**Exact result.** The nonzero Smith factors of (S) are
[
m_i^2quad\text{repeated }(r_i-1)N/(r_i m_i)\quad (1\le i\le d),
]
with one terminal zero. In particular the integer skew form, with vertex names removed, recovers the ordered list of radices, even for mixed or composite odd radices. From successive distinct positive factors take their positive square roots (m_i), then append (N); their successive ratios give the radices. This is an invariant of the specified family, not an isomorphism test for arbitrary tournaments.

## Proof

First, the skew matrix of (C_r) has a unimodular principal minor of size (r-1). For an (r)-th root (z\ne1), its cyclic Fourier eigenvalue, up to a common sign convention, is ((1+z-2z^{(r+1)/2})/(1-z)). Put (t=z^{(r+1)/2}); then (t^2=z), so the eigenvalue simplifies to ((1-t)/(1+t)). The change of variable permutes the nontrivial (r)-th roots. Their (1-t) factors multiply to (r); their (1+t) factors multiply to (1), by evaluating (1+X+\cdots+X^{r-1}) at (-1). All principal cofactors are equal by cyclic symmetry, and their sum is the product of the nonzero eigenvalues, (r). Thus each is 1.

In each bottom fibre choose (r_1-1) coordinate vectors and the all-ones vector. This is an integral basis of determinant (pm1). The local minor (A) on the coordinate vectors is unimodular, and its pairing with the local all-ones vector is zero. Its cross-block pairing matrix has the form (w b^T): every external vector sees the same row in the fibre, as cross-fibre orientations are constant. Clear these couplings by integral congruence using (A^{-1}). The Schur-complement change is zero because (w^T A^{-1} w=0) for an alternating inverse. Do this for every bottom fibre. The remaining form on their all-ones vectors is exactly (r_1^2) times the skew matrix of the next lexicographic tournament, since all (r_1^2) cross arcs between two fibres have one sign. Apply the same integral basis changes to the unscaled quotient and then multiply by (r_1^2). Induction gives the displayed Smith factors; (m_i\mid m_{i+1}) puts them in divisibility order.

Example: bottom-to-top (3,3,5) on 45 vertices has factors (1^{30},9^{10},81^4,0); (5,3,3) has (1^{36},25^6,225^2,0). On (27) the largest is (81), on (125) it is (625). For the pure three-rung case (p,p,p) the two nontrivial torsion levels have orders (p^2,p^4), with multiplicities (p(p-1),p-1). This is different from the Laplacian critical group, the ordinary automorphism tower, and counts of transitive quotient steps.

## Archive bridges

* [Session 90 converse holonomy](https://github.com/eliottcassidy2000/math/blob/8a3b90d4a6375e1e5f4e6a544c733ae5ec782f2e/05-knowledge/results/session90_even_graphs_odd_descent_20261029/carriers/check_wreath_family.py): row distances see the fibre partition with labels; the integral form reads the same ordered scales without comparing individual rows.
* [Elliptic ternary central shear](https://github.com/eliottcassidy2000/math/blob/8a3b90d4a6375e1e5f4e6a544c733ae5ec782f2e/research/elliptic-ternary-tournament-ordinary-aut-four-rungs.md): its first ordinary automorphism transition already distinguishes central directions; the skew calculation is an independent filter that separates size-nine input geometry from its automorphism rungs.
* [Pollock reflection ports](https://github.com/eliottcassidy2000/math/blob/8a3b90d4a6375e1e5f4e6a544c733ae5ec782f2e/05-knowledge/results/pollock_moore_solid_axes_20261209/README.md): keeping common centres while varying reflection targets is the analogous elimination design; here a common exterior direction is eliminated without changing the quotient pairing.
* [The 27/125 conductor ledger](https://github.com/eliottcassidy2000/math/blob/8a3b90d4a6375e1e5f4e6a544c733ae5ec782f2e/research/weil-moore-27-125-spectral-carries-and-pollock-fermat-fibres.md): fibre sum there contributes one scale to the gluing quotient; a pairing counts from both sides, leaving a squared scale here.
