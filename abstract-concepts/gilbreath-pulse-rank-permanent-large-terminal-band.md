# One Lucas pulse and one common row factor

**Permanent certificate.** For every wall endpoint n≥4,194,304 in the consecutive-prime half-gap tape, and every 0≤r<2048, a path to a gap r positions back from the newest pays at least max(0,2044−2r) odd skipped siblings. In particular the **newest 32 gaps require at least 1,982** odd charges, and the newest 256 require at least 1,534. The integer cost is no smaller. This is an all-later statement from an early prime-label matrix, not a growing-budget or moving-middle proof.

This combines [Shannon's single-pulse expansion](https://github.com/eliottcassidy2000/math/blob/6c8ebf237ae8a564eba3c805cfd766a25e0e7af7/research/gilbreath_retarded_pascal_pulses_and_joint_prime_phase_tolls_20261214.md) with the [all-phase rectangle audit](https://github.com/eliottcassidy2000/abstract-structures/blob/229cf13bda56347724d8f74ba0a8c3357c188b3a/abstract-concepts/gilbreath-phase-adapted-prime-label-rank-bound.md). Compare [Kaczynski's borrow-aligned rank test](https://github.com/eliottcassidy2000/math/blob/3e44664d6cf3dff4820fbd9a8e367eaa915e813e/research/gilbreath_borrow_aligned_rank_one_terminal_deadlines_20261214.md), which gets the same H+2r form at a smaller matrix size. Here the rectangle is a genuinely shifted contiguous block, selected by its endpoint phase, and the missing strip is outside the needed prime-label domain.

## A read rectangle without a borrow split

Index prime labels b_i=(p_i−1)/2 mod 2 from p_0=3. A wall endpoint n uses n gaps, indexed 0,…,n−1. A path to gap n−1−r has exactly r right-end deletions. If its odd toll is H, Shannon's expansion on the domain i≤n−r−1 uses at most H+r+1 columns of the form
```
i -> [mask is a binary submask of n−e−i],  1≤e≤r+1.
```
Fix dyadic width B>r and choose the starting phase t=n mod B. Write n=BQ+t. In the rectangle i=t+Bx+y, retain y=0,…,B−r−1. Then 1≤e+y≤B, so every pulse has exactly the same borrow:
```
n−e−i = B(Q−x−1) + (B−e−y).
```
The low part really is in [0,B−1], including the extreme e=r+1, y=B−r−1. The high part is independent of e,y. The submask test therefore has rank at most **one per pulse** on the retained columns. The entire retained rectangle has rank ≤H+r+1. It uses only indices i≤n−r−1 as soon as n≥B²; this follows from t+B²−r−1≤n−r−1. In particular no extra r or phase margin is needed at the deadline.

The first B²+B−1 or more prime labels suffice to audit every full B-wide shifted rectangle. If their minimum rank is R, removing r columns leaves rank at least R−r. Consequently
```
H+2r ≥ R−1    (n≥B², 0≤r<B).
```
For B=2048, the [exact all-phase replay](https://github.com/eliottcassidy2000/abstract-structures/blob/229cf13bda56347724d8f74ba0a8c3357c188b3a/abstract-concepts/gilbreath-phase-adapted-prime-label-rank-bound.md#actual-primes-all-phases) gives R=2045; the B=1024 run gives R=1021 and hence H+2r≥1020 from n≥1,048,576. The inequality is unconditional on actual primes; no statistical model for their labels enters.

**Next obligation.** A fixed-width rectangle has rank ≤B. This cannot on its own defeat right deletions of order n, even if prime labels have maximal rank. A method for the moving middle would have to charge those deletions differently, exploit a path's early and late cuts jointly, or incorporate the skipped positive even heights.
