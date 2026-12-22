# Two-clock forest reduction and the sharp three-cycle threshold

**Carrier:** named residual prime-field tame roots, each carrying a positive cyclic depth and one coset label per saturated skipped clock. Original polygon size q≥2. [Two-clock graphic Smith law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a55fcd36fdbf1d3a7391cf5df2af4a6f1d1bd40/research/riemann-project03-two-skipped-clocks-graphic-matroid-full-smith.md); [many-clock consecutive-depth law](https://github.com/eliottcassidy2000/abstract-structures/blob/1680819eebfe1afe763d3f3ca8f04360d5a7bf29/abstract-concepts/project03-many-saturated-clocks-cyclic-depth-fourier-smith.md).

**Move:** choose a maximum-depth forest in the first two clocks' grounded incidence graph. For each rejected root e, subtract the signed sum along its earlier forest path from the full row, not just the two incidence columns. This preserves the unequal diagonal depth lattice. After deleting forest caps, the quotient is the nonforest cyclic module modulo the signed fundamental-cycle matrix of remaining clocks. Apply weighted minors there.

**Invariant:** with first-two coset counts m1,m2, d=gcd(m1,m2), μ=min(m1,m2)/d, each residual coefficient has absolute value ≤μ. Both m_i divide (p−1)/q. Nonzero minors of size≤2 have magnitude ≤2μ²≤p−1, hence are units. Cycle rank≤2 forces pure greedy depth deletion regardless of extra saturated clocks.

**Sharp failure:** q=2,p=460793,m=(239,241,4), three physical disjoint first-two cycles of half-length66,66,106. Third-clock signed rows (66,−1,0),(0,66,−1),(−19,−14,106) have determinant p and a unit 2-minor. All 476 nonpivot roots have literal CRT addresses; equal caps2 leave Z/p. Root-cost optimality not asserted.

**Proof and replay:** [complete reduction and fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94543993ef89bd6a83723ef59ac5535a24acabb1/research/euclid-project03-forest-cycle-reduction-sharp-three-cycle-torsion-threshold.md). Local tame lattice only, not global shtuka existence.
