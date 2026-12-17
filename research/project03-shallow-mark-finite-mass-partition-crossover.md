# The shallow-mark crossover: from one piece to Poisson–Dirichlet

In the [limiting marked-spine process](https://github.com/eliottcassidy2000/abstract-structures/blob/b4a9ae6e91983c4e310438ba11e16c2ab0bcb/research/project03-marked-frontier-immigration-and-independent-gaussian.md), let the mark depth satisfy x t_x → c in (0,∞) as the side-load threshold x → ∞. This couples the threshold and the mark depth **after** taking the original process limit. Write λ=π² and d=2λc. Then the total side load S has tail

    P(S>x) ~ exp(−λx) (2d+d²)/(λx).

Given S>x, the ranked piece sizes divided by S converge in ℓ¹ to a **finite** random partition of one. Its law, in random order conditional on the number m of pieces, is specified by the unnormalized density

    (1/m!) ∏ k_d(a_i),     k_d(a)=2(1−exp(−da))/a,

on a_i>0, Σa_i=1 (Lebesgue in the first m−1 coordinates, with a point mass when m=1). The common normalizer is 2d+d². In particular the limiting chance of a single macroscopic piece is 2(1−exp(−d))/(2d+d²). Given the sizes, the rescaled positions x r_i are independently truncated exponentials of rates 2λa_i on [0,c].

This joins the [single-large-jump position law](https://github.com/eliottcassidy2000/abstract-structures/blob/0ab2e99f2c53f181e311eca3c5449566b39b5ea5/research/project03-marked-frontier-largest-side-jump.md) and the [fixed-depth large-total PD(0,2) law](https://github.com/eliottcassidy2000/abstract-structures/blob/27eb91f2aa1a0e4d35644331980e6102169ad2f8/research/project03-large-total-spine-poisson-dirichlet-law.md). In the crossover family, taking d↓0 gives one piece; taking d→∞ gives PD(0,2).

## Calculation

Split off the first spectral mode G from the remaining modes W. With μ=λ/(1−t_x)², write d_x=x(μ−λ) and z=λ/μ. The first mode is compound Poisson with Poisson zero weight z². On scale a=y/x, exponential tilting of its intensity by exp(λxa) gives exactly k_{d_x}(a) da. If the total a-value is s>0, the contribution from m jumps to its density is consequently

    z² exp(−λxs) k_{d_x}^{*m}(s)/m!.

For any d>0 the sum of the convolution terms at total s is h_d(s)=2d+d²s. Indeed the Laplace transform of k_d at q>0 is 2 log(1+d/q), so the transform of the sum is (1+d/q)²−1. The convolution series is locally uniformly convergent: k_d≤2d, so k_d^{*m}(s)≤(2d)^m s^{m−1}/(m−1)!. This also controls the number of first-mode jumps when s stays in a compact interval. On G>x, the density pins s to 1+O_P(1/x), proving the claimed law for G and an independent Exp(λ) overshoot. The same conclusions hold for a threshold x−w with 0≤w≤o(x) uniformly on bounded w intervals.

For W the moment E exp(ηW) is bounded at every fixed η<9λ, and tends to 1 at such positive η by dominated convergence in the Lévy integral. For example, mode j≥1 contributes at most 2 log(1/(1−η/λ_j)), a summable bound. On W≤x/2 the exact h_{d_x} formula controls the tail after shifting by W by a constant times exp(λW) relative to the unshifted tail. On W>x/2 a choice η>2λ makes its probability negligible. This gives the same tail, law and overshoot for S, and W/x tends to zero conditionally. Sorting does not increase ℓ¹ distance. The conditional positions given first-mode sizes are obtained from the exact local jump intensity: v=λy((1−r)^(-2)−1) is exponential of rate one truncated at (μ−λ)y. Thus x r has the stated law. These conditionally independent location marks do not alter the partition weights.

For d↓0 the displayed single-piece probability tends to 1. For d→∞, take a size-biased sample from the conditioned partition. On a compact interior where a_i>0 and A_j=Σ_(i≤j)a_i<1, the first j sampled sizes have density

    h_d(1−A_j)/h_d(1) · ∏_(i=1)^j [a_i k_d(a_i)/(1−A_(i−1))],   A_0=0.

It follows directly by inserting the j ordered selected pieces into the convolution series. The limiting density becomes the product of Beta(1,2) densities in remaining-load coordinates. Since it integrates to one, the atom at exhaustion and all other boundary mass vanish for any fixed j. The residual mass after j selections has limiting expectation (2/3)^j, giving convergence also for decreasing rearrangement in ℓ¹.

## Earliest position

Let R_min be the earliest position among the limiting finite pieces, in the rescaled coordinates. For 0≤r≤c and q=2λr,

    P(R_min>r) = exp(−q) (2(d−q)+(d−q)²)/(2d+d²).

Indeed restricting each spatial mark to (r,c] replaces its piece weight k_d(a) by exp(−qa)k_{d−q}(a). Multiplication over the pieces pays exactly exp(−q) because their sizes sum to one. This concerns the earliest *macroscopic* piece, not the earliest point among the original infinite cloud of small jumps. It recovers the [fixed-depth spatial law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/577c9aa18aa62378486e6af98f4e1703e93ace36/sources/heraclitus-project03-large-total-spatially-marked-pd-law.md) when d→∞, but is not that exponential clipped at c: the remaining-depth polynomial also changes.

No finite-depth uniformity or arithmetic realization is claimed.
