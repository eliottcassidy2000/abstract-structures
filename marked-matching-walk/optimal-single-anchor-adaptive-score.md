# An adaptive anchor beats every frozen pooling plan

The [rotating-pool bound](https://github.com/eliottcassidy2000/math/blob/ca30a31a34689137ba8da35c3f58964d22c02c06/research/reconnection-rotating-pools-overlap-score-and-nested-budget.md) gives sharp fixed-schedule pair-score variance. Allow the partition of the next fresh label to depend on *past reported answers only*. Take a q-label full-support iid reference and k draws. If the first read gives the full label and all later reads allow one bit each, the optimal adaptive pair-score variance is
```
(k−1)(q−1) + binom(k−1,2).
```
The optimal nonadaptive value at the same budgets is merely binom(k,2). An optimal adaptive policy is to remember the first label and ask each subsequent draw whether it equals that anchor. No later unobserved raw label is needed to select the question.

## Exact budget proof

Work on centered L²(p). For an answer at time t write Z_t(x)=Pr(X_t=x | full observed transcript)/p_x−1. Equivalently this is the normalized bin indicator minus one for the reported bin at time t. Indeed, fixing the entire transcript fixes the whole sequence of adaptive partitions, and the event is exactly the Cartesian product of the specified bins. Therefore the posterior of the latent labels factors, with each posterior given by its own bin. If P_t is the centered projection for the partition selected at t, the conditional mean of Z_t given earlier answers is zero and its conditional covariance operator is P_t.

The projected repeated-partner score is M=∑_(s<t)⟨Z_s,Z_t⟩. It is a martingale sum, with increment ⟨S_(t−1),Z_t⟩ for S_(t−1)=∑_(s<t)Z_s. Its variance is exactly ∑_t E||P_t S_(t−1)||², bounded by ∑_t E||S_(t−1)||² = ∑_(s<t) E rank(P_s). Here orthogonality of distinct Z_s in expectation follows from their conditional mean zero; the expected squared norm per read is the expected rank. With one full anchor and k−1 binary reads, this yields the displayed upper bound.

The first posterior Z_1 is on the centered line defined by the singleton anchor versus its complement. At each later step, the posterior Z_t is also on that same line, whichever answer occurs. Thus P_t fixes S_(t−1) and every inequality is equality. For frozen partitions the largest trace overlap for a pair is one (except that there is just one full read), and identical later partitions attain it. For k=2 the adaptive question already keeps the entire partner score, while every predetermined binary partition sees just 1/(q−1) of its variance. A single named report can decide exactly what information the next read needs.

This extends the [pilot protocol](https://github.com/eliottcassidy2000/math/blob/db359598395d419ca276085b3ad16ee748211f42/research/reconnection-stateful-collision-reports-and-pilot-information.md) with a sharp optimality statement for the first-full-then-binary budget. It prices Fisher score variance under the stated independent reference, not TV for an arbitrary reinforced experiment.
