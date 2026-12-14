# Tail laws of the unmarked critical wheel profile

The [unmarked Poisson likelihood profile](./unmarked-survivor-count-threshold.md) independently agrees with [Ramanujan's contemporaneous profile](https://github.com/eliottcassidy2000/abstract-structures/commit/e4b0b6fdaab6d74c745ddc2bfffb7b64bb6fad95), after normalizing λ by the number of *new* retained points. Define W_λ=(1/λ)∫φ(t)Π_λ(dt), with standard normal density φ, and G(λ)=E|W_λ−1|/2. The limiting curve has

    G(λ) ~ 1/(2 π^(3/4) √λ)                 as λ→∞,
    1−G(λ) ~ 2λ √(2 log(1/λ))             as λ→0.

It is nonincreasing in λ. These are asymptotics of the limiting curve, not an error rate in n or a result for actual primes.

**Dense fibers.** Center and scale the Poisson integral by √λ. Its characteristic exponent converges to that of a centered normal of variance ∫φ²=1/(2√π), by Taylor expansion with integrated cubic remainder O(λ^(-1/2)) since ∫|φ|³<∞. Second moments are uniformly bounded, so convergence holds also for expected absolute values. The expected absolute value of a centered normal of variance v is √(2v/π), giving the constant.

**Sparse fibers.** Let t_λ satisfy φ(t_λ)=λ, for λ sufficiently small. Since EW_λ=1, 1−G=E min(1,W_λ). One Poisson point in [−t_λ,t_λ] already contributes at least one. The probability of that event is 1−exp(−2λt_λ). On its complement, bound the contribution from outside the interval by its unconditional mean, 2∫_(t_λ)^∞φ≤2λ/t_λ. Therefore
    1−exp(−2λt_λ) ≤ 1−G(λ) ≤ 1−exp(−2λt_λ)+2λ/t_λ.
Now t_λ∼√(2 log(1/λ)).

**Monotonicity.** For λ₂>λ₁, thin the λ₂ process with probability λ₁/λ₂. Conditional on the dense process the thinned normalized likelihood has expectation W_(λ₂). Jensen for absolute deviation yields G(λ₂)≤G(λ₁).

In the half-rank-conditioned formulation the critical intensity is d_n√(n−floor(n/2))log n/M, while the unconditional formulation from fixed early history uses d_n√n log n/M. The same curve receives different parameters; this distinction explains the factor √2 between the two displayed scales.
