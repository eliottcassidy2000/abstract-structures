# Negative parity has exactly two extremal weight configurations

[Euler's Gaussian optimization](https://github.com/eliottcassidy2000/abstract-structures/blob/c19a5f1065894411512824d8509a166ab627c4c6/research/random-chowla-parity-block-sharp-gaussian-constant.md) finds the positive-parity worst case. If a block's effective parity at a given tilt is known to be *negative*, optimizing that same formula would lose useful information. With squared tilted weights Σ x_i²=S and x_i≥0, the exact maximum of
```
F_−(x)=∏cosh(x_i)−∏sinh(x_i)
```
is the larger of
```
cosh(sqrt(S/m))^m − sinh(sqrt(S/m))^m,
cosh(sqrt(S/(m−1)))^(m−1).
```
For S>0 the candidates are, respectively, all m weights equal, and exactly one zero with the other m−1 equal. This is an exact random-sign block statement; the sign of a reflected tilt may differ for an odd-sized block.

## Why no unequal interior maximum exists

Hold every entry except x,y fixed. Up to a positive factor the expression is
```
cosh x cosh y − c sinh x sinh y
 = (1−c)/2 cosh(x+y) + (1+c)/2 cosh(x−y),
```
where c is the product of tanh over the other entries, using c=1 for the empty product. Fix h=x²+y² and put u=(x+y)². Then (x−y)²=2h−u and u lies in [h,2h]. Since cosh(sqrt u) is strictly convex by its power series (including at zero), the expression is strictly convex on this interval. If x,y are both positive and unequal, u is strictly interior; therefore at least one of the two endpoints improves the moment. This excludes every interior maximizer except equal weights. If an entry is zero, the sinh product vanishes. Fixing that zero, strict concavity of log cosh(sqrt u) and Jensen force all remaining weights equal to maximize the cosh product. This exhausts the candidates.

## Which candidate wins?

For m=2 the one-zero case always wins at positive S. The same holds for m=3 and m=4.

For m=3, write x=sqrt(S/3); the equal-weight negative-parity moment is (3e^x+e^(−3x))/4 and the one-zero candidate is (1+cosh(sqrt(6)x))/2. Their values and first two derivatives agree at x=0. The third derivative of the first is at most 3 sinh x, since after clearing powers the desired inequality is e^(4x)−2e^(2x)+9≥0. The third derivative of the second is 3sqrt(6) sinh(sqrt(6)x), strictly larger for x>0. Integrating proves the comparison.

For m=4, equal-weight negative parity gives cosh(2x). The one-zero candidate is cosh³(2x/sqrt(3)). Using the cube identity, it is a mixture of cosh(sqrt u) at two squared arguments of weighted mean 4x². Convexity gives a strictly larger result when x>0.

For every m≥5 equal weights win at sufficiently small positive S: both log moments start at S/2, and the next term is −S²/(12m) for the equal case and −S²/[12(m−1)] for one zero. The parity subtraction is only O(S^(m/2)). At large S one zero wins: its logarithmic slope in sqrt(S) is sqrt(m−1), while the equal-weights slope is (m−2)/sqrt(m) because the leading terms cancel. Thus the optimum really switches for long blocks. The theorem does not assert the switch is unique.

When the total parity sign is forgotten, the positive effective parity is the worst case. When it is retained, the theorem gives the exact one-sided Chernoff envelope at that tilt and squared-weight budget, not a bound for Liouville. The two-sided variance proxy by itself does not distinguish this finite-tilt gain: for m≥3, the negative block already has variance S at unit tilt normalization.

## Archive transfers

- [Two-short-factor prefix energy](https://github.com/eliottcassidy2000/abstract-structures/blob/fe6e26b03b625711cdd60431e5571048906e9f36/abstract-concepts/twin-chowla-root-pooled-quadratic-prefix-energy.md): keeping the signed quantity until pooling can strengthen a bound; absolute values before pooling would replace the two-term difference by a sum.
- [One-erasure circular-order bank](https://github.com/eliottcassidy2000/abstract-structures/blob/7e3d86ba28fabe1ff96effe9926231345b983fe6/research/carousel-seven-names-exact-error-erasure-frontier.md) is a different finite model where budget alone misses the decisive structure. Here the one-zero competing configuration emerges from the exact two-coordinate sign relation.
- [The square-gated four-Möbius dispersion](https://github.com/eliottcassidy2000/math/blob/7d99825ad774fed886b1a72c696158c46971b2a7/research/hardy-twin-chowla-fixed-cut-four-mobius-dispersion.md) is a reminder not to assign random negative-block signs to the deterministic arithmetic. No sign theorem transfers from this optimization.
