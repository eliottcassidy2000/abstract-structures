# A square-sum contact is not a divisor-row witness

Start from [square-sum endpoints](../concepts/square-sum-endpoints/README.md) and the [divisor quotient mark](../concepts/divisor-symmetry-unit-quotient/README.md). Freezing the first 25 primes leaves isolated ports 37, 43 and 67. Their first exits are 107, 101 and 257. The [private-exit analysis](https://github.com/eliottcassidy2000/math/commit/75d27e7c1cb263075b5a9a81ebb856c9289bb436) distinguishes the shared 107 contact (also incident to 89) from the first private exit at 863.

* **Carrier:** a literal prime contact p+q=4k², giving the same denominator k² in two differently marked Erdős–Straus rows.
* **Move:** orient the contact; the target prime and the opposite modulus switch. Read quotients of divisors of k², not just the square label.
* **Defect:** 37→107 fails but 107→37 works; both directions fail for 43↔101 and 67↔257. Replacing 107 with the private exit 863 leaves the asymmetry: 37→863 fails and 863→37 works (225,5400,186408). Primacy, isolation and private attachment do not imply a positive row.
* **Reusable obstruction:** for p≡1 mod 4, if every prime factor of k splits for the quadratic character mod p, reciprocity puts the divisor quotients in the +1 half modulo 4k²−p and both needed multipliers in the −1 half. Composite opposite moduli are allowed.
* **Scope:** the two-prime alphabet {2,3} excludes about log(p)/(4 log 2) eligible first-denominator rows at p≡1 mod 24. This is a negative filter, not a solution or a claim all square rows fail.

[Proof and replay, including the original three first exits](https://github.com/eliottcassidy2000/math/blob/9466a99bdf50ebd3a995f7e73c1420e3daf76335/research/erdos_straus_square_rows_prime_exit_reciprocity_20261213.md).
