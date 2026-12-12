# The winning coupled rail has a limiting angle law

Starting from the [coupled-win frequency and rail formula](https://github.com/eliottcassidy2000/math/blob/03b25b5b64af1d4d377b48877d5ded1b7166c477/05-knowledge/results/four_orbit_gaussian_heat_minimum_and_repunit_shapes_20261212.md#when-the-coupled-rail-wins-and-how-often), fix a qualifying prime p, h=(p−1)/4, and a Gaussian prime π over p. Use θ=arg(π/conj(π)). Let u and v count digit-chain visits to the two residue bands of size h. On a strict win u=v>0 the generator g is Q exp(iuθ). Thus the minimum divided by Q is

    M = (1 + |cos(uθ)| + |sin(uθ)|)/2.

Over strict wins in a full L-digit bank, uθ modulo 2π converges to uniform measure, with exponential decay for each *fixed* nontrivial Fourier coefficient up to a sqrt(L) factor. Hence among strict wins the limiting distribution of M is supported on [1,(1+sqrt(2))/2], with CDF

    F(z) = 1 − (4/π_circle) arccos((2z−1)/sqrt(2))

on that interval; it is 0 below and 1 above. In particular the conditional mean tends to 1/2+2/π_circle, and both endpoints are approached by infinitely many strict wins, even though neither is attained on a strict win. Multiplying F by the winning frequency gives the unconditional leading prevalence of strict wins below a fixed normalized price.

## Proof

Write f=1 on band A, −1 on band B, 0 elsewhere, and b=1_A. The prefix chain has strictly positive transition P=(1−1/p)U+I/p. For any nonzero integer m, the Fourier-weighted count for u=v, divided by p^L, is

    (1/(2π_circle)) ∫ e₀ᵀ [P diag(exp(i t f + i mθ b))]^L 1 dt.

If a matrix P diag(z) with |z|=1 has spectral radius 1, equality in the triangle inequality at a maximal coordinate of an eigenvector makes all z_j w_j equal, by positivity; then all w_i agree and all z_j agree. Here the three phases are 1, exp(i(t+mθ)), exp(−it). They cannot all agree: this requires t=0 and exp(imθ)=1. The last condition is impossible by the distinct Gaussian prime ideals of π and conj(π). Compactness gives a uniform spectral radius strictly below 1 for t modulo 2π. A resolvent integral on any larger radius below 1 bounds all powers uniformly by O(ρ_m^L). The no-visit terms u=v=0 are exponentially rare and may be subtracted. Divide by the established strict-win probability asymptotic to a positive constant times L^(-1/2). The Fourier criterion gives Haar measure, after which elementary integration gives the CDF and mean.

The same proof with exp(2π i m b/d) gives uniformity of u modulo any fixed d among strict wins. It also holds with any fixed most-significant prefix: only the starting residue and Fourier phases change, and the untilted local limit at any fixed count difference has the same leading term. The proof is about cutoffs at a fixed conductor, not about primes.