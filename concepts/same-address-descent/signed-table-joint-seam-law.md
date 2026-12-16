# Signed Collatz joint table seams

**Operation.** Keep the affine carry of each marked subword, not just its length or residue. The greatest common ring quotient of multiplications at sites i,j has size gcd(m_i,B_ij), where B_ij is the signed affine map's carry magnitude after clearing powers of two. CRT realizes the finite matrix of pairwise sizes from a single head residue.

**Where a connection breaks.** The common quotient is an address, not a return, and multiple quotient sightings must share one head. For a fixed odd q coprime to 3, the head selects at most one phase block. On six sites of a halving path, mod 5 admits (0,4) and (1,5) separately but not jointly. The first seam for q=2^k−1 can arrive after precisely k strict halvings for every k≥2.

**Read together.** [Same-address descent](README.md) supplies the retained word and carry; [across-fold seams](../cross-fold-seams/README.md) supply the hostile case of coarse overlap lacking its phase. Compare the archive's [common-future clock barrier](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_clock_holonomy_20261007.md): a true common future carries exact clocks and integer equality, unlike an equal ring quotient.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/a8c84f40d02c63ef5a43045e4b8b61f3674789e6/research/collatz-signed-multiplication-table-joint-seam-law.md). No Collatz convergence claim.
