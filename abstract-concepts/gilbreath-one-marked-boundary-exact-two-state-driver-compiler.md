# One marked boundary cell compiles the exact Gilbreath driver word

Extend [the ternary-island two-count collar](https://github.com/eliottcassidy2000/math/blob/3dff97cde0ca9a6c6e260d59512e6147128fb753/research/riemann-gilbreath-ternary-island-two-count-collar.md) in a different direction: retain one interior-magnitude cell exactly at the right boundary, with an otherwise extremal tape. This is an exact finite compiler, not a guarantee about where the pattern occurs on primes.

## Exact compiler for cap C

Read old-row positions from right to left. Suppose a_0=u with 0<u<C and a_i=C b_i for i>0, b_i∈{0,1}. Put b_0=0. Let w_r be the depth-r rightmost driver, and let s_r=Σ_(i=0)^r binom(r,i)b_i mod 2. Then
```
w_r = u                 if s_r=0
w_r = C−u               if s_r=1.
```
Indeed the row cell immediately left of the driver at depth r is C times the Pascal parity on b_1,…,b_(r+1), because those cells use only binary multiples of C. A zero driver there preserves w_r and C reflects it. Pascal recurrence gives exactly the same update for s_r, with s_0=0. In particular the phase sequence after depth zero is arbitrary: the Pascal matrix on b_1,…,b_j is unit triangular. Every word in the two magnitudes with prescribed first letter u occurs when they differ.

If C is odd the two magnitudes have opposite parities, so calibrated parity alone reads the whole integer word. If C is even and u≠C/2, parity alone reads none of the phase. The first power of two that distinguishes the two possible *residues* is 2^(1+ν₂(C−2u)); at that precision one digit reads the full phase. At u=C/2 there is no phase to recover. Thus a regular ternary cap may be replaced by a cap-three endpoint lane with no zero drivers, but a cap statement without the marked extremal background does not imply this replacement.

## Cap three: exact gate back to height one

The compiled driver word consists solely of 1s and 2s. For incoming value x≥0, let S_r be the sum of the first r drivers. If x>2, use the first r with S_r≥x−2. Up to and including that step, height is exactly x−S_r (no reflection while the prior height is >2); if the step never arrives the output is >2. If x≤2 begin at r=0. After entry height stays in {0,1,2}. If no 1 follows entry, a 2 toggles 0↔2 and fixes 1. Otherwise find the last 1. The height right after it equals 0 if x−S_(l−1) is odd and equals 1 if x−S_(l−1) is even, with l its 1-based position. A suffix of twos again just toggles or fixes. This tests the exact height-one condition from sums, parity and the last odd driver, without replaying an integer difference triangle.

Even in this single-mark lane counts alone are insufficient: (1,1,2) and (1,2,1) from x=2: 2→1→0→2 versus 2→1→1→0. These have the same first letter and counts, and only the second succeeds.

## Three background lenses

- [Two-sheet Pythagorean relays](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/straight_crossed_neutral_pythagorean_braid_relays_20261208.md): this is literally a binary reflection composition with a fixed sheet label u, rather than an independent draw of the observed magnitude.
- [Cyclotomic seam digit loss](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/research/fermat_cyclotomic_seam_digit_loss_20261213.md): distinguish the known cap/marker hypothesis from the extra exact residue digit needed to decode an even-cap phase. This digit loss is a separate two-point calculation, not a planar norm theorem.
- [Collatz hexagon and sheet involution](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/collatz_coherence_20260930_trichotomy_hexagon_motifs.md): the even-cap parity shadow forgets the reflection sheet while the named edge remembers it. This is a fixed finite cone, not a Collatz or Gilbreath height theorem.

The next arithmetic obligation is locating actual right boundaries with certified extremal background (or a suitable deformation of it) and bounding the entering height; the Pascal compiler proves neither from prime endings alone.
