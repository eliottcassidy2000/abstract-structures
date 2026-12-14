# Two overlapping prime collars can share their residues and first signs but have opposite second comparisons

The [common-sign zero-strip atlas](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_triangular_seed_shared_sign_zero_strips_20261213.md) shows why separate odd-clock acceptance is weaker than shared sign acceptance. Here is a two-layer alias on **actual consecutive primes**. It also retains both overlapping first comparisons, not just each comparison's individual feasibility.

| Consecutive primes | Half-gaps | Two first fold outputs | Second fold |
|---|---|---|---:|
|2083, 2087, 2089, 2099|2,1,5|1,4|3|
|2971, 2999, 3001, 3011|14,1,5|13,4|9|

The four prime labels agree modulo 24 (19,23,1,11). Thus the three half-gaps agree modulo 12 (2,1,5) and the first fold outputs agree modulo 12 (1,4). The signs on the two overlapping first comparisons are identical: a fall and then a rise. Yet the next comparison is a rise in the first block and a fall in the second. In fact the right two half-gaps are identical as integers; all ambiguity is the left first fold's discarded quotient. Trial division to square root proves primality of the displayed endpoints and verifies the consecutive intervals.

## Minimum comparison information for this overlap

Write the left and right nonnegative first-fold heights A,B as Mq_A+a, Mq_B+b, with a,b in [0,M−1]. Keep the trit sign(q_B−q_A), not the two individual quotients. The second sign is the trit if nonzero and otherwise sign(b−a). This is exact for any M: the residual difference is strictly smaller than M in magnitude and cannot overturn a nonzero whole quotient difference. Then the second output modulo M is obtained by applying that recovered sign to b−a. The trit is sufficient for **this** gluing, not automatically a sufficient state for subsequent folds at larger heights. The two prime blocks have q_B−q_A equal to 0 and −1, while their entire modular first-fold read is identical. This is the marked carry which the four-vertex XOR parity chart cannot read: both second outputs are odd, but the directed comparison and their residues modulo 12 differ.

A next actual-prime test is to derive constraints on successive quotient-order trits inside a putative first-failure collar, where the first layer comparisons share a marked parent. The example rules out substituting simultaneous local residue admissibility for that transport, even when the marked inputs overlap and each first sign is supplied. It does not show a wall failure or a general alias for every modulus.
