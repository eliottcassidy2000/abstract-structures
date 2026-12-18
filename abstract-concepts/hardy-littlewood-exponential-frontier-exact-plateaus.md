# Exact plateau correction for the exponential-moment frontier

In the intermediate microscopic regime, set b=2/3, δ=μ−b, and F=2f₁/3 as in the [exponential frontier note](https://github.com/eliottcassidy2000/abstract-structures/blob/6c7bcc451faf7830e5f203a8a3f0dc4561b7c8e3/abstract-concepts/hardy-littlewood-microscopic-discrete-exponential-frontier.md). Write B=1+b(e^(τ)−1) and interpolate e^(τm) linearly at the integers by L. Let
```
K=B+δ(L(h)−B)/(h−b), P=δ/(h−b), a=floor(h), θ=h−a.
```
For every fixed τ>0 and sufficiently large K, the limiting calibrated optimum is exactly
```
(1−P)F + P[(1−θ)g_a+θg_(a+1)],   g_m=f_(2m²).
```
In particular the unresolved error in the earlier formula consists of the two explicit finite-height plateau scores.

**Proof.** The concatenated 011, a, and a+1 plateaus give the lower bound with these proportions and satisfy both moment equalities in the limit. As in the [exact power-moment proof](https://github.com/eliottcassidy2000/math/blob/eec2a0a9e10e8a5a29eb145c6a69eb1f46d1ed9b/research/hardy-littlewood-microscopic-exact-moment-frontier.md), delete counts at least A=floor(εa), and let d be the compressed tape's residual deficit weighted by its retained fraction. The seam loss plus the pure-window convexity estimate give D≥E[(F−g_M)1_(M≥A)]+d/2. That inequality is independent of the moment budget.

Set c_m=F−g_m, E_m=e^(τm), u=E_(a+1)−E_a, Q=(a−b)u−(E_a−B), and Δ=c_(a+1)−c_a. The unique chord price exact at a,a+1 is λ(m−b)−η(E_m−B), with η=(c_a−(a−b)Δ)/Q and λ=Δ+ηu. Here η is positive and asymptotic to F/(a u), and λ~F/a. The sequence c_m−λ(m−b)+η(E_m−B) is strictly discretely convex on m≥A for large a: its second difference is at least η(e^τ−1)²E_m−4g_m when the forward second difference starts at m. The positive term is bounded below by a constant times exp(−τa)/a, whereas g_m is O(exp(−c a²)) uniformly on m≥A for fixed ε>0. The sequence vanishes at consecutive integers a,a+1, so it is nonnegative on every integer m≥A.

For q=Pr(M≥A), low contributions to mean and exponential moment are at most b(1−q)+CAd and at least B(1−q)−Cd, respectively, by the [clipping estimates](https://github.com/eliottcassidy2000/abstract-structures/blob/6c7bcc451faf7830e5f203a8a3f0dc4561b7c8e3/abstract-concepts/hardy-littlewood-microscopic-discrete-exponential-frontier.md). Summing the chord over the high set therefore gives at least λδ−η(K−B)−C(λA+η)d. Choosing ε sufficiently small absorbs this error into d/2. The remaining lower bound on D equals P[(1−θ)c_a+θc_(a+1)] by the calibration identities, matching the construction.

This shows separately what the seams determine and what the convex cost determines. The former is a fixed inequality for windows on marked integer tapes; the latter picks the neighboring plateau heights. It assumes no arithmetic exponential-moment law for primes.
