# Free Pollock norm: nonsplit primes have linear high-moment growth

The [split-prime shared-target law](https://github.com/eliottcassidy2000/abstract-structures/blob/8771a1cd9a6878b7c3e9c1eb214d16b31bf75cd0/concepts/pollock-local-vs-global/shared-target-free-norm-all-moments.md) has sharp high-moment order r². At every nonsplit odd prime, including ramified 3, the answer is instead linear: c_p r ≤ sup_k ||D_k||_r ≤ C_p r. Here D_k is the output probability density relative to uniform paired residues, with the two norm coordinates sampled uniformly, and h and a also independently uniform. At 3 this holds either for a fixed-sum discrepancy chart averaged over h, or when the final pair is observed modulo 3^k and the extra digit of h is sampled uniformly.

## Norm densities are bounded

At an inert prime p, the Eisenstein norm has even valuations 2j. The two coordinates have common p-adic content j with probability (1−p^(-2))p^(-2j). After removing that content the norm is a uniform unit: the finite-field norm is onto and multiplication by units makes all fibers equal, with lifts supplied by the nonsingular norm. Relative to uniform residues modulo p^ell, the density at nonzero even valuation is 1+1/p, at odd valuation it is zero, and at zero it is at most one.

At 3, write N=x²+3y², up to the unit square factor 1/4. The terms' valuations have opposite parity, so cannot cancel. The event v_3(N)≥j has probability 3^(-j) (count the separate lower bounds on v_3(x),v_3(y)). At each exact valuation j the leading unit is 1 mod 3. Holding the nondominant coordinate fixed, the dominant unit square fills and weights the higher digits uniformly. Thus the normalized density is exactly 2 on nonzero residues of leading unit 1, zero on the opposite unit, and 1 at zero. This concerns the norm sampler; it does not override the [ternary output support tests](https://github.com/eliottcassidy2000/math/blob/5e0dde2cc2002f64a13777fdf4c0ab3b7b74a2be/research/cauchy-pollock-shared-five-complete-ternary-image.md).

## Upper and lower moment bounds

Use V=P_h(a)−aN, with P_h(a)=a(19a²−8ha+h²), so V=(T(h)−T)/4 for T(h)=(h³−h)/6 and the tetrahedral total T. At center valuation t, the normalized density as a function of V is at most C_p p^t and is supported on a cylinder of measure p^(-t). Including the atom a=0, averaging over the centers and applying the triangle inequality gives
    ||D_k||_r ≤ C_p Σ_(0≤t≤k) p^(-t/r) = O_p(r).
For h and V both zero mod p^m and 3t<m, the norm required at a center of valuation t has exact valuation 2t: 19 is a unit at every nonsplit odd prime. At 3 its leading unit is 19=1 mod 3, so the branch passes there too. Each layer contributes a positive constant to the density after averaging over centers. Hence D_k≳_p m on a box of mass p^(-2m), and taking m comparable to r proves the lower bound.

To see the actual ternary pair, work at k≥m+1. For h modulo 3^k, the three possible extra digits shift T(h) modulo 3^k only by multiples of 3^(k−1); this follows by expanding (h³−h)/6. They preserve the lower-bound box modulo 3^m. The upper bound survives the average of these three translated densities by convexity. Finally O is recovered from h+4T, so this is the same moment order for the paired residues themselves.

One consequence is an exponential upper tail on nonsplit densities, with matching exponential-order examples across depths, rather than the square-root exponential order of the split-prime result. These are local marked probabilities, not counts at prescribed integer heights.
