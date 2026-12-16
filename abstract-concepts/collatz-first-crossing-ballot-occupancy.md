# First-crossing ballot bound for signed Collatz orbit occupancy

**Proved:** for either positive signed shortcut map (even n/2, odd (3n+s)/2), any forward-closed set S on which the map is injective satisfies, uniformly in the location of an interval of length X,
```
#(S ∩ I)  ≪  X^θ (log log X)/(log X)^δ
p = log_3 2,  θ = H_2(p) ≈ 0.94995553
δ = 3/2 − log_3(p/(1−p))/θ ≈ 0.98621055 .
```
Use X≥e^e in the formula, extending the comparison by a positive bounded function below that point. This strengthens the log exponent 1/2 in [Turing's same-orbit recursive occupancy](https://github.com/eliottcassidy2000/math/blob/f424d5cdf976e4ae06a9d949f4a7812c0aaeab7d/research/collatz-recursive-occupancy-entropy-threshold.md). It does not change the power θ and is not a proof of Collatz. The improvement comes from counting paths that stay above the barrier, not just the final odd count.

## First-crossing destinations

Put k=floor(log_2 X), B=1/θ, and choose a large fixed D. In a parity word write U_t = o_t − p t, so the bare affine multiplier at time t is 3^U_t. Split the words by whether they first hit U_t≤−h before or at k, with 3^h = D k^B. At a first hit the last step is even, so −h−p < U_t ≤−h. For each fixed t this admits **at most one** integer odd count, hence one slope for this cohort.

The affine carry has absolute size ≤(3/2)^t and does not depend on the location of I. Accordingly each t-cohort's destinations lie in one interval of length ≤ X/(D k^B) + 2(3/2)^k + 2 ≤ 2X/(D k^B) for sufficiently large X. Allow rounding upward at the last bound by choosing the large-X threshold suitably. Time-t injection on S bounds its cardinality by the occupancy of that interval; no false injection is claimed between different t-cohorts. There are at most k cohorts. For the proposed majorant Φ(X)=X^θ log log X/(log X)^δ we have
```
k Φ(2X/(D k^B)) / Φ(X) → (2/D)^θ,
```
since Bθ=1. Choose D so that the limit is below 1/2.

## Paths that do not cross

Under independent Bernoulli(p) letters, U_t is a centered bounded-step random walk. Let λ=log(p/(1−p))>0. The probability of each exact word is 2^(−θ k) exp(λU_k), so the number of survivor words is 2^(θ k) times the expectation of exp(−λU_k) restricted to survival.

For integer b≥0, the probability of survival with U_k+h in [b,b+1) is ≪(h+1)(b+2) k^(−3/2). Split the step sequence into three blocks of comparable length. The first block must survive from h, giving the factor (h+1)/sqrt(k). The last block in reverse order with signs reversed must survive from b+1, giving (b+2)/sqrt(k): if the true endpoint height is in [b,b+1), raising it to b+1 only helps. These two restrictions are independent because they involve disjoint step blocks. Given their steps, the required endpoint puts the middle-block sum in an interval of length one, with probability O(k^(−1/2)) by the binomial maximum. Upper bounds larger than one are harmless.

For completeness the one-block survival estimate from altitude x≥0 follows by using x+1 in the strip (0,H), H≈sqrt(k), with bounded increments of magnitude ≤1 and fixed nonzero variance σ². If x+1≥H the desired bound is trivial. Otherwise, at the first exit τ, the upper-exit probability is ≤(x+2)/(H+1) by optional stopping for the mean-zero walk, as the lower exit is ≥−1. The square martingale gives Eτ ≤ [1+(H+1)(x+2)]/σ², since the upper exit is ≤H+1. Both identities are justified by stopping at τ∧N first: the stopped position is bounded, and the squared identity first gives Eτ<∞. Surviving for k steps above zero requires either an upper exit or τ>k. The latter is bounded by Eτ/k. This gives O((x+1)/sqrt(k)) for the walk and for the reflected increments.

Summing the endpoint strips with exp(−λU_k) ≤ exp(λh)exp(−λb) bounds the word count by O(2^(θ k)(h+1) exp(λh)/k^(3/2)). Every word occupies a single residue class modulo 2^k for either sign and has O(1) representatives in I. Since h=O(log k) and exp(λh)=D^(λ/log 3) k^(Bλ/log 3), the remaining starts cost O(Φ(X)). Induct on integer lengths using the first-crossing term (at most a fixed fraction of the inductive bound), and enlarge the constant on the finite base range. The Bernoulli process is only a device for counting words, not a distributional hypothesis about signs on an actual Collatz orbit.

## Consequence and limitation

With the signed table comparison of [the same-orbit bound](https://github.com/eliottcassidy2000/math/blob/f424d5cdf976e4ae06a9d949f4a7812c0aaeab7d/research/collatz-recursive-occupancy-entropy-threshold.md), the bare multiplier on a fixed nonrepeating orbit exceeds j^(1/θ)(log j)^η on density-one times for every η<δ/θ ≈ 1.03816496, up from 1/(2θ). The number of exceptions through N is bounded by the occupancy up to a constant times N^(1/θ)(log N)^η. This is a stronger necessary condition for a nonrepeating orbit, not a proof that such a positive orbit cannot exist.
