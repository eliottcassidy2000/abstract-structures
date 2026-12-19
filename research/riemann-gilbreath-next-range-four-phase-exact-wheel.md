# Exact prime-wheel test for the increasing next-range Gilbreath word

The [next-range tape theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/c72c80d9316349909fa7be04c7a24dba6287a9a1/research/gilbreath-depth-three-next-range-mod-three-split.md) gives locally admissible arbitrarily long patterns for q≡0,1 mod 3, with no claim about consecutive primes. Here is the exact wheel for the aligned increasing phase without endpoint edits. In particular, the background needed for wheel admissibility already grows exponentially in the repeat count.

Repeat the half-gap word (e,e+q+1,e,e+1) m times. There are 4m+1 prime labels, with half-offsets in four arithmetic streams and one extra label. Let
```
a = (0, e, 2e+q+1, 3e+q+1),
delta = 4e+q+2.
```
The half-offset set consists of a_j+h delta with 0≤h<m, 0≤j<4, and the extra m delta. The factor of two from ordinary prime offsets is invertible at every odd wheel prime.

For an odd prime ell with ell|delta, the test is just whether the four phase residues fill F_ell. If ell does not divide delta, scale the residues by delta^(-1), sort the distinct phase starts a_j/delta cyclically, and form their forward cyclic gaps (one distinct point has gap ell). Each start covers m consecutive residues; the extra label is the residue m. Thus:
- a cyclic gap at least m+2 guarantees admissibility;
- if all gaps are at most m the prime blocks the tape;
- in the remaining case, a gap of length m+1 leaves exactly one hole, at its start plus m. Hence the prime blocks iff there is just one such gap and it starts at 0.
Together these tests are necessary and sufficient at each prime, including phase-start coincidences. Only primes ≤4m+1 can block.

## Exact necessary drift and a sufficient drift

Write P(x) for the product of the odd primes at most x. To pass the wheel,
```
P(m+1) | delta:
```
if ell≤m+1 and delta were nonzero, the m+1 phase-zero labels would cover every residue. Conversely for q≡0,1 mod 3 the single congruence P(4m+1)|delta suffices. For ell≥5 the four phase points never fill the wheel. At 3 this congruence forces e≡1 for q≡0 and e≡0 for q≡1, leaving only two phase residues. Consequently the least positive background E at those q satisfies
```
(P(m+1)−q−2)/4 ≤ E ≤ P(4m+1).
```
For fixed q these exact inequalities give log E=Theta(m) by the usual Chebyshev bounds on the prime product. The lower bound also applies to an actual consecutive-prime occurrence of this aligned word starting above 4m+1. It does not show such an occurrence exists or exclude much longer runs at larger backgrounds.

At q=4 the initial minimum backgrounds for m=1,...,14 are
```
3, 15, 15, 66, 366, 366, 576, 1521, 7506, 120696, 382881,
2364861, 12124611, 25908381.
```
They were obtained by scanning positive e satisfying the compulsory drift congruences and testing all remaining odd wheel primes against the actual residue set. At m=18 the least background is 5,410,002,096 (the compulsory modulus alone is 4,849,845). These are wheel results, not prime occurrence claims.
