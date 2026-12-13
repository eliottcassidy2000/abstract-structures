# Reciprocal projection budgets for Erdős #25

This extends the [missing-prime lift](https://github.com/eliottcassidy2000/abstract-structures/commit/f001f7b7d64c06932da272b81a38adf9a0b2980d) and its [proof](https://github.com/eliottcassidy2000/math/commit/24077adfd237b2f5d0f90ee2d8ffdf3d495821ee). Use the same repeated prime-deletion board and free tag primes. The result is not the unrestricted conjecture.

For a body, write (r_{ba}=s_{b,a}/p_a) for the fraction of p_a residues used by type b. Instead of a bounded triangular row budget it suffices that the symmetric matrix W with diagonal zero and W_ab = sqrt(r_ba r_ab) have uniformly bounded largest eigenvalue L, in every body. More generally the required bound is on the weighted sum of the two-sided minimum below; either the triangular or spectral criterion is sufficient.

Fix the conditioned class and normalized witness loads of the earlier proof. Set A_a to the sum of loads of type a within its body, and let F_ab be the sum of c_i c_j gcd(q_i,q_j) over compatible pairs between types a and b (one order). The lifted face bound works in either direction, so
```
F_ab <= K_X min(A_a r_ba, A_b r_ab)
     <= K_X sqrt(A_a A_b) W_ab.
```
For v_a = sqrt(A_a), the cross-type second moment including both orders is at most K_X v^T W v <= K_X L sum A_a. Sum over bodies. Coprime pairs and the diagonal plus same-type terms are as before: (E Z² ≤ α² + (2+L) K_X α). Cauchy and alpha <= K_X give alpha <= (3+L) K_X beta. The same finite conditioning and sparse tag count now give natural and logarithmic density equal to unactivated Haar survival.

**Genuine separation from the stated triangular condition.** In bodies with n small primes and one largest prime p_a, let each small type b use every residue mod p_a but a single residue on every other retained body prime. Let the largest type use a single residue on every retained prime. These projections can be prescribed by CRT with disjoint prime tags. Its largest-type triangular sum is n. The spectral matrix is the sum of a weighted star of norm sqrt(S) and a small-type block of norm at most S, where S = sum over the small primes of 1/p_b (bound the latter by the rank-one nonnegative matrix with entries 1/sqrt(p_b p_c)). Choose disjoint bodies with S <= 1. Then L <= 2 even as n grows. This does not remove the need for control of the two-way projections; they can all be full. The diagonal and the two facing projections are distinct marks, not inferred from an unmarked compatibility graph.

Historical cross-read: [bordered skew spectral insertion](https://github.com/eliottcassidy2000/math/blob/b4447fa9b10d2a6aa93b979daf881372f109ad92/01-canon/theorems/THM-1920-the-spectral-insertion-response.md) separates intrinsic data from a quadratic interaction with the marked attachment. Here the attachment is the witness vector sqrt(A), and the star calculation is an exact spectral test rather than importing a tournament spectrum.
