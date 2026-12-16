# One outside positive flag produces a signed rank-one covariance law

The [single-flag CRT counterexample](https://github.com/eliottcassidy2000/math/blob/389d94feb30840eac2070faedbe8318c0978d4e5/research/gilbreath-designed-single-off-core-flag-unbounded-binomial-reversal.md) shows large bias from a single outside cleared report. There is an exact classification for the architecture in which each retained flag X_i is controlled by a different prime, and prior prime choices are independent. This does not apply if a retained site's flag itself combines several primes.

Let Z mean that the outside site did **not** clear, so Z is the product event that each prime avoided its outside bucket. Let w=P(Z), 0<w<1. For each retained i write p_i=E(X_i) and q_i=E(X_i | Z), and let δ_i=p_i−q_i. There may also be auxiliary primes that control no retained flag. Since conditioning on Z is coordinatewise, the retained flags are independent both before the read and under Z. The positive report gives the exact signed difference of product laws

    Law(X | not Z) = [Product Bernoulli(p_i) − w·Product Bernoulli(q_i)]/(1−w).

In particular its posterior means are m_i=(p_i−w q_i)/(1−w), and for distinct i,j,

    Cov(X_i,X_j | not Z) = −w δ_i δ_j/(1−w)².

Expand the two product expectations to check the identity. Thus the graph of positive posterior covariances is exactly the complete bipartite graph between positive and negative δ's; same-sign pairs have negative covariance, and zero δ contributes no edges. No triangle of positive covariance is possible in this model. For a retained pair, the same-mean binomial bound fails exactly when the displayed positive covariance exceeds (m_i−m_j)²/4. The unequal-marginal product bound only tests whether it exceeds zero.

If all δ have the same sign, **negative association** holds after the positive read, not just nonpositive pair covariances. For increasing functions f,g on disjoint retained blocks, the same covariance computation gives minus w/(1−w)² times the product of the differences between their prior means and means under Z. These differences have the same sign by the coordinatewise stochastic ordering of the two product measures. Opposite nonzero signs instead certify failure already at the pair level.

In literal single-bucket CRT a controlling prime gives δ>0 if the outside bucket is the retained capture bucket, δ<0 if it is a distinct allowed bucket, and δ=0 if it is protected or otherwise irrelevant. Hence the covariance graph is already read off from named bucket coincidences and exclusions. A positive flag alone also cannot force the full retained support to just the two extremes when k≥2 and all prior retained probabilities are strictly between zero and one: choose any one prime decision certifying the flag. With that decision fixed, all but at most one retained flag are still unrestricted. In particular, even if it gives an arbitrarily large binomial ratio it does not give the two-point posterior of the [cycle of positive flags](https://github.com/eliottcassidy2000/abstract-structures/blob/9cd958ff232ff47bcd2698eb1b18465a8c379079/concepts/guarded-computation/off-core-crt-read-cycle-sharp-binomial-failure.md).

The signed product decomposition is for prior independent CRT prime choices and a single outside flag. Several positive reports can produce matching constraints instead; real prime occurrence is not part of the model.
