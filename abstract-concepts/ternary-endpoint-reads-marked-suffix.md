# One endpoint read recovers a marked suffix

**Input:** affine maps of a marked p-adic chart, each increasing common precision by one, and with different next digits for different letters in a chosen alphabet.

**Move:** read the last letter from the smallest chart where branches separate; apply its inverse, dropping exactly one digit. Two words differing after a common suffix of length s have endpoints at valuation exactly s+1. The mark is the alphabet, not an independence assumption between clocks.

**Arithmetic realization:** signed Collatz odd-hop exponents in distinct odd residue classes modulo six. The persistent mod-three chart makes them separate modulo nine. Modulus 3^(r+1) reads r gaps and is sharp in this class. A restricted {1,3} alphabet also supports a translated-interval occupancy bound of power 0.550110749. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/7a8a3fe5cb1bb5cafe0fd953b102f06ed6bad5ec/research/collatz-bounded-gap-ternary-endpoint-isometry.md). The bounded alphabet is not forced on arbitrary escaping orbits.
