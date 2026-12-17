# The shallow microscopic clock is slower by 3/x

Fix τ,b>0 in the limiting Poisson spine. Give it depth τ/x and condition on total load S>x. Observe just the higher spectral modes, keeping sizes Y≥b/x² and multiplying their positions by x. On [0,τ], the **whole unmarked position process** is within O_(τ,b)(x⁻²) in total variation of a homogeneous Poisson process of rate

    ρ − 3/x,     ρ = 1/√(πb).

Without the rare conditioning the rate to the same accuracy is ρ−4/x. The +1/x correction from conditioning does not follow from the leading asymptotic equivalence of the two conditioning events. The approximation by the uncorrected rate ρ has exact error

    (3τ/x) Pr(Poisson(τρ)=floor(τρ)) + O_(τ,b)(x⁻²).

The tilted law below estimates the higher-mode marginal, not its full finite-x independence from the macroscopic partition. No finite read-bank approximation is used.

## The higher modes need a tilt at this accuracy

Put λ=π², and write S=G+W with G,W the respective first- and higher-mode loads. By [the exact first-mode tail](https://github.com/eliottcassidy2000/math/blob/701ddf79750bc40da6fe485572e6a7f920049543/research/project03-marked-spine-shrinking-depth-crossover.md), for a>0 that tail is e^(−λa)(A_x+B_x a), with A_x=1−(1−τ/x)^4 and B_x=λ(1−(1−τ/x)^2)^2. The likelihood of the higher-mode configuration under S>x, relative to its original law and before normalization, is F_x(W)=Pr(G>x−W)/Pr(G>x). For W<x this is exactly

    exp(λW)(1−κ_x W),   κ_x=B_x/(A_x+B_x x) ≤ 1/x.

For W≥x the contribution to E[F_x(W)] is exponentially small: use the higher-mode moment at 3λ, uniformly bounded, and Pr(G>x) of order e^(−λx)/x. The corresponding exp(λW) tail is also exponentially small. Moreover E[W exp(λW)]=O_τ(1/x). One direct proof differentiates the Poisson Laplace exponent: each higher mode has r-density of its tilted first moment 4λ_j (1−r)^−3 /(λ_j/(1−r)^2−λ)^2 = O(1/λ_j), with a uniform constant for r∈[0,τ/x]; then integrate and sum. It follows that E|F_x(W)−exp(λW)|=O_τ(x⁻²). Normalizing both likelihoods preserves this error since their normalizing constants are bounded away from zero. Exponential tilting by exp(λW) gives a Poisson law with the original higher-mode intensity multiplied by exp(λy). This is a total variation approximation to the entire higher-mode configuration before imposing the cutoff.

## The two parts of the rate correction

Use the [spectral intensity](https://github.com/eliottcassidy2000/abstract-structures/blob/bb9bbc61c3227e25f9bff9c9fe9ef6ef70a6c53d/research/project03-large-total-spine-marked-exponential-race.md), λ_j=π²(2j+1)². At scaled position u, put c=1−u/x and E_j=exp(−λ_j b/(c²x²)). The unconditioned position density above the cutoff is (4/(xc)) Σ_(j≥1) E_j. Poisson summation for the half-integer Gaussian, or its standard theta identity, gives

    Σ_(j≥0) E_j = cx/(4√(πb)) + O_b(x exp(−const_b x²)),

uniformly on the bounded depth window. Removing j=0 subtracts 1+O_b(x⁻²), and the prefactor yields ρ−4/x+O_(τ,b)(x⁻²).

After tilting, the position density is instead

    (4/(xc)) exp(λb/x²) Σ_(j≥1) (1+λc²/(λ_j−λc²)) E_j.

The exp(λb/x²) prefactor contributes only O_b(x⁻²). In the summable correction sum one can replace c² by 1 with error O_τ(1/x), since the differences of the rational factors are bounded by O_τ(1/(x j²)). Replacing E_j by 1 costs O_b(1/x): sum O(min(j²/x²,1)/j²) below and above j=x. The resulting sum telescopes:

    Σ_(j≥1) λ/(λ_j−λ) = Σ_(j≥1) 1/(4j(j+1)) = 1/4.

This adds +1/x to the density. The uniform density error O_(τ,b)(x⁻²) gives the claimed total variation error by coupling the two Poisson processes on their common intensity and bounding the unmatched points. The unconditioned approximation follows the same way.

For sharpness against the uncorrected Poisson law, conditional on the count both homogeneous processes have the same uniform sorted positions. The total variation distance is therefore precisely that between their counts. For small ε>0 the distance between Poisson(μ−ε) and Poisson(μ) is ε Pr(Poisson(μ)=floor μ)+O_μ(ε²). Differentiate the probabilities in ℓ¹: the derivative has positive and negative parts whose mass is the maximal point probability, by telescoping p'_n=p_(n−1)−p_n. Here μ=τρ and ε=3τ/x; the triangle inequality absorbs the O(x⁻²) approximation. Integer μ causes no ambiguity because the two modes have the same height.

## Check and relation to the leading law

For b=1 and u=1/2, the exact tilted rate gives x times its difference from ρ of approximately −3.22664, −3.07750, −3.02011, −3.00676 at x=30,100,400,1200. The leading [joint shallow first-arrival and stable-mass law](https://github.com/eliottcassidy2000/math/blob/f1e4e50ead1155d72fb58efcdbc9b548c08d47e0/research/project03-shallow-spine-first-jump-and-stable-mass.md) retains a constant-rate microscopic clock alongside the finite bridge; the correction here detects a bias invisible to that limit. It is specifically an *unmarked* position correction: no corresponding uniform approximation of the marked size law is claimed.
