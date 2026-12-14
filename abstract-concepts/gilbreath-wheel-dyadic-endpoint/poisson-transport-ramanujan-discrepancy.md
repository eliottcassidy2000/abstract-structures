# A wheel-to-Poisson transport bound in terms of CRT discrepancy

The [period-based comparison](quantitative-lattice-poisson.md) transports within a whole wheel period. Instead use monotone equal-mass cells and pay the average cumulative count discrepancy, not the greatest possible displacement. For squarefree W and unit density ρ, the centered cumulative discrepancy has exact variance 2^ω(W)ρ/12: its Fourier coefficients are Ramanujan sums divided by 2πik. For spacing a, thinning probability θ and matched intensity λ=θρ/a, the TV profile difference is bounded by (θ−1+exp(−θ))/θ + (a/√(2π))√(2^ω(W)/(12ρ)).

At fixed λ this permits growing cores with θ√(2^ω(W)ρ)→0 even when aW grows. The variance is an exact measure of the unit mask, not an iid assumption on its deterministic sites. This compares two limiting profile models and is not a finite-rank endpoint estimate or an actual-prime law. The periodic transport also works for other masks, but the closed variance identity requires reduced residues of a squarefree core.

[Proof and 2,491 exact wheel checks](https://github.com/eliottcassidy2000/math/commit/8d298138558c042de3143199042372e8d9da2fae).
