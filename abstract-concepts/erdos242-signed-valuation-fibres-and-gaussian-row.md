# Signed valuation fibers recover actual Erdős–Straus multiplicity

[Proof, Gaussian law and replay](https://github.com/eliottcassidy2000/math/blob/d42384711e2dd14bcda82e727b81c14c54a397d5/research/erdos242_signed_divisor_tiles_and_one_row_gaussian_law.md). Instead of counting occupied divisor residues or residue pairs, retain the signed valuation vector in the integer box. At the opposite target the sign-reversal involution divides the witness count by two; the translated target already selects one orientation via the p-adic valuation. Packing disjoint translates of a saturating core gives a lower bound even when one physical prime supplies both core and spare exponents.

At modulus 3 the two characters give an explicit count for the one fixed first denominator (p+3)/4. The shifted-prime small-factor moments give an asymptotically Gaussian log count and the typical order (log p)^(log 3 + o(1)). This measures actual unordered triples, not occupancy or the existence of a solution at every prime. Compare [two-exit safe-prime arcs](erdos242-safe-prime-two-exit-short-arc.md), where the residue output forgets multiplicity.

## Fixed-bank extension

[Joint law](https://github.com/eliottcassidy2000/math/blob/3251e893fd7a64308a98764da083b54fb201b198/research/erdos242_fixed_port_joint_gaussian_and_bank_maximum.md): for any fixed distinct prime offsets q≡3 mod 4, the standardized log counts at x=(p+q)/4 are asymptotically independent Gaussians. Each auxiliary prime chooses at most one row, but the cross terms involve a convergent sum of inverse squared primes. The row families of integer triples are disjoint once p exceeds the offsets, so the log of the bank total has limiting cdf Phi(t)^k. The limit does not control a growing bank or exclude sparse all-row misses.

## Extreme multiplicity corrections

[Joint tail calculation](https://github.com/eliottcassidy2000/math/blob/bf2a46a82525d73d7a2006b206b45c13c2b31f85/research/erdos242_prime_power_correction_joint_extreme_tail.md): in the limiting prime-power correction vector, the upper tail is governed by cubes because log((2a+1)/3)/a is uniquely maximal at a=3. With c=log(7/3)/3, requiring all k log corrections to exceed z penalizes the product of the marginal tails by exp(−2k z log k/(3c)+o(z)). Prime phases compete at each site even though the normalized Gaussians are independent. This is a far-tail result for the fixed-port limiting model, not uniform in the original prime range or an exception bound for the conjecture.
