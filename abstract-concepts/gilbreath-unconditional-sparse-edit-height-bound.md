# Unconditional sparse-edit bound with a two-thirds edit exponent

Use [Fermat's shrinking-height calculation](https://github.com/eliottcassidy2000/math/blob/b00d6e04f77ae45b3a2cbff7639cb98a222c4e0e/research/fermat-adaptive-quadratic-prime-block-runs-uniform-bounds.md), but shrink the coefficient budget using the whole short prefix, not one uninterrupted segment. On that same prefix choose a possibly different small splitting prime for each allowed offset. A long constant-offset piece must avoid its own prime.

Fix a finite integer alphabet E and fixed block size b. Suppose actual consecutive-prime block endpoints have the form A+Sj+D*binom(j,2)+e_j for j=0,...,K, with e_j in E. Let s be the number of changes of e_j. Then for every epsilon>0, **unconditionally**,
```
K = O_(E,b,epsilon)( min( A^(21/80+epsilon),
                         A^(61/240+epsilon) (s+1)^(2/3) ) ).
```
This does not find such a quadratic model for an arbitrary prime tape. The older [arbitrary-edit ceiling](https://github.com/eliottcassidy2000/math/blob/e1f720ef52c7f0082ab51269e45f4ea7cb15c02e/research/heraclitus-gilbreath-bounded-cumulative-error-prime-blocks.md) is the first entry of the minimum.

## Localize height before splitting

Write theta=21/40. By [Baker–Harman–Pintz, p. 562](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/BakerHarmanPintz.pdf), the interval (A,A+A^theta] contains >>A^theta/log A primes. Therefore if L<=A^(theta/2+small fixed eta) and the run has at least L blocks, its entire first L blocks lie there. The nominal heights differ by O_E(1) from the actual endpoints. Taking a second difference at j=floor(L/2) gives
```
|D| << A^theta/L^2,      |S| << A^theta/L.
```
For nonzero D, each shifted discriminant (2S−D)^2−8D(A+c), c in E, is O(A^(1+theta)/L²). Let M be a modulus for its nonprincipal quadratic character when it is nonsquare. One can enlarge with a power of 2 as in Fermat's proof so M grows polynomially with A but remains O(A^(1+theta)/L²) in this range, for example by requiring M>=A^0.1. [Pollack, Theorem 1.3](https://arxiv.org/pdf/1508.05035) gives at least (log M)^2 positive-character primes up to M^(1/4+eta), enough to discard the O(log A) divisors of 2D. At a square or zero shifted discriminant, any odd prime away from 2D works, and the primorial bound finds one in O(log A). Thus for each c there is a veto prime satisfying
```
p_c <<_epsilon A^epsilon (A^(1+theta)/L²)^(1/4).
```
Adjust eta as needed to make the arbitrary epsilon loss this small. These primes are less than A. They need not be distinct, because we are not synchronizing all vetoes at one position. Every constant-offset piece with c has fewer than p_c endpoint indices. There are at most s+1 pieces in the prefix, giving
```
L <= (s+1) max_c p_c
  <<_epsilon (s+1) A^((1+theta)/4+epsilon) L^(-1/2).
```
Raise the resulting bound to the power 2/3. This is the source of the edit exponent, not a union bound over consecutive segments at different heights.

For D=0 and S nonzero, the distinct-prime linear CRT argument of the finite-alphabet paper gives O_E((log A)^r) independent of s; if S is also zero, the possible endpoints form a fixed finite set. Taking a prefix longer than A^(theta/2+eta) would force D=0 by the displayed integer second-difference estimate and contradict a long linear run. One can therefore apply the argument to the actual K, adjusting epsilon and using 21/80=theta/2. Since (1+theta)/6=61/240, the stated minimum follows. Compare [the conditional common prime](https://github.com/eliottcassidy2000/abstract-structures/blob/fe1c4670dd24a11cd965b509197701333ac70f53/abstract-concepts/gilbreath-common-splitting-prime-edit-budget.md): under GRH a common prime is cheap, while here a separate prime for each state preserves the one-discriminant conductor bound.
