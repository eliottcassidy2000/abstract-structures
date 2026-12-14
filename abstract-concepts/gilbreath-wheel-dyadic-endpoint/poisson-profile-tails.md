# Endpoint asymptotics of the Poisson-weighted critical profile

For the [growing-wheel transition](https://github.com/eliottcassidy2000/math/commit/adadc4df0ebc58e5ce671fb999f94e8dc5a9004c), write Xλ=λ⁻¹∫φ dΠλ and F(λ)=E|Xλ−1|/2. Here φ is the standard normal density. Then
```
1−F(λ) ~ 2λ sqrt(2 log(1/λ))                  (λ→0)
F(λ) ~ 1 / (2π^(3/4) sqrt(λ))                 (λ→∞).
```
These are limits of the critical profile, not uniform error estimates for an endpoint sequence leaving the critical regime.

**Sparse end.** Since E Xλ=1, 1−F=E min(Xλ,1). Take R satisfying φ(R)=λ. Any Poisson point in [−R,R] contributes at least one to Xλ. The probability of that event is 1−exp(−2λR). On its complement, Xλ comes only from the two tails, whose unconditional expected contribution is 2∫_R^∞φ≤2λ/R. Thus 1−F is between 1−exp(−2λR) and that quantity plus 2λ/R. Since R~sqrt(2 log(1/λ)), this proves the first formula.

**Dense end.** The log characteristic function of sqrt(λ)(Xλ−1) is λ∫(exp(itφ/√λ)−1−itφ/√λ), whose quadratic term is −t²∫φ²/2 and whose error is O_t(λ^(-1/2)∫φ³). It converges to the centered normal with variance ∫φ²=1/(2√π). The centered variables have bounded second moment so their absolute means converge. This proves the second formula. The two mechanisms differ: sparse overlap is the probability of a single sufficiently heavy site, while dense overlap is the variance of all the small contributions.
