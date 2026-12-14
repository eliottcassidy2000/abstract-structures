# One mixed cyclic count tests the shared Tate rescaling

**Source and target.** For finite prime-to-residue-characteristic split Tate torsion, compare the individual paired classes of tame inertia and Frobenius with their joint class. The separate inertia and Frobenius square rescalings need not agree at the overlap precision.

**Operation.** Raise Frobenius to a power that lifts its Kummer coordinate to the inertia valuation if necessary. Then choose the inertia exponent to cancel the combined entry at the highest visible overlap. A single cyclic fixed-vector count tests whether the other candidate has the same cancellation. It is a pairwise separator, not a single preselected query for all parameters.

**Preservation and loss.** All word counts recover the common unit orbit, not the common square orbit. The two generator conjugacy classes supply the square information. Over Q_101 at level 125, all unpowered mixed counts agree for the two examples even though the fifth Frobenius power gives a separator.

**Archive transfer.** The [A203069 perfect rank-four seam](https://github.com/eliottcassidy2000/math/commit/20b9483509f7f8b5885380e2a4ac7c7ecc29739e) separates the arithmetic filter from the shared affine coset. The same separation here isolates the mixed comparison that survives under a scalar count. This is a local diagnostic, not a transfer of an A203069 bound or a global height estimate.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/11dfab45620e4d68a5eb89d4e7b6032e29303aa8/research/tate_finite_one_mixed_cyclic_fixed_count_erdos_20261214.md).
