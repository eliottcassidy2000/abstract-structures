# Quantitative bridge from a partially marked lattice to the Poisson profile

In the [partially marked endpoint model](https://github.com/eliottcassidy2000/math/commit/048a6856afac663b0c3cdfd0186bf66c859b7d36), fix a finite leftover CRT core of period W with K eligible lattice positions per period. Let the spatial lattice spacing be a, and let each eligible site survive independently with probability θ. Put ℓ=aW/K and λ=θ/ℓ. Let F_lat and F_Pois denote the likelihood TV functionals for this thinned, uniformly shifted lattice and a homogeneous Poisson process of the same intensity, with weights φ/λ where φ is the standard Gaussian density. Then
```
|F_lat − F_Pois| ≤ θ/2 + a W sqrt(2/π).
```
The bound also works for a non-CRT periodic core. It is a rate for interpolating the limiting profiles, not a finite-rank estimate for actual primes.

**Proof.** Condition on the spatial shift and the rotation of the periodic mask. In each interval of physical length aW, assign the K eligible sites bijectively to a partition into K cells of length ℓ, entirely within that period block. Poisson cell counts Z are independent Poisson(θ). Couple each count to an independent-per-cell Bernoulli B of mean θ by taking B=1 whenever Z≥1, and otherwise adding a success with the missing probability. Then E|B−Z|=2(θ−1+e^(−θ))≤θ².

First move every Poisson point to its assigned eligible site. The displacement is bounded by aW. For any physical points u,v separated by at most aW, |φ(v)−φ(u)| is bounded by ∫_[u−aW,u+aW]|φ'|. Integrating against the uniform Poisson intensity and dividing by λ, this moves the likelihood in expected absolute distance at most 2aW||φ'||₁. Then replace counts by the independent B's. The expected change is at most (θ²/λ) times the expected sum of φ at the eligible sites, namely 1/ℓ by the uniform spatial shift and the stationary mask phase. That second change is at most θ. Finally the expectation of |X−1|/2 is 1/2-Lipschitz for this coupling, and ||φ'||₁=√(2/π).

For a fixed core with θ=λℓ, convergence is therefore O(θ) at fixed positive λ as the escaped thinning becomes sparse. The explicit W factor says which error cannot be kept uniform when the leftover core itself grows, clarifying why a separate CRT factorial-moment proof is useful there.
