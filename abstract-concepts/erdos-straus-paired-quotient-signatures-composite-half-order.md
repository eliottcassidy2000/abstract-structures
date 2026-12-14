# Paired divisor moves have a quotient signature

**Carrier:** Fix one Erdős–Straus denominator and project its legal signed factor moves onto the odd sheet of C₂×C_L. Each prime factor occurrence is a resource that can be used once, with either sign.

**Move:** One odd block and even blocks built from disjoint occurrences preserve the required sheet. For every quotient C_h of C_L, record the sum of each whole block's projected size minus one. If every coordinate reaches h−1, Kneser's stabilizer cut forces the entire odd sheet and hence the antipode. The same matching must satisfy all coordinates: separately optimized witnesses across quotients don't compose.

**Test:** At p=319201, x=79808, and q=31 the square moves all disappear mod 3. The odd pair covers that quotient and the fixed pairing also meets the mod-5 and mod-15 budgets. The signed walk converts to an exact unit-fraction identity. This is a sufficient row test, not a theorem that every prime has a suitable row.

[Proof and replay](https://github.com/eliottcassidy2000/math/commit/750c27be0b139ed346bffd266749650287e4c8e5).

**Target-aware quotient gate.** To certify at least one of the two denominator types, retain the legal targets in the chosen parity layer, including inversion. Require c_h ≥ h − |image(T) in C_h|, not h−1. If the packet sum misses all targets, its stabilizer forces it to miss their images too, which contradicts Kneser at that threshold. When the three sites 0,±t share a prime-order layer, score L−3 suffices; separate checks would ask for L−1 and L−2. At p=2657, x=670, three copies reach score 8 on C_11, strictly below both separate size thresholds. [Proof](https://github.com/eliottcassidy2000/math/blob/774e78737dff32d75f5153553e9a3a5ffcd430f1/research/erdos_straus_target_aware_packet_quotient_bound.md) · [Replay](https://github.com/eliottcassidy2000/math/blob/d846c4ec0e08f82a9c8e112db03bad9d0c7be70f/research/erdos_straus_target_aware_packet_quotient_bound.js). Row certificate, not an all-primes result.
