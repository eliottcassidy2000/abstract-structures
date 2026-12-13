# Mark the number of missed Artin primes, not just the surviving shapes

Input: [the all-polynomial-scale Artin delay law](https://github.com/eliottcassidy2000/math/commit/fe0cda224d333bc5d236af9dc2185c8b7bdc8f12), [the two-tail joint law](gilbreath-artin-packet-joint-law.md), and the same Hooley GRH hypothesis. For a uniformly chosen odd w≤c k^θ surviving Artin primes through k, let J count the Artin prime factors of w greater than k, with multiplicity. Limits below take k→∞ at fixed θ>0 before θ grows. These are admissibility counts, not prime tuples in the actual array.

Define B(θ,s) by inserting s^j into the j-factor simplex term of the original B(θ). Then the limiting probability generating function of J is B(θ,s)/B(θ,1), and it satisfies the marked delay law
```
θ ∂_θ B(θ,s)=δ[s B(θ−1,s)−B(θ,s)],
B(θ,s)=θ^(−δ) for 0<θ≤1;  B(θ,s)=0 for θ≤0.
```
Here δ is the Artin density. The proof is termwise in the original finite simplex at fixed θ, so no uniformity in θ or unbounded prime-factor number is assumed. Equivalently use the original Laplace calculation with the kernel reweighted by s; its exponential factor uses δs. This gives the whole marked distribution, including the separate category at θ=2 in the two-tail model.

## The permanent-avoidance share decays with θ

In the iterated limit θ→∞, the fraction of survivors with no missed Artin prime is θ^(−δ)/B(θ,1), asymptotic to
```
e^(γδ) / Γ(1−δ) · θ^(−δ).
```
Thus survival counts tend to their Euler-product constant while the chance of finding no factor beyond the cutoff tends to zero.

There is also a clean law for the largest missed prime. Normalize its log as U=log(q_max)/(θ log k), taking U=0 if J=0. For any fixed 0<a<1, the event U≤a restricts all t_i to ≤aθ. In the k-limit its numerator is the same finite simplex integral, but with that upper bound. The transform of the restricted numerator on x>0 at a fixed bound R=aθ is
```
Γ(1−δ) z^(δ−1) exp(δ ∫_1^R e^(−zt)dt/t).
```
This is an exact fixed-scale certificate that distinguishes the number of missed primes from the maximum-size mark. It does not justify replacing the finite cutoff by an infinite one when θ grows along with k. A separate scaling analysis is needed for the full largest-factor limit.

## First moments of the marked factors

Let b=lim_(θ→∞)B(θ,1)>0, and abbreviate B(θ)=B(θ,1). Marking one factor in the finite simplex provides an exact expectation formula. For every bounded test function φ on [1,θ],
```
E Σ_(missed factors) φ(log q/log k) = (δ/B(θ)) ∫_1^θ φ(t) B(θ−t) dt/t
```
in the fixed-θ limit. Indeed, the j choices of the marked factor change j! to (j−1)!, and the unmarked variables give B(θ−t). The same formula applies to φ(t)=t/θ at fixed θ. Taking φ=1 gives the expected number of missed factors, while φ=t/θ gives the expected fraction of normalized log size carried by them.

Using the source's factorial convergence of B to b and integrability of θ^(−δ) at zero, the number expectation is **δ log θ + O(1/θ)**. Subtract b under the integral and use u=θ−t: on u≤θ/2 the denominator θ−u≥θ/2 and ∫|B(u)−b|du is finite; on u>θ/2 factorial decay absorbs the remaining log θ. Replacing B(θ) in the denominator by b costs still less. The normalized missed log-mass expectation is **δ+O(1/θ)**, directly from δ/(θB(θ)) times ∫_0^(θ−1) B(u) du. These estimates are iterated limits, not claims uniform in k and θ. They quantify separately the number of labels that escape a fixed cutoff and how much of the factorization those labels carry.

[Escaped log-mass beta law with its first correction](https://github.com/eliottcassidy2000/math/commit/ca3d483e2a468a1ee3b6291a62442fae92982649): the residual simplex face and the missing singleton faces give the explicit order-1/theta bias in every fixed beta moment. The count and log mass have limiting covariance delta(1−delta), despite independent Artin colors conditional on exposed sizes.

## The count variance has a non-Poisson constant defect

The second factorial moment in the same iterated limit is
```
E[J(J−1)] = δ²/B(θ) ∫_{t,u≥1, t+u<θ} B(θ−t−u) dt du/(tu).
```
This comes from choosing an ordered marked pair of distinct factors, just as the first moment marked one. For large θ replace B by b inside the integral with error O(log θ/θ): at sum s=t+u the integration density is 2 log(s−1)/s for s≥2. For s≥θ/2 it is O(log θ/θ) and |B(θ−s)−b| integrates to a constant. For s<θ/2 the factorial convergence absorbs even a squared logarithm. The denominator replacement costs less.

The constant-density simplex integral equals (log θ)² minus
```
∫_{x,y∈[1/θ,1], x+y>1} dx dy/(xy)
   = ζ(2) + O(1/θ).
```
To see the constant, integrate y first on the unrestricted triangle x+y>1 in the unit square to get ∫_0^1 −log(1−x) dx/x=Σ_{m≥1}1/m². The discarded edge strips each cost O(1/θ) since −log(1−x)/x is bounded near zero. The first-moment estimate above gives (E J)²=δ²(log θ)²+O(log θ/θ). Thus
```
Var(J) = δ log θ − δ² ζ(2) + O(log θ/θ).
```
The leading variance matches the mean, but their difference tends to a strictly negative constant, priced by the two-factor region exceeding the available log budget. This is separate from the covariance with the total escaped log mass, and relies only on the same cutoff asymptotic and order of limits.
