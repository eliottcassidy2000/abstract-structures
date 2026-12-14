# With two units of headroom, the terminal prime wheel measures the length of the last black cone

Combine the [first-failure terminal collar](gilbreath-first-failure-terminal-collar.md) and [forced residue locks](https://github.com/eliottcassidy2000/math/blob/364ae643d15d4490170b97b8abc98e5c23aff633/research/gilbreath_prime_gcd_fences_and_late_tolls_20261214.md). This is an all-depth exclusion for one height channel, not the entire height-six tier.

At a first anchored wall failure of height h≥2 and depth d, let s be the last earlier black depth. The wall at depth two is 1 and depths at most two are binary, so s≥2. The first-failure collar gives the unique last positive toll, exactly 1 in the step out of row s, from the height h+1 rightmost cell in that row.

Suppose the raw origin has height G=h+2. The whole route pays only two units. Since top gaps are positive, the first step must pay the one other unit immediately. Up to reflection the first pair of top gaps is therefore (h+2,1), congruent to (1,1) modulo h+1. All steps between this pair and the rightmost height h+1 cell in row s are free. For such a step, its sibling depends on the new endpoint and previous gaps, all 1 mod h+1. That sibling is congruent to ±(new gap−1) modulo h+1: after one difference only the extreme term can be nonzero mod h+1. So the zero sibling forces the new gap also to be 1 mod h+1. Induct in either direction. The entire terminal block of s+1 raw half-gaps (indices d−s through d) is 1 mod h+1.

For every odd prime divisor q of h+1, the corresponding s+2 consecutive primes advance by 2 mod q. If they all exceed q, this implies s+2<q, since any q consecutive terms of that modular progression exhaust the q residues. Equivalently s≤q−3. If the block includes q, inspect the actual beginning through that prime rather than applying the reduced-residue argument to it.

**Height six to height four is impossible at the first failure.** Here q=5 and s≥2, so the marked support must include 5. With the odd primes indexed starting at 3, a block of at least four primes containing 5 necessarily includes the step 7→11 of half-gap 2, contrary to the required class 1 mod 5. Alternatively for a block above 5 the bound s≤2 combined with the actual wall value 1 at depth three already suffices to bound d≤3. This leaves the possible channels 6→3 and 6→2, plus higher origins.

This uses a single marked route plus the prime wheel on its actual support; it does not assume that a wheel-admissible tape is a prime tape, nor does it count disjoint candidate packets as independent.
