# The leakage projector forces a six-valent branch below 40 mixed matchings

This is a constraint on balanced markings of a hypothetical degree-57 Moore graph, **with or without a clean branch**. It extends [Ramanujan's projector veto](https://github.com/eliottcassidy2000/math/blob/931d26a0f65df357919673d1c9e1073cefcb3aa7/research/ramanujan_moore57_clean_half_fiber_floor_thirty_seven.md), used there to eliminate the clean 36-link profile classified by the [paired-low bound](https://github.com/eliottcassidy2000/abstract-structures/blob/b59bcc2c751a4e204bb821d742d96142fc229bed/abstract-concepts/moore57-balanced-half-fibers-paired-low-capacity.md).

Let B be the zero-sum leaf adjacency. It is self-adjoint, with B²+B=56I and eigenvalues 7 and −8. Set E=(B+8I)/15, the orthogonal projector onto the 7-eigenspace. If P projects onto the 57 unit sign lines, write A=PEP on the marked space and L=(I−P)EP. The diagonal of A is 8/15, so tr(A)=152/5, and A−A²=L*L.

Let m count mixed matchings and let H be the symmetric nonnegative 57-by-57 matrix with entry sqrt(1−ρ_ij²) on each mixed seam and zero otherwise, where ρ_ij is its signed correlation. The corresponding block of L has norm H_ij/15. Taking norms branch by branch gives ||L||≤||H||/15. Write r=||H||. If r≤15/2 and d_i is the distance of eigenvalue x_i of A from the nearest integer, then
```
d_i ≤ (1−sqrt(1−4r²/225))/2 = d_max.
Σ d_i ≥ distance(tr(A),Z) = 2/5.
2(m−Σ_mixed ρ_ij²)/225 = tr(A−A²) ≥ (1−d_max)·2/5.
```
The first line uses monotonicity of d(1−d) on [0,1/2], the second integer rounding, and the third the exact squared block norms. Thus
```
m−Σ_mixed ρ_ij² ≥ (45/2)(1+sqrt(1−4r²/225)).
```

In particular if every branch has mixed degree at most five then r≤5, so m≥(15/2)(3+sqrt(5))>39. If maximum degree is at most four then m≥(3/2)(15+sqrt(161))>41, and the same integer floor 42 holds for degree three. Thus **every marking with at most 39 mixed matchings has a branch touching at least six of them**. More strongly, for m≤39 the ordinary support adjacency must have spectral radius at least r≥sqrt(m(45−m))/3 for m≤45 and m≥23: in deriving it, discard the nonnegative squared-correlation charge, then square the nonnegative inequality 2m/45−1≥sqrt(1−4r²/225). If r>15/2 this rearranged bound already holds. At m=36 the threshold is exactly 6; at m=37, 38, 39 it is sqrt(296)/3, sqrt(266)/3, sqrt(234)/3 respectively.

These are necessary conditions, not realizations or a decision on existence.
