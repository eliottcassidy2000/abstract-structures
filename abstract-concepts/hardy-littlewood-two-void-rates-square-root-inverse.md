# Two void rates recover twin-block discrepancy without a mean calibration

Let x_i≥0 be on a finite cycle, E x_i²≤K, and v_i=x_i(x_(i+1)+x_(i+2))/2. For s>0, set V_s=E(1+s v_i)^(-1). These are void probabilities obtained by Poisson marking the same cross-block pair set with an exponential randomized intensity. Under the unit model, V_1=1/2 and V_2=1/3. Then
```
E|x_i−1| ≪_K sqrt(|V_1−1/2|+|V_2−1/3|).
```
The exponent is sharp in the array model. In particular there is no separate premise about the first moment of x.

## Exact nonlinear replay from two measurements

Put w=(1+v)^(-1). The two rates observe w and H(w)=w/(2−w). On [0,1], H''(w)=4/(2−w)^3≥1/2. Expanding at 1/2 gives
```
E(w−1/2)^2 ≤ 4[V_2−1/3−(8/9)(V_1−1/2)].
```
The expression in brackets is nonnegative. Call it E0. Fix a constant tolerance 0.025 on |v−1|, and mark all failures bad. The exceptional fraction is O(E0) because on that bad set |w−1/2| is bounded below. On its complement, E[|v−1| 1_good]≪sqrt(E0), since the inverse has bounded derivative there.

## Feeding the marked data into the two-lag inverse

Use the [terminal charging and clipped log inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/e1472abb962d2717113e4a182fc23070f1a36c99/abstract-concepts/hardy-littlewood-density-one-pool-sharp-outlier-stability.md). Its growth step requires pointwise |2v−2|≤0.05 on good reports, which is exactly why the fixed tolerance was imposed. The mass of the x≥8 sites is O_K(sqrt(q)) for bad fraction q. Clip to [0.1,8]; artificial log residuals affect at most O_K(sqrt(q)) sites, because a good report without a large input has its own x at least 1.95/16. At good unclipped reports, the residual is log(v), with mean absolute magnitude bounded by a constant times E[|v−1| 1_good]. The same resolvent thus proves
```
E|x−1| ≪_K E[|v−1| 1_good] + sqrt(q).
```
Combine with the two-rate estimates. Conversely if E|x−1|→0 then x and its successor average tend to 1 in probability, so both bounded void averages converge to the stated values.

Sharpness: on an even cycle let x_i=1+a(−1)^i, 0<a<1/2. Its two successors average to 1, so v alternates between 1−a and 1+a. For each rate the first-order terms cancel and the error is Θ(a²), while mean count error is a.

## Prime side

For actual blocks of length L≥c log²X, the [fixed-moment sieve bound](https://github.com/eliottcassidy2000/math/blob/ff7a5adbabd31fa1b14c215eaa4233fa49e51451/research/hardy-littlewood-density-one-prime-block-all-moment-inverse.md) supplies K. Choose L=o(X); wraparound and partial-block errors vanish as before. It now suffices to estimate these two bounded expectations on every dyadic shell, with no supplemental calibrated twin mean. This is a change of arithmetic target, not a proof of either void estimate. Unlike two unconstrained moments, the rates are tied by an exact convex curve, so their mismatch reads the missing dispersion. Likewise, the narcissistic digit histogram proposes a candidate, but an independent positional replay is what forces the original constraint.
