# Repairing parity defects by deleting two vertices per bad gap

The [mod-210 priced frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/d5e534fa7aa456d7faa39302f0d68e9df75460a1/concepts/exact-vs-noisy-traces/half-gap-wheel-210-sharp-defect-frontier.md) has initial span/defect exchange rate 14. The rate can be transferred to much larger wheels without computing their weighted frontiers.

**Endpoint-preserving repair.** Let x_0<...<x_(2n) be odd integers, and count E mismatches of their half-gap bits against 1,0,1,0,… (the other phase also works). If E<n, there is an endpoint-preserving subsequence with at least 2(n−E) gaps and no mismatches. No congruence assumptions on x are needed. Local eligibility such as coprimality or primality survives; consecutiveness need not survive.

**Proof.** Any bad gap lies in a block of three consecutive gaps as long as there are at least four gaps. Replace that block by its single endpoint-to-endpoint gap. This deletes two interior vertices. The new half-gap bit is the XOR of the three previous bits. The target block is (a,1−a,a); its XOR is 1−a, but the replacement target is a. For a block with e bad gaps, the new error is 1 xor (e mod 2). For e=1,2,3 this is 0,1,0, respectively. The rest of the target tape stays aligned because two entries were deleted. Thus each contraction costs one pair and eliminates at least one mismatch. Since E<n, either the procedure stops earlier or it reaches the two-gap case already clean. Both original endpoints survive every contraction.

The same proof works for any periodic binary gap template of period m whose one-period XOR is one, for an input of mn gaps: contract a block of m+1 gaps to one, losing one period and eliminating at least one defect. This is a different result from placing a [reset block for an exact periodic parity tape](https://github.com/eliottcassidy2000/math/blob/540b824f76fd313cf12a3cb968ec576563327db6/research/gilbreath-every-periodic-parity-tape-has-a-wheel-reset.md).

## Consequence through prime 23

[Hardy's sharp zero-defect wheel certificate](https://github.com/eliottcassidy2000/math/blob/a7cd04c6ea0e5e9df79cbb755cae60e1b5a72306/research/hardy-gilbreath-alternating-half-gap-wheel-through-23-streaming.md) holds for all increasing strips of primes above 23, not merely consecutive strips. Repair therefore gives the unconditional inequality
```
10771069 S >= 223092870 (n-E) - 168562347636
```
for *every* such strip, including consecutive primes, with any half-gap bit pattern. For E≥n the inequality is trivial. In particular, a strip of span at most 18n has E ≥ (1−18·10771069/223092870)n−168562347636/223092870. Such a conclusion bounds the density of errors in a compact strip, not the occurrence or location of a failure in Gilbreath's conjecture. The inherited additive constant is sharp in the wheel model at E=0; no nonzero-defect asymptotic sharpness is claimed through 23.

## Reusable distinctions from the archive
- [Distinct summand graph](https://github.com/eliottcassidy2000/math/blob/892678d380afefece009d99b39445e2add9cb201/07-reflections/summand-graph-fermat-zeckendorf.md): contractions must be legal in a marked local window, not merely valid as an equality of total sums. Here any window containing a bad gap works because the period has odd XOR.
- [Pascal–Fibonacci period table](https://github.com/eliottcassidy2000/math/blob/108b257e71a67d9a19d8e3da46012346617c5c59/05-knowledge/results/pascal_fibonacci_alignment.out): compare the phase label independently of the magnitude, as done here when the phase is preserved after contracting a full pair.
- [One-apex tournament chains](https://github.com/eliottcassidy2000/math/blob/8b1398bae9580208bc3d962b932357b15ddea603/01-canon/theorems/THM-5148-one-apex-chain-semigroup-matrix-law-and-its-incompleteness-in-range.md): block compression respects a transfer law but can miss the range of actual objects. Likewise the repaired subsequence preserves the surviving primes but does not give consecutiveness or control integer difference heights.

Petersen endpoint paths are a complementary analogy: a missing physical edge can be replaced by a path while preserving named endpoints. Here the reverse operation contracts a prime path between its endpoints, and alignment follows from the order-two parity, not from pairwise equality of the integer gap sizes.
