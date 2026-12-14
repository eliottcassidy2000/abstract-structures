# The Lucas summand graph detects fresh-square Type II terminals

**Carrier.** The [May summand-graph session](https://github.com/eliottcassidy2000/math/blob/e992a76d60dac6308eecc55ff4983922f50751b4/07-reflections/lucas-summand-graph-zeckendorf-geometry.md) identifies the nonconsecutive Fibonacci pair into each Lucas value, for example `(2,5) → 7` and `(13,34) → 47`. Use standard indexing for these values: they are the fourth and eighth Lucas numbers with (L_0=2,L_1=1).

**Mark.** In the fixed Type II prefix, a terminal row modulus has a fresh prime square (q^2) and the earlier rows retain exactly the cofactor times (q), for (q>m). The terminal-compatible divisor pair must sum to a multiple of that shared part.

**Move and defect.** Apply the Vieta jump on the two divisor factors while fixing the cofactor, the sum multiplier and the product slack. Positivity and a smallest pair force all three parameters to one. The congruence then forces numerator five. The surviving jump is the odd Fibonacci subsequence, so *the named summand pair* is what realizes the terminal row, not just the Lucas value. [Proof and scope](https://github.com/eliottcassidy2000/math/blob/8568168a06ab1c20cd2e3edf8fb7637ccd780aa2/research/erdos_straus_fresh_square_complete_lucas_descent_20261214.md).

**Limit.** The translation is exact for fresh-square terminals in this specific prefix and for primes above the fixed numerator. It does not settle how many Lucas primes exist, handle arbitrary prefix choices, or prove the full unit-fraction conjecture.
