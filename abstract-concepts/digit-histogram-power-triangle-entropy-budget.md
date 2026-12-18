# The power-sized integer triangle tolerates a fixed histogram bias

In the [Farey-shell CRT theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/0b40e8496f2233665ab493bc1807cfe423b6ca62/abstract-concepts/digit-carry-farey-shell-crt-mixing.md), near-uniform histograms let us bound the actual contribution of exceptional moduli by dividing progression counts by only a polynomial histogram cost. On a **fixed positive-power band for each radix**, that cost may instead be exponential. The key is to remove small reduced denominators before setting the exceptional threshold, as suggested by the [rough-modulus power-range result](https://github.com/eliottcassidy2000/abstract-structures/blob/3a53bdcc8ea7170920550dca24bab4358328a899/abstract-concepts/digit-histogram-crt-power-range-almost-all-rough-moduli.md).

Fix a base b, an abundance bound δ>0, and a fixed twin wheel W coprime to b(b−1). There is γ₀(b,δ)>0 such that for fixed 0<2α<γ<γ₀, the following holds. Take any exact histogram with digit frequencies f_a≥δ and entropy deficiency
```
I(f) = log b + Σ_a f_a log f_a ≤ α/8.
```
For a uniform permutation of that histogram and any fixed suffix, let N be the resulting integer. Sum first-depth marks over distinct ordered prime radices u,v>exp(αk), with uv≤exp(γk), excluding primes dividing 6Wb(b−1). Then
```
Σ_(u,v) log u log v · Pr[W twin wheel passes, u|N+1, v|N+3]
   = δ_W (γ−2α)² k²/2 + O(k).
```
Here δ_W is the ordinary twin survival fraction on W. This permits digit frequencies a small *fixed* distance from uniform, not just fluctuations shrinking like sqrt(log k/k). No primality condition is imposed on N or N+2.

## Why the exceptional budget is exponential on this band

Use the [original Farey-shell proof](https://github.com/eliottcassidy2000/math/blob/a7bbf47742296f2d4b162e3df19dc5c9159fc578/research/hardy-littlewood-fixed-digit-histogram-near-linear-log-crt-range.md), with relative-error majorant built from the character contraction for 0/1 swaps and abundance δ. For allowed moduli M≤Wuv<2M, a reduced character denominator either divides W or is ≥exp(αk). The finitely many denominators dividing W give a uniform O_W(exp(−c_b,δ k)) error, since every nonzero such orbit has a bounded escape time. They do not need an exceptional set.

For the remaining denominators use the longer carry words that distinguish reduced fractions across a whole dyadic denominator shell R. Hölder and the sparse-word count give a total unweighted majorant O(R^(1/2)) in each shell, for R≤2W exp(γk) and γ sufficiently small. Multiplicity at most 2M/d for a reduced denominator d in that shell contributes O(M R^(−1/2)) to the sum over moduli on the product band. There are no such denominators below exp(αk); the geometric sum therefore gives O(M exp(−αk/2)). Markov at exp(−αk/4) leaves only O(M exp(−αk/4)) exceptional moduli in the dyadic product shell. The good-set bound is uniform in the specified histogram and suffix.

## Spend the budget on the exact histogram

Stirling bounds the probability of that histogram under uniform independent base-b digits below and above at the scale k^(−(b−1)/2) exp(−k I(f)), with constants uniform for f_a≥δ. An unconditioned fixed-root progression mod uv has mass at most 1/(uv)+b^(−k), since the variable block is originally a full interval and shifting the suffix multiplies by a unit mod uv. After conditioning, the cost is at most polynomial(k)·exp(k I(f)). Since each product modulus has at most two ordered prime-radix presentations, the exceptional weighted mass in each dyadic product shell is thus
```
poly(k) · exp(−αk/4 + k I(f)),
```
using γ<log b. This tends to zero exponentially. The absolute mass of the forecast on the discarded moduli is smaller still. On good moduli the ordinary CRT product δ_W/(uv) applies, with exponential relative error, because the prescribed marks avoid both forbidden roots at u and v. Finally Σ_{p≤T} log p/p=log T+O(1) gives the area (γ−2α)² k²/2 with error O(k), as in the original proof.

The parameter α is doing work: allowing either radix down to a subpower threshold would bring back the weaker exceptional estimate, which may no longer pay for a fixed exponential conditioning cost. This result separates a bias in the exact integer histogram from the still-missing **prime-weighted** concentration on the good moduli.
