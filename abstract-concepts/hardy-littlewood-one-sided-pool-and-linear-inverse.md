# One-sided twin pools need no outlier moment if the mean has the right upper bound

For a finite cyclic nonnegative array let
`P_i=x_i(x_(i+1)+x_(i+2))`, `m=mean(x_i)`.
Suppose `P_i≥2(1−η)` off a fraction q of indices, where 0≤η≤1. Write `b=1−sqrt(1−η)`.
Then
```
m ≥ (1−q)(1−b),
mean |x_i−1| ≤ 6(m−1)+12[q+(1−q)b].
```
In particular, if m≤1+ε, the right side is at most 6ε+12(q+η), with **no moment hypothesis or bound on the reported outliers**. The mean upper bound is an extra premise; this is not a stronger version of the two-sided outlier theorem under its original hypotheses.

## Proof: AM–GM linearizes the correct one-sided test

Let S be forward cyclic shift, u=x−1, and y=(I+S/2+S²/2)u. Then y_i+2 is the sum of x_i and the average of its two successors. Their product is P_i/2, hence y_i≥−2b at good sites by AM–GM. Nonnegativity gives y_i≥−2 everywhere. Thus
```
mean y = 2(m−1),
mean y^- ≤ 2[q+(1−q)b],
mean |y| = mean y + 2 mean y^-.
```
The first two lines already give the lower bound for m. The linear inverse has ℓ¹ operator norm at most 3, uniformly in the cycle length:
```
(I+S/2+S²/2)(I−S/2) = I+(S²−S³)/4.
```
The correction has norm at most 1/2, so its Neumann inverse has norm at most 2, and I−S/2 has norm at most 3/2. This proves the claim. The norm estimate is valid on mean-normalized ℓ¹ as well.

The linear q power cannot be replaced by o(q), even at η=ε=0: take a long all-one tape and replace two adjacent entries by 0 and 2. Its mean is exactly one, the low cumulative error is supported on a bounded number of reports, and its mean absolute error is 2/N. A constant tape x=sqrt(1−η) shows the linear η scale when the input only assumes an upper bound on m.

## Arithmetic use and precise missing estimates

On [X,2X], use consecutive full blocks of length L=o(X) with L≥c log²X. Normalize x_i by the constant 2C₂ L/log²X and mark the last two wraparound reports bad. The omitted partial block costs O((L+1)/log²(L+2)) twin starts by the [short-interval Selberg upper sieve, Theorem 3.2](https://web.math.princeton.edu/~gyujino/Selbergsieve.pdf#page=5). This is o(X/log²X): split at L=√X to see it. The fixed normalization differs from a varying one by O(1/log X) relative, since all scales are in one dyadic shell. Thus the following two inputs suffice for the twin asymptotic and the triangle deficit o(N²):
1. A calibrated upper mean bound m≤1+o(1).
2. Off an o(1) fraction of blocks, the actual two-lag pools are at least 2−o(1).

There is no need to establish any upper bound on individual pools or even their mean. For the bare shell asymptotic the AM–GM lower estimate alone suffices with input 1. The inverse additionally gives mean absolute block discrepancy o(1), hence control of partial shells uniformly, by summing absolute error. A relative count error of order ε+q+η yields a normalized deficit of order (ε+q+η)² plus the rounding and shell-endpoint terms. In the other direction, small mean absolute discrepancy forces the lower reports on density one by throwing away triples touching a site with |x_i−1| above a vanishing threshold.

**Structural distinction.** The [all-fixed-moment terminal charge](https://github.com/eliottcassidy2000/math/blob/ff7a5adbabd31fa1b14c215eaa4233fa49e51451/research/hardy-littlewood-density-one-prime-block-all-moment-inverse.md) allows arbitrary mass on exceptional sites and pays to control it using the sieve. Here the global upper mean already controls surplus once the local negative part is charged. In tournament terms the pooled reports read weighted outgoing two-edge stars; the algebraic correction is the difference between the two- and three-step shifts, not a pairwise equidistribution assumption. Neither the calibrated arithmetic upper bound nor the density-one lower reports are proved here.
