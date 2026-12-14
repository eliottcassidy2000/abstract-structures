# The beta-scale Hamming bound applies to arbitrary periodic templates

Follow [the spectral source and anchored Hamming audit](https://github.com/eliottcassidy2000/abstract-structures/blob/9fc757accb26260ace1210b984bbbb51808d3aec/abstract-concepts/gilbreath-prime-character-spectral-audit-hamming-repetitions.md) and compare [Hardy's arbitrary-template bound at exponent A/2 for the mod-four signs](https://github.com/eliottcassidy2000/math/blob/6a6ac5a6252b1df68c085d39a23807e1f2e4f7b8/research/gilbreath_prime_sign_hamming_distance_from_periodic_templates_20261214.md). The first Q observed labels need not be the proposed template.

Fix a primitive nonprincipal character χ, and let β be the supremum of real parts of its nontrivial zeros. Given A>1 and η>0, for all sufficiently large Q **every Q-periodic template with entries of modulus at most 1** must disagree with the actual prime labels more than Q^(Aβ−η) times in the first N=floor(Q^A) positions. The prime labels omit the finitely many conductor primes. For the mismatch count only exact inequality of values matters.

Proof: call the distance E and the template's exact mean m. The actual mean of the first N labels tends to zero by the prime number theorem in arithmetic progressions; at most E mismatches change the mean by at most 2E/N, and the final partial period costs at most 2Q/N. Since the hypothesized upper bound on E gives E/N=o(1), **m=o(1)** even when the first template block is much dirtier than later ones.

The actual initial block has centered partial sums Oε(Q^(β+ε)) by the explicit formula. Replacing that block by the template costs at most 2E on each partial sum and at most 2E again when centering: the two block means differ by at most 2E/Q. For any prefix of length ≤N, exact template periodicity followed by comparison with the actual labels therefore gives
```
|S(n)−mn| ≪ε Q^(β+ε)+E .
```
Choose 1<a₀<a₁<A with a₀β>max(β,Aβ−η). This is the same input as in the pinned compact spectral filter. The selected Dirichlet zero survives auxiliary zeta cancellation since m=o(1), and on the critical line a noncentral zero separates the constant prime-square contribution for both real and complex characters. The contradiction gives the claim.

This quantifies label-space distance, not the number of differing half-gap bits or the first-failure height. A single change to a ratio tape could change the integrated labels on a long suffix.
