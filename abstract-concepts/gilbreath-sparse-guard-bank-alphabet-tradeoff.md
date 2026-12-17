# Sparsifying guards brings the common modulus down to the counting bound

The [quadratic-logarithmic prime-tag bank](gilbreath-guarded-prime-shift-mask-log-squared.md) reads an unrestricted M-bit palette at Hamming distance D using R₀=O(log²(2M)+D log(2M)) exact guarded ratios. The [common-prime folding argument](gilbreath-palette-bank-common-modulus-near-information-scale.md) preserves all those distances using O(M/log(2M)) modulus bits at fixed D. One can keep the same order of reports and use only **O(M/log²(2M)) modulus bits** at fixed D. The improvement comes from changing the bank before folding, not improving the divisor bound for a dense row.

## General tradeoff

For any integer b≥1, the same allowed address/guard model admits a fixed bank at distance D with
```
R ≤ R₀ + DM/b,
log₂ q = O(b + log(2M) + log(2D)),
```
where q is one common prime.

1. In the prime-tag construction, each site is covered by at least D physical rows. Assign it to exactly D of those rows and turn its guard off everywhere else. Row decoding by distinct prime valuations survives taking subsets (the bounded-tail singleton rows already have this property). The guarded incidences now total DM.
2. Replace a row with k sites by ceil(k/b) rows at the same address, with disjoint guards of size at most b. Discard empty rows. The number of extra reads is at most DM/b. Each site still has exactly D reads in which its bit is decoded. A differing bit witnesses at least D unequal row answers between any pair of masks, even if those masks differ in many other positions.
3. A sparse row has at most 2^b distinct answers, each a positive integer ≤(4M)^b. Each nonzero difference has at most b log₂(4M) distinct prime divisors. Across all rows at most R·4^b·b log₂(4M) primes are bad. Choose a prime avoiding them. By the prime number theorem the first good prime has O(log(2R)+b+log log(4M)) bits. With the displayed bound on R, this gives the stated modulus length. Reduction preserves each row's answer distinctions, hence its full error-and-erasure guarantee. This is existence, not an efficient modular decoder.

At fixed D choose b of order M/log²(2M), rounding up and to at least 1. Then R=O(log²(2M)) and log₂ q=O(M/log²(2M)). This is the optimal bit scale **at that report scale**: puncturing D−1 rows leaves an injection of all 2^M masks, so (R−D+1)log₂ q≥M for any fixed bank. Smaller alphabets can cost more reads. This does not close the separate gap between the Ω(log M) lower bound on unrestricted read count and the O(log² M) construction.

The operation is splitting a read that individually identifies every retained coordinate. It need not work for arbitrary exact-product rows whose coordinates lack independent prime tags. The distinction is analogous to splitting a marked finite-space line while retaining previously certified local checks, rather than splitting a quotient observation and assuming its lost labels return. Neither construction establishes which masks occur along an actual consecutive-prime wall.
