# At high activity, balancing three comparison gates can lose the mean

The [fair-endpoint mean law](https://github.com/eliottcassidy2000/abstract-structures/blob/625d2e77eaf81f731ecff7ead0bdb5e321c92f7a/abstract-concepts/gold32-three-gate-mean-worst-pareto-frontier.md) assumes a coordinate is fixed with probability 1/2. In the [general activity model](https://github.com/eliottcassidy2000/abstract-structures/blob/daf6ef39cfc287f3452d4f40ba14e40ba3a9f09a/abstract-concepts/four-bit-three-gate-detour-arbitrary-activity.md), let that probability be q, independent between coordinates, with fixed bits conditionally fair. On three coordinates exactly, the balanced bank minimizes the expected detour for **q<2/3**, and the antipodal bank minimizes it for **q>2/3**. Both attain the mean at q=2/3. Thus the mean optimizer itself switches, not just the upper tails.

## General mean formula and the three-bit threshold

Let S_j be a j-step lazy walk with steps −1,0,1 having probabilities q/2,1−q,q/2, and let g_q(j)=E|S_j|. For M split coordinates with minority counts n₁,n₂,n₃, the expected extra swaps are
```
qm − [g_q(M−n₁)+g_q(M−n₂)+g_q(M−n₃)]/2.
```
The proof is the same range identity for three sign-symmetric independent clocks; the activity changes their increments, not their decomposition. Exactly
```
g_q(j+1)−g_q(j) = q·P(S_j=0).
```
This follows by conditioning on the previous position: only at zero does one more step change the conditional mean absolute position. For 0<q<1, turning a constant column into a split column strictly improves the mean, since it increases two of the three arguments and every return probability is positive. In dimension three the only split profiles with three distinct gates are (1,1,1) and (0,1,2). Their kernel sums differ by
```
3g_q(2) − [g_q(3)+g_q(2)+g_q(1)]
 = q[P(S₁=0)−P(S₂=0)]
 = q²(1−3q/2).
```
A larger kernel sum means fewer expected swaps. The sign proves the stated transition. At q=1 the same conclusion follows from the full-activity characterization below.

## Two all-dimension regimes

For 0<q≤1/2, Fourier inversion writes the return probability as the mean of (1−q+q cos θ)^j. The base is nonnegative and at most one. Return probabilities strictly decrease, so g_q is discretely strictly concave and minority-type balance minimizes the mean in every dimension.

At **full activity q=1**, the optimal banks have no constant columns and exactly **two odd pair distances**. Round each of the three pair distances upward after dividing by two: r_i=ceil(d_i/2). The optimal r_i are as balanced as possible with sum m+1. Deal out the two odd distances among them so that d_i≤m. That bound is automatic for m≥5 and a valid allocation exists for m=2,3,4 (the distances at m=2,3 may be chosen 1,1,2 and 1,2,3).

To prove this, for simple symmetric walk g₁(2r−1)=g₁(2r)=2r binom(2r,r)/4^r. As a function h(r) this is strictly increasing and discretely strictly concave. The pair distances sum to 2M, and either zero or two are odd, so Σr_i≤M+1≤m+1. Any use of a constant column, or the all-even profile, leaves Σr_i≤m, and has strictly smaller kernel sum than the balanced attainable sum at m+1. A profile with the latter sum reaches its unique balanced optimum by concavity. Every displayed distance triple is realized by n_i=m−d_i, the three minority counts (with d_i the distance of the pair excluding gate i).

This is the expected-detour law for an abstract gate model. It does not assert the existence of larger Gold32 charts or say that the balanced bank minimizes all tails.

## The exact universal balance range is q≤2/3

The Fourier proof stops at 1/2, but return probabilities remain nonincreasing all the way to 2/3. Write c=1−q and P_j=P(S_j=0). The generating function
`Σ P_j z^j = (1−2cz+(2c−1)z²)^(−1/2)`
follows by taking the constant term of `1/(1−z[c+(q/2)(u+u^−1)])`. Differentiating gives
```
(n+1)P_(n+1) = (2n+1)c P_n + n(1−2c) P_(n−1).
```
For c≥1/2 use the earlier Fourier proof. For c in [1/3,1/2], the first two inequalities P₀≥P₁≥P₂ follow from P₀=1, P₁=c, P₂=c²+(1−c)²/2. Inductively, P_(n−2)≥P_(n−1) implies
`nP_n ≥ (n−1+c)P_(n−1)`.
Using this inequality in the recurrence for P_(n+1), the upper bound is at most P_n because
```
[n+1−(2n+1)c](n−1+c) − n²(1−2c)
  = (1−c)[2cn−(1−c)] ≥ 0.
```
For n≥2 the difference is positive, so the later inequalities are strict. Therefore g_q remains concave on integers through q=2/3. At the endpoint only its increments between arguments 1, 2 and 3 are tied. This gives the balanced optimizer in every dimension (and also the balanced-under-cap optimizer in the mean/worst frontier). At q=2/3 the only size where a distinct nonbalanced no-cap profile can tie is m=3: the only zero-loss balancing move exchanges pair distances (1,3) for (2,2), and then a third distance outside [1,3] would admit a strictly improving move. For q>2/3 the three-bit example rules out universal balance. Thus 2/3 is the sharp uniform activity boundary, not just a small-size crossing.
