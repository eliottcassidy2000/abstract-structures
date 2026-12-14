# A two-unit odd first failure prescribes the entire reversed top parity word

Combine the [Mersenne off-wall ramps](https://github.com/eliottcassidy2000/math/blob/db4fde1c2e9b70865248d1fce1cfddd31c225a6b/research/gilbreath_mersenne_two_unit_all_wheel_ramps_20261214.md), the [two-unit wheel test](gilbreath-headroom-two-prime-wheel.md), and the [first-failure terminal collar](gilbreath-first-failure-terminal-collar.md).

Suppose a first wall failure of odd height h≥3 at depth d has source h+2. Write s for the last previous black depth. Its terminal support consists of s+1 half-gaps all congruent to 1 mod h+1. In particular they are all odd. Let r_j=b_(d−j) be the reversed top half-gap bits on 0≤j≤d. Then

    r_0=1;   r_j = 1 + [s is a binary submask of j−1]   (1≤j≤d),

with addition in F2. Thus this mechanism prescribes every top parity, not merely a period after matching the latest few gaps. The formula applies also to the Mersenne exception h+1=2^k for which off-wall wheel-admissible ramps exist.

Proof: the last-black strip in row s is (1,...,1,h+1). Read in reverse, its bit word is (0,1,...,1) because h is odd. Set u_j=1+r_j. The first s+1 entries of u are zero. For j≥s, the coefficient at j of (1+z)^s U(z) is the reversed row-s bit at j−s: this is the usual XOR read of the reversed top, since subtracting the constant word contributes zero across s≥1 differences. Hence that product agrees through degree d with z^(s+1)/(1+z). Invert the power of 1+z as a formal series to obtain U(z)=z^(s+1)/(1+z)^(s+1) through degree d. Its coefficient at j≥1 is binomial(j−1,s) modulo two, with zero when j−1<s. Lucas yields the stated submask formula.

This can be tested without knowing h or the geometric turn sequence: if P is the least power of two above s, each positive-index reversed residue class modulo P is now prescribed exactly. There are exactly 2^(log2(P)−popcount(s)) zero bits in each full positive-index P-block. The exceptional index 0 is marked, not wrapped around. For example, the anchored bits b_0,b_1,b_2=(1,1,0) imply that s is a submask of d−3 but of neither d−2 nor d−1 for d≥3. The exact parity template, plus the already required terminal mod-(h+1) progression, is a potential joint sieve that the unanchored ramp alone cannot test. No uniform prime exclusion is claimed.

## The first seven actual gaps already veto this template, at every depth

The exact anchored top half-gaps (1,1,2,1,2,1,2) come from the consecutive primes 3,5,7,11,13,17,19,23. Thus at forward indices i=0,...,6 the zero-bit pattern is precisely i=2,4,6. At depth d≥7 all those indices correspond to positive reversed indices, so zero is exactly the test that s is a submask of d−i−1. Put m=d−3. Then m, m−2 and m−4 must all contain the bits of s, while m±1 and m−3 must not.

If m is odd, the failure of m−1=m with its lowest bit cleared forces s odd. If m is even, m+1 contains all its bits, contradiction. Therefore m and s are odd; write m=2u+1, s=2v+1. Now u,u−1,u−2 all contain v (the consecutive submask hits obtained by keeping only the odd positions i=2,4,6). This alone is possible, so the first seven bits do not yet provide an exclusion; they reduce the first three hits to three consecutive tests for v. A genuine contradiction requires an additional anchored bit that breaks the consecutive-hit geometry. The finite seven-bit reduction is provided only as a filter.
