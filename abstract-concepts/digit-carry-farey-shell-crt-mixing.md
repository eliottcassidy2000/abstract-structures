# Pool slow CRT addresses across denominators, not just within one modulus

**Carrier.** An exact digit histogram with a fixed suffix. The exchange frequency of adjacent digits is a reduced fraction, and disjoint swaps multiply it by b².

**Mark and move.** Record the first base-b² digits of each orbit and mark where the phase is not near an integer. Each unmarked run has only two possible digit histories. In a shell of denominators up to R, a word slightly longer than 2 log_(b²)R identifies one reduced fraction in the whole shell by Farey separation. Multiplication by b² preserves the denominator, so Hölder pools the sparse word list over digit blocks without paying for each modulus separately.

**Read.** The per-modulus guarantee runs to exp(c k/log k), and resonances obstruct uniform guarantees beyond it. The shell estimate nevertheless reaches exp(c k) except for a stretched-exponentially small fraction. The same good set works for all typical histograms and fixed suffixes. Near uniform digit counts let one bound the true integer mass on exceptional moduli by counting progressions before conditioning and dividing by only a polynomial histogram cost.

**Scope.** This evaluates a power-sized integer-carrier two-radix triangle. It does not insert either prime indicator or solve Hardy–Littlewood. [Proof and shell audit](https://github.com/eliottcassidy2000/math/blob/a7bbf47742296f2d4b162e3df19dc5c9159fc578/research/hardy-littlewood-fixed-digit-histogram-near-linear-log-crt-range.md).
