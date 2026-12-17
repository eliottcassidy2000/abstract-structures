# Two Gaussian thresholds for uniformly placed reflected Pascal defects

The [mean crossover](https://github.com/eliottcassidy2000/abstract-structures/blob/1b10485114f1ec94ab3747dfbd59cabc0cfacfc9/concepts/exact-vs-noisy-traces/reflected-pascal-mean-transition-and-prime-squarefree-gate-density.md) describes random choices of exactly k reflected defects in a width-2^m binary strip with matching original endpoints. Let W be the number of odd wall reports, A the sum of the individual one-defect report counts, and L=E A. The ratio W/L has **two different** Gaussian transitions in probability. Let H₂ be binary entropy and put c₀=1−H₂(2/3)=2/3−log₂(3/2)≈0.081704. For fixed u:

```
log₂ k = c₀ m + u sqrt(m) + o(sqrt(m))  ⇒  W/L → Φ(3u/sqrt(2)),
log₂ k = m/3 + u sqrt(m) + o(sqrt(m))   ⇒  W/L → Φ(−3u/sqrt(2)).
```

Below the lower scale the mean is carried by rare large defect influences; near the upper scale the mean itself is suppressed by XOR cancellations. Both are laws on prescribed random binary masks, not on prime gaps.

## Upper scale: a variance estimate on the slice

For an eligible reflected pair with representative of Hamming weight r, its one-defect influence is Z=2^r+2^(m−r)−2. Swapping two selected-status labels i,j changes W by at most Z_i+Z_j (only these two traces can toggle). Reveal the sampled k-set in random order. Given any prefix, couple the future completions for two different possible next labels by transposing those labels. The two final sets either coincide or differ by swapping the labels. The two conditional means therefore differ by at most Z_i+Z_j. By the independent-copy formula for variance, the conditional variance of the next Doob increment is at most twice the average of Z² over the available labels. Its expectation is at most twice the global average. Summing increments proves Var W≤2k E Z²; by revealing the unselected labels instead, k can be replaced by min(k,N−k), where N=2^(m−1)−1.

On the full uniform bit cube the exact second moment is 2(5/2)^m+2^(m+1)−8(3/2)^m+4, by expansion and the binomial theorem; excluding the endpoint pair subtracts the two contributions with value Z=2^m−1 before renormalizing. Thus Var(W/L)=O((10/9)^m/k). In the upper window this tends to zero exponentially, since 10/9<2^(1/3). Combining with the proved mean transition gives the descending Gaussian. Exhaustive two-defect replays at widths 8 through 256 checked 10,548 supports and the second-moment identities.

## Lower scale: rare largest single-defect influences

Use t=max(r,m−r). Under the uniform defect law (apart from excluding the two endpoints), r is Bin(m,1/2). Under the Z-size-biased law, t is asymptotically Bin(m,2/3) in total variation: the two exponential terms in Z tilt r to 2/3 and 1/3 respectively, and taking the larger of r and m−r aligns the two resulting normal windows. The constant −2 and the excluded endpoints cost exponentially small mass. In particular, for fixed v,
```
E[Z · 1_{t≤2m/3+v sqrt(m)}] / E Z  →  Φ(3v/sqrt(2)).
```

For any fixed δ>0 set t±=2m/3+(u±δ)sqrt(m). The probability to sample even one t>t+ tends to zero: union bound over k draws; the binomial upper-tail exponent is m D₂(t+/m || 1/2)=c₀m+(u+δ)sqrt(m)+O(1), because its derivative at 2/3 is 1. The endpoint conditioning contributes only a bounded multiplier.

At cutoff t−, let A− be the sum of the truncated influences. The variance of a sum sampled without replacement is at most k times the population second moment. For the truncated variable this is at most k·2^(t−+1) E Z. Consequently Var(A−/L)→0: log₂(k E Z)=2m/3+u sqrt(m)+o(sqrt(m)), by the identity defining c₀. The contribution between t− and t+ has expected normalized weight tending to Φ(3(u+δ)/sqrt(2))−Φ(3(u−δ)/sqrt(2)), hence tends to zero in probability as δ decreases to zero, by Markov. This proves A/L→Φ(3u/sqrt(2)). At this early scale E(A−W)/L→0 by the small-k side of the earlier mean law, so the same limit holds for W/L.

These are different reasons for missing the naive linear charge. A proposed prime-tail criterion would still have to control which Hamming-weight addresses occur, not only how many defects occur. The [affine spectral gap](https://github.com/eliottcassidy2000/math/blob/b2ed62b2b3ce002a082cd265a441ba104add5830/research/gilbreath-overlapping-affine-mirror-first-spectral-gap.md) identifies a different, worst-case structured class and does not impose this random law.

## Three old-corpus lenses

- [Lonely-runner sheet debt](https://github.com/eliottcassidy2000/math/blob/080188e6cddcf8a193b49e965f7d0e449125e791/05-knowledge/hypotheses/HYP-6835-lrc14-deck-kirchhoff-smith-program.md): an incidence budget before overlap and a genuinely free supply are not interchangeable. A counts gross incidence; W accounts for cancellation by a different exact parity rule.
- [Pell-linked 49-site square-sum quotient](https://github.com/eliottcassidy2000/math/blob/763d0cffb1e361e5761e3488fa6dd204c184daee/05-knowledge/results/sixtyfive_double_orientation_moore_square_covers_20261209/SQUARE_SUM_FOLDS.md): keep the two reflection directions marked before collapsing them into one read. Here the two exponential address weights have opposite tilts; only after folding r↔m−r do they yield a single Gaussian window.
- [Forbidden-distance Cayley graph observer](https://github.com/eliottcassidy2000/math/blob/b90753aff689c5dd1924eaf06eb0f4de9f7c0438/00-navigation/SESSION-LOG.md): edge count and independence density are separate readouts of the same carrier. On the reflected wall, the average size and typical size similarly agree only after the rare high-influence addresses are sampled.
