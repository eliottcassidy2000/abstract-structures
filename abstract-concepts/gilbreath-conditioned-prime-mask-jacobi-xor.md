# One Jacobi bit turns the conditioned prime-mask oracle into XOR

The [conditioned palette ratios](https://github.com/eliottcassidy2000/math/blob/3b2121a5bbecbd665707f8bbe360f22fdae0f1d9/research/gilbreath-conditioned-apex-ratios-one-bit-prime-mask.md) permit every group S of sites to be read at the same length n=P+3. Reduction mod 2 makes the oracle an OR: any positive number of primes gives zero. A different one-bit reader gives the **parity** of the prime count, with no saturation, using one fixed modulus and no primality decisions when choosing it.

Write M=P/4 and index j=0,…,M−1. The local integer ratio factor at j is 2(2(M−1−j)+1), included iff j is both in S and prime. Take an odd positive Q with
```
Q ≡ 5 (mod 8),    Q ≡ 1 (mod lcm(1,3,5,…,2M−1)).
```
CRT supplies Q. It need not be prime and need not be factored. Every possible factor is a unit modulo Q. The Jacobi symbol of 2 is −1 by the supplementary law. For each odd part d, quadratic reciprocity for Jacobi symbols gives (d/Q)=(Q/d)=1: Q is 1 mod 4 and 1 modulo d. Thus the single bit (R_S/Q) equals (−1) raised to the number of primes in S. Its numerator can be reduced modulo Q before computing the symbol. This means only a one-bit **output** is needed, not that the ratio's binary precision is one bit.

## The resulting error budget is exactly binary coding

For an arbitrary mask of M sites, a fixed bank of these reads is precisely a binary matrix applied to that mask. Conversely every binary matrix is physically implemented by taking the row supports as the selected groups, with the complement LCM guards of the original construction. Hence arbitrary fixed binary linear encoding is possible at one palette length and one Jacobi modulus.

For example, to recover an unrestricted mask despite one adversarial wrong Jacobi bit, the sharp nonadaptive number of reads is the least N with
```
2^(N−M) ≥ N+1.
```
Necessity is the volume bound on disjoint radius-one balls around the 2^M output words. For sufficiency put r=N−M and choose N distinct nonzero binary columns of length r, including the r identity columns. Their kernel is an [N,M,≥3] binary linear code: the checks have full rank, and no weight-one or weight-two word can vanish. Encode by a generator matrix of this kernel and read its rows. No change to the lcm conditioning or ratio arithmetic is needed. This is a reconstruction and noise budget for the abstract mask; no claim of efficient evaluation of the density oracle, an actual prime-run estimate, or a solution to the Fermat-prime problem follows.
