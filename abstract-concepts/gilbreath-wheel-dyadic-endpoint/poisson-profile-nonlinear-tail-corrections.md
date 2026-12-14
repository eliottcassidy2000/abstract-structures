# The two ends of the Poisson profile have different nonlinear corrections

Start from the [unmarked critical profile](unmarked-survivor-count-threshold.md). At low point intensity lambda, write phi(t)=lambda. The central-hit probability and the *unclipped* exterior Gaussian mean give the sparse overlap up to a smaller nonlinear loss. That loss has sharp coefficient (1−pi²/12)(2 lambda/t)²: two exterior jumps can exceed one, though neither can do so alone. Truncating tiny jumps controls their effect before taking the two-jump limit.

At dense intensity the first correction to the leading TV goes as lambda^(-3/2), not lambda^(-1). As also obtained in [the parallel Fourier derivation](https://github.com/eliottcassidy2000/math/commit/9f5219d2de287ccc2334e92994f3328edd3abd70), the relative coefficient is (2/3−1/sqrt(2))/(24 sqrt(pi)): squared skewness competes with the fourth cumulant and loses. Thinning orders the curve strictly. These are properties of a limiting Poisson law, not a growing-rank error bound or prime distribution.

[Proof and numerical coefficient check](https://github.com/eliottcassidy2000/math/blob/721b5a705836f66b2381251310300ef13a7c6f04/research/growing_wheel_poisson_profile_two_term_asymptotics.md).
