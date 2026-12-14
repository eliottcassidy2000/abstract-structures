# Keep both original seeds through an exact mixed apex

Combine the [one-edge Laurent provenance](https://github.com/eliottcassidy2000/math/blob/ac4b7906b3025eaf48b2f4c6bf93554b4260b249/research/gilbreath_laurent_provenance_shared_fold_20261214.md) with the [two-boundary mixed carry](https://github.com/eliottcassidy2000/math/blob/1d24c73500ea3098d31014179d4c272f46493657/research/gilbreath_two_boundary_overlap_mixed_carry_actual_primes_20261214.md). On left and right runs use markers T and U for the **original** seeds. Write their polynomials at output heights x,y as
```
 P_x(T)=Σ_{ε=±1} T^(εx) A_ε(T),
 Q_y(U)=Σ_{η=±1} U^(ηy) B_η(U).
```
Take a named apex value h≥0. Count the orientation x=y+s separately for s=h,−h (only s=0 at h=0). On two overlapping runs, intersect the left output grid with the right grid shifted by s. The intersection is empty unless their residues agree modulo gcd(M,N); otherwise it is one finite progression x_0+kL, 0≤k<n, L=lcm(M,N), found by CRT and clipping to both intervals. The exact two-seed polynomial from that matched run is
```
 Σ_{ε,η} A_ε(T) B_η(U) T^(ε x_0) U^(η(x_0−s))
                       · Σ_{0≤k<n} (T^(εL) U^(ηL))^k .
```
There is no division by a value that might vanish at a root of unity: represent the last factor as a geometric sum, and compute it by doubling in O(log(n+1)) circuit operations if desired. The run intersections for a named sign can be swept with two pointers, because the left ranges and shifted right ranges are each sorted and disjoint. The number of overlap steps is at most the sum of the two run counts, and the two signs are disjoint when h>0. Thus the joint polynomial retains both seed identities with a linear number of geometric factors, even when the rectangular seed bank is huge.

It gives a useful arithmetic constraint without expanding all pairs: if the original seeds must satisfy l+r≡c mod q, set T=U=Z in the finite ring Z[Z]/(Z^q−1) and extract coefficient c. For l−r use T=Z,U=Z^−1. For either linear condition, along a matched run the progression becomes a finite geometric sum of residues and can be counted by its quotient and remainder over its period. Specialization T=U=1 recovers the unweighted exact rectangle count. The marked four-vertex pairing here keeps two different seed variables until after matching; multiplying scalar counts first cannot recover a joint seed congruence.

This represents pairs of legal **integer** histories with independently marked ends and any supplied modular filter. It does not certify prime realization of the full rectangle. CRT grid checks: direct translated intersection on 13,475 pairs of five-term runs (moduli 2–8, every residue and shifts −5…5) yielded only empty sets or the asserted lcm progression.
