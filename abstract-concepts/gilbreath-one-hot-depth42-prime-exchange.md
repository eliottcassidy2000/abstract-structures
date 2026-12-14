# A cutoff can stay fixed while the sieve's exchange rule changes

**Carrier.** Gilbreath absolute-difference cones with at most one hot normalized gap digit (≥4). The prefix sums of the gaps tell which prime wheels veto a cone, without using its comparison trace as a substitute for the wheel.

**Invariant.** At each proposed depth, the prime test sets that cool every cone are exactly the hitting sets of the complete veto sets of the cone witnesses. Minimal veto sets are sufficient to retain the entire test-selection problem; replacing them with individual prime hit counts loses the correlation.

**Failure witness.** At caps 11 and 12 the first binary depth stays at 42. The mandatory primes are 3, 5, 7, 11 and 19. At cap 11, either 13 or 17 finishes the sieve. At cap 12 a new veto edge {13,23} appears, so saving 13 now costs both 17 and 23. Witness: `0132101232131231313212220221232101c21232122` (c=12).

**Transfer.** Compare the four-hot and two-hot prime exchanges and the shared-offset erasure problem: the same hitting-set representation works, but erasures change each witness edge before the hitting-set step.

[Full proof and replay](https://github.com/eliottcassidy2000/math/blob/76a4ef1447622522ed2f49f3c744c1cb3415c5f9/research/fermat_gilbreath_one_hot_depth42_prime_exchange_20261214.md).

**Cap 13:** The first binary depth rises to 43. Each of 3, 5, 7, 11, 13 and 19 has a singleton-veto witness at that depth, making the bank unique. Six admissible oriented witnesses remain one depth earlier. [Cap-13 proof and replay](https://github.com/eliottcassidy2000/math/blob/e30ba8a46a9a2ec6c197341467c2c71d8aaa8061/research/fermat_gilbreath_one_hot_cap13_depth43_20261214.md).
