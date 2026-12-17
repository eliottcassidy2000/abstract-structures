# One marking rate, two independent trials, and a single Hardy–Littlewood target

For a normalized twin pool v=x_i(x_(i+1)+x_(i+2))/2, an exponential-intensity Poisson marking trial gives the void bit with conditional probability w=1/(1+v). Reuse the same block, but draw two independent intensities and independent Poisson marks. Report only whether the void bits agree. The target is the single bound
```
Pr(agreement) ≤ 1/2 + o(1).
```
No calibrated twin mean or separate estimates of the two marginal void probabilities are required. Moreover the reverse implication under mean absolute block convergence holds.

Indeed conditionally the agreement probability is w²+(1−w)²=1/2+2(w−1/2)². Thus the reported excess gives precisely twice the mean squared deviation of w, including any deviation of its mean from 1/2. The [two-rate note](https://github.com/eliottcassidy2000/abstract-structures/blob/640cef9b996a8584401ad731163c02fca870815e/abstract-concepts/hardy-littlewood-two-void-rates-square-root-inverse.md) proves from this mean-square quantity, using the unconditional sieve second-moment bound and terminal charging, the square-root bound for mean absolute twin-block discrepancy. The same alternating-block example gives sharpness. Conversely, if mean absolute discrepancy tends to zero, bounded convergence in probability yields the agreement limit. Independent fresh intensities are essential; using one common exponential draw makes the two bits positively correlated at a fixed v and changes the target.

## The binary tournament mark is literal

Use four labelled vertices with disjoint marked arcs (1,2) and (3,4), setting their reversal bits to the two outcomes. The output is 1−XOR of those marked arcs. It reads whether the two marks agree, not whether the whole tournament is transitive. There are four marked patterns, and the agreement event pools exactly the two diagonal patterns. The comparison to the Armstrong census is the same technique of retaining the positional mark until testing a constraint: discard which trial was void, but only after both trials have used the same prime-pair pool.

Among one-trial randomized Boolean reports, the acceptance probability is affine in w, so none has a strict interior minimum at w=1/2. With two trials, symmetrize the coefficients by trial order and bit complement. The resulting acceptance curve is b+(a−b)[w²+(1−w)²], where a,b∈[0,1] are acceptance probabilities on agreements and disagreements. A strict minimum requires a>b. Since a−b≤1, deterministic agreement maximizes the quadratic curvature within this symmetrized class. This is an exact two-trial readout statement, not a proof of the arithmetic agreement estimate. A sufficient route is an actual asymptotic for the two-trial agreement on dyadic shells; a fixed list of local sieve moments does not establish it.
