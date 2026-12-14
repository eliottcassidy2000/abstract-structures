# A named path is an invertible parity encoder

Start from the [fixed-origin parity toll](gilbreath-fixed-origin-parity-toll.md) and the [terminal-band expiration theorem](https://github.com/eliottcassidy2000/math/blob/4e047362f90036806e000a3fa88504d27cde4519/research/gilbreath_fixed_terminal_band_all_path_budgets_diverge_20261214.md). The latter uses structure of actual primes when band size and budget are fixed. Here the question is what the path code alone yields with growing bands, in a random or min-entropy model.

Let a binary top tape have n+1 gap bits on positions 0,...,n. Fix a backward path from the apex: at each step remove the left or right endpoint of the current interval, ending at a singleton j. Write its n skipped-sibling parity bits in removal order, followed by the final singleton's bit. This is an invertible linear coordinate change on the top tape.

At a deletion, the skipped sibling's interval contains the endpoint being deleted and otherwise only indices not yet deleted. The Pascal coefficient of that endpoint is exactly 1, whether the endpoint is on the left or right. Thus the matrix of the code in removal order is upper triangular with unit diagonal. Decode in reverse order, using a single XOR (the four-vertex chart) to recover each disappearing endpoint from its named sibling bit and the already recovered coordinates. No equality of different paths is asserted. The skipped-sibling toll is exactly the Hamming weight of the first n readout bits.

## A growing-band guarantee under a precisely stated input assumption

Suppose the random tape has maximum atom probability at most 2^(-(n+1)+D), so D measures its min-entropy loss from fair bits. Then for any fixed path the chance of skipped parity toll ≤K is at most

    2^(D−n) * sum_(i=0)^K binom(n,i).

If the endpoint lies among the last r+1 positions there are exactly sum_(j=0)^r binom(n,j) possible path words. A union bound therefore multiplies the previous answer by that count (and can be capped at one). The same holds for the first r+1 positions. More generally for a prescribed terminal set J, use sum_(j in J) binom(n,j). The estimate uses no independence between paths and hence does not incorrectly combine individual path minima.

For r=floor(ρ n), K=floor(κ n) with 0≤ρ,κ≤1/2, the upper bound is 2^[D−n(1−h(ρ)−h(κ))], where h is binary entropy. In particular it is exponentially small under iid fair top bits whenever h(ρ)+h(κ)<1. At r=o(n), any fixed κ<1/2 works under D=o(n). Opposite endpoint colors also give a cheap check on the parity of the allowed toll. The per-path count is exact under fair inputs, and is attained in the min-entropy bound for a specified path as long as its right side is at most one, by allocating the maximum atom mass on its cheap tapes first.

This supplies rates and growing bands in the surrogate, not a prime-side claim. Actual anchored prime tapes are deterministic. To transfer a rate, one needs a distribution estimate or structural exclusion for this *union of triangularly decoded low-weight codes*. Independence of two rib reads is not enough, and the path-count bound does not control the moving middle with a nonzero toll fraction.


## Positive integers: exact full-branching test on a straight route

[Factorial budget for straight inversion](https://github.com/eliottcassidy2000/math/blob/532ef5bceb0b695b5394d2bacbfc657f02255b18/research/gilbreath_straight_inverse_full_branching_factorial_budget_20261214.md): the unsigned sibling list v is the left edge of the new gaps. Its maximal inverse multiplicity is attained precisely when v_t strictly exceeds the binomial envelope of all later v's. The least fully branching positive bill grows factorially; when the last positive toll sits at a fixed depth r, it instead grows as a polynomial of degree r. This certifies failure of full saturation under log-scale budgets but not enough loss in multiplicity to improve the all-route sieve.


## Actual-prime almost-all toll near the prime-gap scale

[Rescaled whole-bill sieve](https://github.com/eliottcassidy2000/math/blob/427a638ebe8bbbf5a2bc061f9740729ecc5656af/research/gilbreath_typical_origins_near_prime_gap_scale_toll_20261214.md) applies to all turns. Set L=log X, ell=log log X and take log log ell = o(q), q≤log ell. For almost every actual prime origin every route pays >L exp(−q) by depth floor(q/log 2). The arithmetic moves are to shrink the packet to about q³ and keep the extra prime's factor in the tuple sieve; no new inverse entropy claim is needed. A growing exceptional set of origins and heights above the toll are still outside the test.
