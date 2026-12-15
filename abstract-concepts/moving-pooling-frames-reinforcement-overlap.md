# A shared read frame matters for pooled reinforcement

Source-first: the [marked matching walk's calibration split](https://github.com/eliottcassidy2000/abstract-structures/blob/1fdaae1729c1b2ab1cbf8e4871cc43013b1e9e6a/marked-matching-walk/calibrated-port-null-gaussian-gap.md) and the [fixed pooling theorem](https://github.com/eliottcassidy2000/math/blob/982ae1b5889ef2093ab8d4546ae90ef083f68809/research/reconnection-pooling-exact-information-budget.md). A fixed hard partition into r bins keeps r−1 of the q−1 reinforcement-variance units per pair. If partitions or noisy channels change between times, the exact answer is not determined by those ranks.

## Exact finite score law

Let X_t be iid with probabilities p_i>0 on q labels under the baseline. View the calibrated correction and reinforcement as two separate infinitesimals: when t past draws have counts N_i, use next-label probability
```
(p_i − α + ρ N_i) / (1 − qα + tρ).
```
At α=ρ=0 the exact score for α is the sum of f(X_t)=q−1/p_(X_t); that for ρ is the sum over distinct time pairs of h(X_s,X_t)=1_(X_s=X_t)/p_(X_s)−1. These are right derivatives when only nonnegative parameters are needed.

Report Y_t through any fixed stochastic channel given X_t, with independent report noise at distinct times. On the centered Hilbert space H=L²_0(p), let T_t f=E[f(X_t)|Y_t] and P_t=T_t* T_t. P_t is a positive contraction of rank at most r_t−1 for r_t effective output symbols. Then the observed score information matrix is diagonal, with entries
```
I_cal = sum_t <f,P_t f>,
I_rein = sum_(s<t) tr(P_s P_t).
```
Proof: the observed likelihood score is the conditional expectation of the original score by differentiating the finite observation sum. In any orthonormal basis e_j of H the original pair kernel equals sum_j e_j(X_s)e_j(X_t). Its report version is sum_j (T_s e_j)(Y_s)(T_t e_j)(Y_t), still centered conditionally on either report. Distinct pairs are therefore orthogonal even when they share one report, and all are orthogonal to the single-label score. Multiplying out one pair's squared norm gives the trace. No large-q approximation or Gaussian limit is required for these identities.

## Extremizers, failure of moving calibration, and noise

For hard bins P_t is the orthogonal projection onto centered bin-constant functions. Hence each pair costs the *sum of squared cosines of its principal angles*. Its upper bound min(r_s,r_t)−1 holds also for soft channels, by 0≤P_t≤I and the rank bound. A single nested partition chain attains all of these pair maxima simultaneously for any sequence of budgets 1≤r_t≤q. But doing the best calibration separately at each time can force an incompatible frame.

A sharp finite witness uses four label weights proportional to (1,2,3,8). At two bins the unique calibration-optimal partition is 12|38 (recorded by weight values), with objective 4/3+4/11=56/33. At three bins the unique optimum is 1|23|8, with objective 1+4/5+1/8=77/40. These follow from the source interval criterion, or testing the seven two-partitions and the six three-partitions. Weighted closest-centroid optimality gives contiguous intervals since all four weights differ and each label is strictly closer to its assigned centroid for these optima. The two optima are not nested, and their mixed pair has only
```
sum_(nonempty overlaps) mass(overlap)^2/[mass(bin1) mass(bin2)] − 1
 = 1/3 + 4/15 + 9/55 + 8/11 − 1 = 27/55
```
variance units instead of the attainable 1. (The scale of the original weights cancels in the overlap formula.)

Two other exact boundaries:
* Independent erasure of otherwise exact labels with retention a_t gives P_t=a_t I. Single-label information scales by a_t, and each pair by a_s a_t. For the uniform binary label through a binary symmetric channel at crossover ε, P=(1−2ε)² on the one-dimensional centered space, so a pair through identical copies retains (1−2ε)^4, not its single-read retention.
* On a uniform binary cube, take hard reports given by linear maps. The centered bin spaces are spanned by nontrivial characters in the respective row spaces U_s,U_t. Thus one pair retains exactly 2^dim(U_s∩U_t)−1 units. Two full-rank coordinate reads of the same rank on disjoint coordinate sets have **zero** common pair information; repeating either read at both times gives the full r−1. This is the same shared-label obstruction as distinct Boolean switch subcodes: matching output dimensions alone is not a common frame.

These are finite Fisher-score formulas. For arbitrary growing and varying soft channels, a Gaussian TV limit still requires a separate uniform likelihood expansion and limit theorem. In particular this says nothing about an unmarked geometric shtuka or actual prime gaps. It identifies the missing comparison object explicitly: the alignment of the two centered report spaces, not dimensions or individual calibration alone.
