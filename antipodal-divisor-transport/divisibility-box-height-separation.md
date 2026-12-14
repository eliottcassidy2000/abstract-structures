# A divisor box survives shared factors above an explicit height

The [frozen-box minimum](frozen-box-minimum.md) uses exact valuations so that C and U are coprime. Combine it with [the small 11/23 collision audit](https://github.com/eliottcassidy2000/math/commit/4f2f0560b306ad365dfe43f084e6621d6ab3d52d): **coprimality can be replaced by height separation**.

Let X=CU, C a divisor forced by a progression (not necessarily the full valuation part). For a prime input P larger than the residual r, take the centered comparison ratios
    P^x · (D/C) · U^z,   D|C², x,z∈{−1,0,1}.
Every such ratio is physical, by adding exponent intervals from C and U, even when those supports overlap. The P exponent is identifiable since P∤X. If two ratios with equal P exponent and different z coincide, the quotient of two divisors of C² equals U or U². Consequently U≤C² and every prime dividing U must divide C. For U>C², or whenever U has a prime outside C, the box is injective and remains so after reciprocal pairing.

Therefore any finite bank with known forced divisors C_i, not exact valuations, has its finite-box lower bounds uniformly once P>max_i(4C_i³−r_i) and above the residuals. Below the bound only finitely many C_i-smooth U_i have to be checked for collisions. The finite-box count still depends only on P modulo the row and U ≡ P/(4C) there, for units. No prime-tuple hypothesis is used for this bound. The earlier conditional equality statement is separate and uses prime cofactors.

This is a marked-height rule: the two exponent coordinates can share a prime, yet still be distinguishable by their actual integer values. The bound is about multiplicity at successful or failed fixed rows, not universal coverage for Erdős #242.