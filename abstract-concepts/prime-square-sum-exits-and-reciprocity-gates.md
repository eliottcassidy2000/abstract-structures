# A square-sum contact is not a divisor-row witness

Start from [square-sum endpoints](../concepts/square-sum-endpoints/README.md) and the [divisor quotient mark](../concepts/divisor-symmetry-unit-quotient/README.md). Freezing the first 25 primes leaves isolated ports 37, 43 and 67. Their first exits are 107, 101 and 257. The [private-exit analysis](https://github.com/eliottcassidy2000/math/commit/75d27e7c1cb263075b5a9a81ebb856c9289bb436) distinguishes the shared 107 contact (also incident to 89) from the first private exit at 863.

* **Carrier:** a literal prime contact p+q=4k², giving the same denominator k² in two differently marked Erdős–Straus rows.
* **Move:** orient the contact; the target prime and the opposite modulus switch. Read quotients of divisors of k², not just the square label.
* **Defect:** 37→107 fails but 107→37 works; both directions fail for 43↔101 and 67↔257. Replacing 107 with the private exit 863 leaves the asymmetry: 37→863 fails and 863→37 works (225,5400,186408). Primacy, isolation and private attachment do not imply a positive row.
* **Reusable obstruction:** for p≡1 mod 4, if every prime factor of k splits for the quadratic character mod p, reciprocity puts the divisor quotients in the +1 half modulo 4k²−p and both needed multipliers in the −1 half. Composite opposite moduli are allowed.
* **Scope:** the two-prime alphabet {2,3} excludes about log(p)/(4 log 2) eligible first-denominator rows at p≡1 mod 24. This is a negative filter, not a solution or a claim all square rows fail.

[Proof and replay, including the original three first exits](https://github.com/eliottcassidy2000/math/blob/9466a99bdf50ebd3a995f7e73c1420e3daf76335/research/erdos_straus_square_rows_prime_exit_reciprocity_20261213.md).

## The fixed-prime four-edge relay has one usable direction

[Euler's relay](https://github.com/eliottcassidy2000/abstract-structures/commit/ea589ea711bdf7d7dd11eaf1bcec032922440e41) is 43–28181–719–26177–67 with roots 168,170,164,162. The square denominator x is one quarter of the corresponding adjacent sum. Exhausting u,v dividing x and testing u≡−v or u≡−pv modulo the opposite prime q gives:

| Contact | x | Usable prime being decomposed |
|---|---:|---|
| 43–28181 | 7056 | 28181 only |
| 28181–719 | 7225 | neither |
| 719–26177 | 6724 | neither |
| 26177–67 | 6561 | neither |

The positive row uses 1/42≡−1 mod 43 and gives the exact identity 4/28181 = 1/7056 + 1/4734408 + 1/198845136. Neither of the two fixed endpoints picks up a solution from the incident edge. Thus the path's only successful arrow is an interior prime solved using the original port as opposite modulus; an undirected return does not transport the divisor-row certificate to either endpoint. This checks only these four square denominators, not solvability of the primes by other denominators.

For a short exact replay, run the card's divisor test for each consecutive p,q in [43,28181,719,26177,67], in both orders, putting x=(p+q)/4. All products u−sv are below 2⁵³ in these eight tests; use integer cross-multiplication for the displayed unit-fraction identity.

For [two private four-edge prime relays](https://github.com/eliottcassidy2000/math/blob/6cd4d7e189692440156b1d68d38f5625e97ddf13/research/erdos242_prime_relay_eight_orientations_20261213.md) joining 43 to 67, just one of eight directed contacts gives a valid denominator in each case. Both valid directions aim at modulus 43, but the target is the *other* prime (28181 or 857), not 43. The contact graph alone does not indicate which target gets a usable row.

## Many witnesses at the same private exit

[The programmed almost-prime exit](https://github.com/eliottcassidy2000/math/commit/d169b84e15863686dc8d30bcf86e925de71afdd7) hits one divisor residue. [The multiplicity extension](https://github.com/eliottcassidy2000/math/blob/ce0b45f2dfaa445d780ca3e3f88080435e00132c/research/erdos242_private_almost_prime_exits_many_companion_pairs_20261213.md) preserves both divisor targets on the same square row: multiplying by powers of q+1 does not change the mark modulo q but gives distinct positive factor pairs. For each M this supplies infinitely many private almost-prime exits with at least 4M+1 completions of the exactly-one-divisible shape and 2M+1 of the both-divisible shape. In the reverse direction the fixed unit-fraction target has bounded denominators, so sufficiently large exits cannot work in reverse. This is a directional existence theorem for changing almost-prime inputs, not a proof for a prescribed prime.
