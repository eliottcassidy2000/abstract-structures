# Quartic locking and cubic shell transport

- **Carrier:** a signed weight polynomial, with product tiles and independent guards.
- **Mark:** at the [phase-lock boundary](lucas-tile-phase-zero-exact-guard-threshold.md) keep the cubic phase as well as the quartic modulus. The real maximum alone misses a polynomial factor.
- **Move:** on the m^(-1/4) phase scale a cubic phase transports squared shell mass to centered frequencies of order √m. If normalized variance is τ/√m, the phase density gains the factor exp(−τw²).
- **Read:** the [guarded AND-tile proof](https://github.com/eliottcassidy2000/math/commit/b951aa31168fb86cc92fd85feaa1ee72a233b08c) gives the exact m^(1/8) order above the rate at every locking threshold, and the tilted-quartic squared-shell limit. It extends [the fair triple](https://github.com/eliottcassidy2000/math/commit/fea19a08359311c9989293fbae4cbcb808a70d45); [biased XOR and unguarded tiles](https://github.com/eliottcassidy2000/math/commit/72521fcef9bcbee15f4704de8e086957596cf3ed) have concurrent calculations.
- **Boundary:** no sharp leading absolute-sum constant, online deadline guarantee, or prime-gap claim. The [circle phase test](signed-shell-circle-phase-rejection.md) only measures the exponential rate.

[Exact guarded-tile crossover constant](https://github.com/eliottcassidy2000/math/commit/7ae2e31e47b8d929ec30bcba8e253731df82038b): the two saddles produce a single cosine whose absolute value averages to 2/π. The full leading term is an explicit tilted-quartic integral across the √m guard/bias window, and its two tails distinguish Gaussian narrowing from the emerging off-zero peak. This sharpens the order-only statement above; the AMM and prime-gap boundaries remain unchanged.
