# Recover both prime ledgers directly from extreme quantiles

This strengthens the [extreme-tail comparison](https://github.com/eliottcassidy2000/math/commit/a5bebdb7c6dfdb631f16c346ce23b57d808ca883) in a different direction. No Artin or fixed-index density assumption is needed. The reference point is the [support-edge ledger](https://github.com/eliottcassidy2000/abstract-structures/commit/0b83ff0db1552fd29ee75be0a709f167abacf573).

Let Y be either signed log of the independent limiting likelihood, and F(y) the sum through prime y of the local maxima of that signed log at non-Artin primes. Write Q(y) for the upper quantile at survival probability exp(−y), i.e. inf{x: Pr(Y>x)≤exp(−y)}. Then for both signs
```
 Q(y) = F(y) + O(log log y / log y).
```
This applies even if the lower endpoint is finite, or if neither of the relevant arithmetic averages has an asymptotic density.

**Upper bound.** For t≥2 the local increments have means O(p^−2), ranges O(p^−1), and independent clocks. Hence log E exp(tY) ≤ t F(t)+O(t/log t): bound each early factor by its maximum, and Taylor-expand the log moment for p>t, where the product of t and the range is bounded. The tail cost is O(t²Σ_(p>t)p^−2)=O(t/log t). Set t=y log y and apply Markov at F(t)+C/log y for C large enough. This gives survival at most exp(−y). Also F(t)−F(y)≪Σ_(y<p≤y log y)1/p=O(log log y/log y), by partial summation and the elementary upper bound on the prime counting function.

**Lower bound.** Each local maximizing outcome has probability at least p^−2. Force all maximizing outcomes through z=c y for an absolute small c>0. This costs at most 2Σ_(p≤z)log p≤y/2 in negative log probability. The independent remaining signed log has mean O(1/z) and variance O(1/z), so stays above −1/log y with probability at least 1/2 for large y. This gives a survival probability larger than exp(−y) at F(z)−2/log y. Since the sum of the local maxima between c y and y is O(1/log y), this proves the matching lower bound (and in fact the lower error is just O(1/log y)).

**Arithmetic readback.** For the positive sign, F(y)=−2Σ_(p≤y, non-Artin) log(1−1/p). Subtracting the quantile from the full odd-prime Mertens ledger recovers the *actual* accumulated Artin Mertens sum, with error tending to zero. For the negative sign write j_p=(p−1)/ord_p(2). Expanding the local minimum uniformly gives F(y)=2Σ_(p≤y, non-Artin) 1/((j_p−1)p)+C+O(1/y) with a fixed convergent local correction C. Thus the two extreme quantiles are direct measurements of two distinct running prime ledgers, even without asymptotic assumptions. In particular a large-y normalized tail-quantile slope exists if and only if the corresponding logarithmically averaged prime statistic has a limit. This is not an assertion about natural density, prime occurrence, or finite-cap extrema.


**Next resolution, conditional on fixed-index densities.** The [negative-wheel saddle proof](https://github.com/eliottcassidy2000/math/commit/92c0235a05df05c13291d20ae7d7fb055f65d181) gets down to o(1/log y): evaluate the running negative ledger at T solving A T/log T=y, where A=2Σ δ_j/(j−1), then add (A+C)/log y. The explicit C integrates the full three-outcome local law across p≈T. Tilt entropy and curvature need only A, because their crossover integrals reduce to the difference of endpoint slopes. This improves the scale of the negative quantile rather than replacing the running ledger by an unproved constant. The unconditional statement above needs no change.
