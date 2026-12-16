# A fixed point lets a growing gap word pass infinitely many wheels

- **Carrier:** A finite word of full Pascal blocks, copied with geometric scale R^n after a finite prefix.
- **Mark:** Preserve the word's internal offsets B, total advance D, and prefix endpoint T.
- **Composition:** Successive addresses are c* + R^n(B+D/(R−1)), where c*=T−D/(R−1).
- **Read and repair:** The omitted fixed residue survives all but the prime divisors of finitely many explicit numerators and of R(R−1). One common scale eliminates these exceptional wheels; the separate ternary mark is already legal and is not rescaled by 3.
- **Scope:** [Proof and exact infinite example](https://github.com/eliottcassidy2000/math/blob/d1c65aa45edf72152ec1e6a543e674a06e77193b/research/gilbreath-mixed-pascal-infinite-trains-exact-base-two.md). In this model strict local hits require the next gap to more than double, and choosing a k-block word with R=2^k+O(1) proves the optimal exponential base 2. This does not realize consecutive primes, retain an unscaled prefix, or supply one origin for infinitely many prime constraints.

Compare the [two-hit primorial lock](gilbreath-two-hit-primorial-lock.md): the lock is a finite optimality reduction; the fixed point controls an entire infinite progression of growing words. Both preserve the actual joined endpoint instead of restarting the wheel at each block.
