# At three folds, a positive floor can leave only isolated lengths

After the last zero-hit, every remaining fold is an isometry of the image interval. For exactly three folds and required image [K,H] with K>0, set W=H−K and reflect the output marks to U=H−A,V=H−B. If one original mark equals K, all spans in [U+V,2W+U+V] work. Otherwise only the isolated candidates 2W+U+V, 2W+U−V, 2W−U+V work. The one remaining isometry can reflect the full preimage [0,W] onto [K,H]; the earlier two folds must cover that full preimage, not just have it as a cap.

The holes disappear at four folds by the [exact band theorem](https://github.com/eliottcassidy2000/abstract-structures/commit/86a533718f8f57318802285786c297b9c1101ebe). This comparison measures a bounded algebraic construction and does not assume that any of its drivers occur on a consecutive-prime diagonal.

[Proof and all 4,940 checked cases](https://github.com/eliottcassidy2000/math/blob/bff242278e0693719666c24470b6645c29fdf6b6/research/gilbreath_three_fold_positive_floor_exact_holes_20261213.md).
