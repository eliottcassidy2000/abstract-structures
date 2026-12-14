# Eliminate a hidden Pell mark to bound overlap of CRT events

**Carrier:** named congruence events over a profinite unit, each with a physical modulus, a scale, and a path mark. The sum of their densities is a first moment, not the density of their union.

**Operation:** encode the proposed shared residue by a polynomial whose coefficients retain the scale. Two compatible congruences make that residue a common root modulo the gcd of the moduli, so the gcd divides the resultant. At equal scales use the finer carrier: both primitive roots obey R(R²−1)=1, hence equality of their squares forces equality of the marked roots modulo the gcd.

**Failure test:** counting the classes without checking compatibility proves neither independence nor the union density. Identical scales make the resultant vanish, so the root-level argument is needed there. Letting the scale menu grow also requires pricing the resultant growth; it is not the same as a bound for a fixed scale.

**Witness:** first nonordinary Erdős–Straus Pell rung. The cubic eliminant for scale g is T³−2gT²+g²T−g³. Distinct scales impose an O((g+h)^9) overlap price. This and an averaged totient weight give an exact growing-menu Haar union asymptotic, and the correct logarithmic order for the unrestricted tail. [Proof and assumptions](https://github.com/eliottcassidy2000/math/blob/9892afc4d7064f633a68c755121a5f74b3bd032e/research/erdos_straus_cubic_pell_growing_scale_haar_tail_20261214.md).

**Related inversion:** the Pell congruence gives Q u²=s² and Qsu=1 modulo the row modulus, so Qs⁴=1. The complementary scaling divisors g and S/g therefore give reciprocal residue marks. This is a symmetry of the marked fiber, not an independence statement.
