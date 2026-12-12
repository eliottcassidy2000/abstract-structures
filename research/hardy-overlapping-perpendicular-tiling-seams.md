# Overlapping tilings and perpendicular seams

**Carrier → mark:** two Hamilton-spine tournaments on n+2 vertices. The upper and lower weak halves of a binary square populate the two sets of free chords. The n length-two chords carry the same marks on both copies; all longer chords are independent. Removing the overlap recovers the two strict n+1 charts plus an external diagonal, not an unmarked A000568 identification.

**Topology → read:** the common spine and short chords have a cycle basis consisting of consecutive triples. Fill a triple when its shared chord points back along the spine. The remaining *marked* classes recover all diagonal bits; bare H₁ retains just a rank. This is a deliberately chosen seam complex, not homology of the whole tournament.

**Tensor contraction → transport:** entries are weighted edges between two banks. Their matrix product adds the two-step paths whose middle ports agree, and the trace closes their outside ports. Reflecting the column frame gives A↦AJ; registered multiplication is (AJ)J(BJ), not (AJ)(BJ). Over a coefficient ring with Frobenius, semilinear transport must twist the second coefficient set and the intervening frame on the same marked overlap.

**Obstruction → repair:** when input seam data are erased on permutation matchings P,Q, their nonlinear product lies on PQ. Two perpendicular (reversal) seams therefore send their returns back to the ordinary diagonal. A read keeping r quadratic sites needs two tags per site in any binary-linear summary, plus the rank of the remaining linear part. Compare the [fixed reflexive seam chart](hardy-marked-tiling-seam-contraction.md) and the [full proof and replay](https://github.com/eliottcassidy2000/math/blob/14b21c56668a8634c0f75894d3ce9a3d0d0fda2a/05-knowledge/results/hardy_overlapping_tilings_perpendicular_seams_20261212.md). Retain a boundary transition and a marked return, not just a rank or an unmarked tournament.

**Scope:** exact finite diagram and graph topology. This is a test to carry into integral Frobenius comparisons; it does not construct the absolute base, or identify a chart gluing with arithmetic descent.
