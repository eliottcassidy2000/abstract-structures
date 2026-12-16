# Exact affine wheel tariff for the cap-18 Gilbreath prime packet

Use the phase-zero packet of the [eight-periodic cap-18 construction](https://github.com/eliottcassidy2000/math/blob/4ea6c8b5110dc92e6ac44853f75d294fb5796072/research/fermat-gilbreath-period-eight-sharp-fourteen-and-prime-wheel-eighteen.md). Its marked positions are x+2jA+C_j, where C_0,…,C_5=(0,0,4,18,34,34) and C_j=70 for j≥6. Fix a positive integer A. Call it **locally admissible** for L tail terms if for every prime p there is some residue of x mod p for which none of the L+6 marked terms is divisible by p. This only concerns prime wheels; even a locally admissible fixed A is not asserted to give any translate consisting of primes, much less consecutive primes.

For L≥71, put P_L equal to the product of the odd primes at most L. The smallest locally admissible A satisfies
```
A_min = P_L · a_L ,  1≤a_L≤13.
```
The exact a_L is found by testing at most 13 multipliers against only the primes in the six-integer interval (L,L+6]. Neither L nor P_L needs to be treated as a free small constant. This sharpens the [known primorial obstruction on the constant-gap tail](https://github.com/eliottcassidy2000/math/blob/d1f88f921c7e66d8379ab1fa0545471e3de187a6/research/gilbreath-cap-eighteen-affine-prime-composite-probes.md) in the other direction: the accompanying head costs only a bounded wheel factor.

## Proof

If an odd p≤L does not divide A, the L tail offsets already cover every residue mod p, so P_L must divide A. Conversely, for A divisible by P_L, every odd p≤L tests just the five offsets {0,4,18,34,70}. These miss a residue for p=3 and 5 by direct calculation, and for p≥7 by cardinality. At p=2 all offsets are even. Primes p>L+6 cannot offend by cardinality.

For L<p≤L+6, suppose A is nonzero mod p. The L tail terms at j=6,…,L+5 omit the next residue 2(L+6)A+70 mod p. To cover that missing residue, some head term j∈{0,…,5} has to satisfy
```
2(L+6−j) A ≡ C_j − 70 mod p.
```
For each j this forbids at most one residue: if the coefficient vanishes, the right side is nonzero because p>70 and C_j≠70. Thus bad A at that prime occupy at most six residue classes. A≡0 is always safe there. The interval (L,L+6] has at most two primes, since its only possible three odd primes would be three consecutive odd numbers, one divisible by 3. For A=tP_L, the thirteen multipliers 1,…,13 are distinct mod every such p, because p>L≥71 and p∤P_L. At most twelve multipliers can fail the joint test. Testing the actual offset set at the at most two primes, rather than just the necessary congruence, gives the exact smallest multiplier.

For a finite check over L=71,…,500, A=P_L works in 425 of 430 cases. Exactly L=82,136,315,316,348 need 2P_L. For example at L=82, P_L≡65 mod 83, and the whole packet covers all 83 residues at A=P_L but only 82 at A=2P_L. This distinguishes the tail-only test from the full head-and-tail wheel.

The finite-complexity prime-forms construction with two variables x,A can be imposed on the admissible congruence classes and still leaves A free to grow. It does not make the fixed smallest multiplier a prime-tuple theorem and does not address consecutivity.
