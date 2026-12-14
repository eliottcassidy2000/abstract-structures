# Erase individual outliers to sharpen the near-depth scalar clock window

The [short-block dissociation argument](https://github.com/eliottcassidy2000/math/blob/736656ad6adb6475ad2489e2174efbe8fe574017/research/gilbreath_lucas_gate_dissociation_scalar_clock_near_depth_20261214.md) gives full scalar coverage with the actual input gaps and freely chosen signs in a single frozen comparison layer. Its window can be widened by allowing bad sites to be erased **inside** a block rather than discarding every block containing one.

**Claim.** Fix η>0 and any 0<c<log 2. For sufficiently large N, every prime in
```
 (1/2+η)N ≤ p ≤ N − N exp(−c log N/log log N)
```
has full scalar coverage in this same one-layer model. No claim at or beyond c=log 2 is made, or about actual comparison signs. If the interval is empty the statement is vacuous.

Write u=N−1−p and use the first Lucas block of length u+1. Put L=log N and B=ceil(L(log L)^2). The actual gap mass is O(u log u), so only O(u/(log L)^2) sites have absolute input difference exceeding B. There are also o(u) literal zeros, by the same fixed-depth zero sieve as in the linked argument, uniformly since the minimum u tends to infinity. **Erase each such gate individually:** keep its sign fixed, and use coefficient zero for it in all difference tests. A uniformly random or independent prime-gap model is not used.

Choose a fixed β<1 with c<β log 2, then choose a fixed δ>0 with c<(1−δ)β log 2. Partition into blocks of length K=floor(β L/log L). Since only o(u) sites are erased, all but o(u/K) blocks retain at least (1−δ)K gates. The key point is that the original K-site rational-function basis still applies, with coefficient zero at the erased positions. So the number of collision-prone starts is bounded exactly as before by K(2B+1)^K=N^(β+o(1)). This is o(u/K) even at the smallest u in the displayed window. The triangular evaluation is valid because u+K<p by the fixed margin η. Every other block has at least 2^floor((1−δ)K) different subset sums on its retained gates.

There are ≫u/K disjoint good blocks. By the prime-field sumset inequality their sumset is all F_p once (u/K)(2^floor((1−δ)K)−1)≫N, which follows from (1−δ)β log 2>c. The frozen signs at erased sites only translate the result. Thus every target uses one board, without pretending that a genuine comparison may be freely switched. Relative to discarding whole blocks, this makes the logarithmic coefficient in the exponential proximity to N approach log 2. The marked erasures are the information that matters; their locations are kept throughout the collision test.

The result rules out another support-only strategy for localizing the true prime wall. It is an unconditional statement about actual inputs, still with a programmable comparison layer, not a proof of the wall remainder.
