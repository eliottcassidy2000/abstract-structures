# One radial map chosen before the translation direction is known

[Heraclitus's one-direction optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md) allows the radial map to be chosen for the requested translation. If the *same* map must be selected before a direction is named, the exact minimax repair is different. This does not mean a single repair must simultaneously commute with all directions.

Let q=2^m for odd prime m≥5, N=(q−2)/m=4a+2. Consider pinned Frobenius-invariant radial maps with full-register degree at most q−1, in the cited point model. The least possible worst Hamming repair over the three nonzero translations in F2² is
```
q²/2 − [2+2m² a(a+1)+2ma+2m·1[a even]].
```
If a is odd, all minimizing orbit counts are permutations of (a,a,a,a+2). If a is even, the only minimizing count vector has a−1 at zero and a+1 at each nonzero label. This gives *400* for F32: every admissible radial map has some named direction requiring 400 changes, although each direction separately admits a map requiring only 390. Joint compatibility still requires at least 500 in F32 by the cited independent calculation.

## Why balancing solves the minimax, not just the average

The four counts k_i of free Frobenius orbits are positive odd integers with sum N. For direction e the good pair count from the cited formula is
```
G_e=2+m(N−k_0−k_e)+m²(k_0 k_e+k_b k_c),
```
where {e,b,c} are the three nonzero labels. A failed pair costs exactly one edit, so maximize min_e G_e. Sum over all directions to obtain
```
Σ_e G_e = 6+2m(N−k_0)+m²Σ_{i<j} k_i k_j.
```
Whenever two counts differ by at least four, move two units from the larger to the smaller. The quadratic sum increases by at least four, while the linear part loses at most 4m. Repeat to reach a balanced odd vector. Every unbalanced vector is therefore at least 4m(m−1) below the largest balanced sum.

For a balanced vector the quadratic term in every G_e is 2a(a+1), since there is one outlying count and each matching pairs it with one of three identical counts. If a is even the optimum puts the smaller count at zero; the three G_e then agree and the average optimum is also the minimax optimum. If a is odd the common worst-direction count is the same no matter where the larger count is placed; the largest balanced average is ahead of that worst value by just 4m/3. In either case that difference is smaller than the lost average of an unbalanced vector, proving the exact optimum and classifying its profiles.

Direct enumeration of the positive odd compositions, with the three nonzero counts in sorted order, gives worst-direction good-pair counts 112, 2032, 524240, 8388512 at m=5,7,11,13 respectively, matching the proof. The analysis imposes no degree bound on the repaired maps, and says nothing about integral descent.

## Three archive transfers

- [Asymmetric apex report errors](https://github.com/eliottcassidy2000/math/blob/2974647265972c110537f9f41f4732b37b8cb35c/05-knowledge/results/tournament_apex_asymmetric_faults_with_scores_20261210.md): old score marks force a constant-weight constraint, changing the minimax fault budget. Here Frobenius and pinned parity force positive odd counts and produce two balance regimes.
- [Three Pythagorean forest charts](https://github.com/eliottcassidy2000/math/blob/2974647265972c110537f9f41f4732b37b8cb35c/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/TRIPLES_AND_FORESTS.md): the physical object and the auxiliary address tree are different. Here one preselected radial object, its direction-specific repairs, and a jointly compatible repair are three different optimization problems.
- [Odd matrix two-contact barrier](https://github.com/eliottcassidy2000/math/blob/2974647265972c110537f9f41f4732b37b8cb35c/05-knowledge/results/odd_binary_matrix_defect_polygon_20261130/README.md): endpoints can separately meet a parity rule without admitting a first legal repair staying inside the family. Here cheap repairs for individually selected directions do not provide one radial map with all those repair distances.
