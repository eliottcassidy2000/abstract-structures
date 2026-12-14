# Periodic wheel marks have a universal first Poisson correction

The [mask-free first correction](https://github.com/eliottcassidy2000/math/commit/7a9257e746684850f17b244f5999a3a3824050ca) holds unchanged for every fixed periodic mask. Keep K eligible slots in each period of W slots. Thin the eligible sites independently with probability η, and shrink the physical slot spacing a so λ=ηK/(aW) stays fixed. Let F_lat and F_Pois be half the mean absolute deviation of the respective likelihoods from one, weighted by w=φ/λ. Then
```
F_Pois−F_lat = η C(λ)+o(η),
C(λ) = (λ/2)∫ E[(w(x)−|S+w(x)−1|)_+] dx > 0 ,
S=∫w dΠ_λ.
```
In particular the first coefficient does not depend on the arrangements within the periodic core. This concerns the limiting profiles, not any claim about primes.

**How to center an irregular support.** Do not match the whole irregular set to one common equal-cell partition, as in the [absolute-error coupling](https://github.com/eliottcassidy2000/abstract-structures/commit/b960343f9f0765d21d6c55ee3c2d6d5d95079690); that transport can have a first-order positional drift. Instead split sites into K separate arithmetic progressions (“rails”) according to their slots. Split the Poisson comparison into K independent Poisson processes of intensity λ/K. In a rail assign to each site its own centered interval of length aW. Different rails' intervals overlap in physical space, but belong to independent processes and so do not interfere. Each count is Poisson with mean (λ/K)aW=η, and their superposition before centering is exactly the original homogeneous process.

The mask-free centering estimates now apply on every rail, with cell diameter aW and the same total intensity λ. The conditional mean positional error is O((aW)^2) and its L2 norm O(aW). The no-atom argument at likelihood one removes the cusp error to o(aW)=o(η) because K is fixed. Telescope the one-site Bernoulli-to-Poisson replacements exactly as in the mask-free proof: the centered local second difference of the hinge is 2(w−|S+w−1|)_+. Intermediate backgrounds converge uniformly to S in W1 by the same positional and count coupling (a removed site's expected weight is O(η)). The summed per-site O(η³w) remainder is O(η²). The K shifted Riemann sums have total density K/(aW)=λ/η, giving precisely the displayed coefficient. Positivity follows from the full positive support of S. This extends the cheaper first-order transport by separating the rails before gluing them, rather than requiring a single planar allocation of nonoverlapping cells.
