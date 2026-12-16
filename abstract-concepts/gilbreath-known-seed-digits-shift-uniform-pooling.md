# Known seed digits shift the marked pooling cutoff exactly

This extends the [uniform marked fold classification](https://github.com/eliottcassidy2000/abstract-structures/blob/9446d2916952b3b27c629bf843b6e48084520959/abstract-concepts/gilbreath-dyadic-depth-uniform-marked-mod-four-eight.md), including its odd-modulus counterpart. Fix depth n≥2. Suppose each seed cell is known modulo h, and the interval reports and desired apex are modulo m. The decoder is told every strict comparison mark, and the menu must work in every marked sector compatible with the supplied seed residues. Put
```
M = m / gcd(m,h).
```
Then the uniform exact menu criterion is the old one at effective modulus M:

- M=1: no interval reports needed.
- M=2: every component balances the Lucas charges (the coefficients of (1+X)^(n+1) modulo two).
- M=4: all even prefix sites lie in a single component and all odd prefix sites in a single component; these may be separate.
- M has an odd prime factor or is divisible by 8: the prefix graph is connected.

Every case has the corresponding sharp cut condition under errors and erasures: the smallest cut violating the indicated condition must exceed 2e+s.

**Proof.** Write the seed row as b+h z, where b is the supplied vector of residue representatives. With the marks fixed, the apex is an integer linear functional L of the seed. Subtract the known interval sums of b and L(b). Multiplication by h in Z/m has kernel precisely the multiples of M. Hence the information and target become the interval sums of z and L(z) modulo M. This reduction is exact even after imposing strict realizability: starting from a strictly positive realization for any prescribed comparison pattern, scale it by a large multiple of lcm(m,h) and add representatives of b+h z. This gives every effective residue vector in every such sector without changing any comparison signs. Arbitrarily wrong interval answers and erasures give the same ambiguity-cut lower bounds by changing effective residues; reports not even in the required coset can also be flagged as suspect on input.

Without faults or exact extra anchors, the minimum number of queried intervals is respectively 0, half the Lucas support size, n, or n+1. Pairing Lucas charges attains the first nonzero minimum. A separate tree on each prefix parity class attains n, and a full spanning tree attains n+1. Exact separate seed values can be incorporated as free graph edges across their adjacent prefix addresses: an indistinguishable perturbation must have zero difference across those edges. The lower bound with free anchors is realized by perturbations constant on the corresponding components; scaling can be done relative to arbitrary anchors only when their values allow that marked-sector realization. Thus the free-edge method always supplies a sufficient decoder, while its all-sector necessity requires an independent feasibility argument when exact small seed values are fixed.

For the parity promise of the prime-2 wall (first seed gap odd, all others even), h=2. **Modulo 8**, all width-two intervals suffice uniformly in the marks, using n reads; **modulo 16**, they cannot suffice, and one cross-parity interval completes a minimal menu. This is sharp among all strict positive tapes of the stated parity, not among actual consecutive primes and not an integer wall bound.
