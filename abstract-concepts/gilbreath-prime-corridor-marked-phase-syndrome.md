# Every depth has a marked phase syndrome

The [dyadic endpoint charge](gilbreath-prime-opposite-block-pascal-support.md) generalizes to all depths: keep only the set-bit positions of the depth in each global column address. Every resulting class has odd defect count between opposite plateaus and even count between matching plateaus. At depth five, the classes modulo eight are {0,2}, {1,3}, {4,6}, {5,7}; none is privileged over the others.

The phase polynomial expanded at z=1 has vanishing Taylor coefficients before the given depth, and the next coefficient is the endpoint contrast. Lucas identifies the associated tests with Boolean address monomials. The plateau-pattern indicators are obtained by complementing any marked bits; this preserves the top monomial. Over binary corridors these constraints are complete. A set of phases guarantees an actual defect exactly when it contains the support of an odd-charge test; the smallest such set has size 2^(r−popcount(depth)) for modulus 2^r.

On actual primes, the localized opposite-block constructions consequently give witnesses in each absolute marked class, not just a total count. They still cannot force a specified apex cell. The [equality trie](gilbreath-opposite-block-equality-trie.md) separately classifies when no extra defects occur.

[Proof](https://github.com/eliottcassidy2000/math/blob/97abc1e217b16eb3343357aff17de02c17fbba50/research/gilbreath-prime-corridor-set-bit-phase-charges.md).
