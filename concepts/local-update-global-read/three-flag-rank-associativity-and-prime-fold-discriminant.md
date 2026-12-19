# Pairwise filtration sums can fail to rebracket before any limit

[Heraclitus's source trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a49559f2531f2e6a8e89ebb06c6efa9a1d504ca/research/heraclitus-sum-filtration-joint-rank-and-sharp-left-hull.md) identifies the two-input rank with the pushforward of the joint rank law. This note tests rebracketing of that operation in finite vector spaces, where the left hull changes nothing. It does not attribute an associativity assertion to Lean.

## Minimal rank-level witness

In a plane over any field choose three distinct lines A, B and C. A one-step flag of weight w on L is V at thresholds t≤0, L at 0<t≤w and 0 at t>w. Give A, B and C weights 3, 2 and 1, respectively. A vector-space filtration with a basis of weights x≤y is V up through x, the larger-weight basis line through y, then zero.

* Two independent lines of weights x and y sum to the split filtration with those weights. The term above max(x,y) would require a vector in both lines, and below min(x,y) the two separate terms span the plane.
* First A+B gives weights 2,3, with top line A. Subtract the common base weight 2 (translation commutes with the sum) and combine the weight-one line A with the independent weight-one line C. The result after restoring 2 is **{3,3}**.
* First B+C yields weights 1,2, with top line B. Remove its base 1, combine B of residual weight 1 with the independent A of weight 3, and restore 1. The result is **{2,4}**.
* The direct three-input join gives weights {2,3}: a term involving two positive weights sits in an intersection of distinct lines and is zero. So it cannot restore either binary bracketing.

The obstruction is the missing distribution law (A+B)∩C versus (A∩C)+(B∩C). It is not a threshold tie or a noncommuting limit. No dimension-one counterexample is possible: there all flags are single scalar steps and addition is associative. For any ambient dimension d, adjoining d−2 common weight-zero coordinates makes every formal binary-pattern mass of the three joint tail reads nonnegative if d≥3, while the bracketing discrepancy on the plane persists. Indeed each singleton-only pattern has mass 1, all patterns with at least two ones have mass 0, and the zero pattern has mass d−3. Hence even a nonnegative scalar triple law does not imply that the flag operations realize it. In the padded witness its putative sum weights are precisely 1,2,3 plus d−3 zeros. Actual pairwise sums retain the plane disagreement.

## Exact prime-fold test of the same need to keep a mark

The [atlas's deleted-edge test](https://github.com/eliottcassidy2000/abstract-structures/blob/def3c5f08a6aa626adefe1b70088177b6dc50ab3/cards/marked-ray-escape/gilbreath-hot-rib-deleted-edges.md) keeps the skipped parent's height, not just the high flag. On an unsigned constant first-fold plateau |g_(j+1)−g_j|=h, retain the comparison sign as well. A stretch of same signed increment h (replace h by −h for the other sign) starting from positive half-gap g and prime P has exact vertices
```
P_j = P + (2g−h)j + h j².
```
If a segment includes at least ℓ vertices, all larger than the odd prime ℓ, then its index set runs through F_ℓ. For ℓ∤h it is necessary that (2g−h)²−4hP be a **nonsquare** mod ℓ, excluding zero. For ℓ|h one instead needs ℓ|g: otherwise the reduced polynomial is nonconstant linear. Conversely those conditions are exactly enough for avoiding divisibility on the entire cyclic wheel at that ℓ (P is nonzero there). Thus the first prime failing either case caps the length in vertices of that signed segment by ℓ−1 when all vertices exceed ℓ. This does not cap a plateau that keeps changing sign, prove primality, or prove Gilbreath. The open step is controlling the signs on a genuine unlimited prime run, not refining the histogram of fold heights.

## Three historical lenses

- [Tournament CUT⊕CYCLE weights](https://github.com/eliottcassidy2000/math/blob/974627427dcb951697cfda1987f32151b9d61b2f/07-reflections/sequence-speedups-cut-cycle-duality.md): a rooted tiling count becomes the labelled count only after weighting by its actual path fiber. A scalar law does not name the basis supporting it.
- [Disconnected-low physical pair floors](https://github.com/eliottcassidy2000/math/blob/e6ff79f962b82a8824067a17e252ece1ebaf1c44/07-reflections/LRC14-disconnected-low-pair-floor-two-axis-compression-kps-S170.md): a high spanning tree is useful only with the physical pair type kept; compressed pair floors are not interchangeable. Here the two pair sums retain different top lines.
- [Exterior arc reflector](https://github.com/eliottcassidy2000/math/blob/6fff918603cec8a2b9e233bbb627d703214d6953/05-knowledge/results/session138_stability_and_actual_contexts_20261102/exact_resources/PROOF.md): a two-path-cover coordinate distinguishes source uses behind the same scalar increment; for thresholds here the extra coordinate is the dimension of (A+B)∩C beyond its pairwise parts.
