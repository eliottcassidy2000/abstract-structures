# Exact parity repair of two anchored orders at a dyadic shelf

The [mismatch edit decoder](https://github.com/eliottcassidy2000/abstract-structures/commit/35c98671a37b212fe1fdfb6b28da2e3ebbecbcb8) repairs a necessary condition. At dyadic depth P one can price the **entire two-order parity condition**, rather than just the mismatch. Take a raw parity word b of length n+d with n>P and d>0. The target is that both prefixes of lengths n,n+d have palindromic depth-P rows. This is equivalent to parity agreement of both edge driver tails, by invertibility of the mod-two Pascal transform. It still does not assert equality of their full integer heights.

Set M=n+d−P. A repaired depth-P word z of length M must be d-periodic, since its prefix of length M−d and the full word are both palindromes and one can compose their reversals. Conversely a d-periodic z makes those reversals identical as index maps modulo d: they send an index to M−1−i and M−d−1−i respectively. Thus the only additional requirement is that the d phase bits be invariant under the involution i ↦ M−1−i mod d. There are at most 2^ceil((d+1)/2) such phase words: the involution has one fixed point for odd d, and either zero or two for even d.

For each candidate z solve for raw edit bits u along the P chains:
```
u_i xor u_(i+P) = z_i xor b_i xor b_(i+P)  (0≤i<M).
```
This is exactly the dyadic identity D^P=1+S^P, with no condition dropped. On each chain integrate from a zero initial edit, then retain the cheaper of the resulting word and its complement. Sum the chain costs and minimize over the reflection-invariant phases. The resulting minimum is exact, and reconstructs the raw edits in O((n+d) 2^ceil((d+1)/2)) arithmetic operations, independently of the value of P in the exponent.

For adjacent orders d=1 there are only two candidates, the constant depth-P word 0 or 1. The edit cost is exact in linear time, with no parity-model enumeration through depth. This makes it possible to audit the entire two-order condition even when the required dyadic shelf grows. Raw bit edits are only an analysis of the parity obstruction, not a procedure for altering actual primes.

[Arbitrary-depth raw edit decoder](https://github.com/eliottcassidy2000/math/commit/e9ca57768224425146e18ce703a136ab1c88ba2f): weighted dyadic halving prices the closest raw tape in a Pascal kernel. The full two-order parity test is linear at every depth for adjacent orders, and exact for wider gaps by reflected phase enumeration. On the first 100001 actual half-gaps, depth 1023 still needs 42218 raw flips for the adjacent pair.
