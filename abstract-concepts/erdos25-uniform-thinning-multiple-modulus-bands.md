# Uniform quenched thinning over many modulus bands

Extend [Heraclitus's uniform thinning law](https://github.com/eliottcassidy2000/math/blob/325a47bb59d24e831eb469bf12398a1b52eb7f36/research/heraclitus-erdos25-uniform-quenched-thinning-loglog-prefix.md) for the delayed congruence sieve with distinct row moduli q. Use exactly the same coupled uniform marks U_q and same revealed prefix K_j=ceil(log(j+2)^2), j=floor(log X). Let r_j≥1 be any fixed deterministic sequence with r_j=o(log(j+2)). Simultaneously allow any support B which is a union of at most r_j intervals in the ordered modulus coordinate, and retain rows of B with U_q≤p. The support, p, and X may be chosen after seeing the marks.

Almost surely, uniformly in all such B and p∈[0,1], the logarithmic hit mass is
```
h_X(D_(p,B)) = β_(K_j,p,B)
 + Σ_(n≤X,n outside P_(K_j,p,B)) [1−(1−p)^V_(K_j,B)(n)] /(n H_floor(X))
 + O(sqrt((r_j+1)/log(j+2)) + r_j/j).
```
Here P is the actually retained delayed prefix within B, β its undelayed periodic Haar mass, and V counts the **unthinned** active tail witnesses in B only. Hence reveal the same O((log log X)^2) early marks to control all supports comprising o(log log X) arbitrary spectral/modulus bands. This extension requires no bound on overlaps between rows.

## Additional uniformity argument

For a fixed cut X and any fixed B known independently of the tail marks, the conditional expectation formula and bounded differences are exactly those in the parent proof: changing a tail row mark changes h_X by ≤1/q. The conditional probability of an error >u at a chosen p is ≤2 exp(−2K_j u²), with the same prefix-measurable and one-sided p quantile grid of O(j+K_j) points.

To control all B, first discretize interval endpoints using the aggregate reciprocal row measure, not the unthinned union measure. For q up to floor(exp(j+1)), mark every prefix endpoint whose reciprocal-mass prefix sum crosses a multiple of 1/j, along with its predecessor. Include every q≤K_j explicitly. There are O(j²+K_j) endpoint marks (total reciprocal mass ≤j+O(1)). Every unmarked open cell has row reciprocal sum ≤1/j; a large row whose single jump crossed many multiples is itself separated by its predecessor. Snap each endpoint of B to adjacent marks so that at most 2r_j/j total row reciprocal mass changes. Both the sample h_X and its conditional expectation change by at most that amount, because the delayed single-row harmonic bound is deterministic. This works for all p and even for a support selected after observing the tail marks.

There are at most (O(j²+K_j))^(2r_j) snapped supports. For each, use the parent prefix-measurable p grid, including both sides of its conditional jumps. The logarithm of the resulting total number of probes is O((r_j+1)log(j+2)). Choose u_j=A sqrt((r_j+1)log(j+2)/K_j) for a sufficiently large absolute A. A conditional union bound at X=floor(exp j), floor(exp(j+1)) has summable failure probability. Borel–Cantelli and monotonic interpolation in X give the uniform error stated, with additional O(r_j/j+1/j) snapping and interpolation costs. The periodic-prefix replacement is uniform over all subsets by the same K_j! period bound as before. In particular the same realization handles arbitrary short or long selected bands without an independent concentration argument for each.

This does not show the weighted response vanishes. It only licenses finer, data-dependent localization of the excess, with explicit complexity budget. The fixed-modulus tail problem remains open.

Three archive lenses: [finite versus large equidistribution in the AP stability attempt](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/covering-buys-AP-distance-it-factors-into-bounded-finite-plus-large-equidistribution-klein-S291.md) suggests separate prefix and modulus-scale treatment; [the log-energy functional's soundness boundary](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/log-energy-riesz-soundness-boundary-two-roles-kps-S130.md) suggests verifying whether a signed aggregate really controls its selected subregions; [tournament-ear boundary state](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/lrc-boundary-state-induction-from-tournament-ears-codex.md) suggests carrying the named interval endpoints through composition rather than forgetting the selected rows.
