# Delay-only oscillations with a chosen protected floor

**Carrier:** the auxiliary delayed activation model for Erdős #25. Let F(n) be original harmonic hit mass, H(n) total harmonic mass. **Mark:** keep the future surplus C_d(y)=min_(n>=y)(F(n)-d H(n)), not just the current surplus.

Freeze new thresholds until the cumulative missing mass first crosses C_d(y), then release. Since the future surplus is nondecreasing, the overshoot is at most the weight of one hit. This protects the entire subsequent interval, and a future point attaining the surplus minimum witnesses a value arbitrarily close to d. A later selected peak can still be preserved by making the prior lost mass negligible.

This extends the [Haar-trough delay construction](https://github.com/eliottcassidy2000/math/commit/e0023e34380a5f3d378261c828105f36e82615b7): every lower limit between Haar mass and the original lower density is attainable, with the old upper density and all old chart-limit vectors retained. The same argument applies to other counting weights with negligible single-hit mass and correct finite-period averages. The [Abel comparison](erdos25-abel-residue-limit-and-quintic-sharp-cutoff.md) needs the actual activated indicator; it does not provide the missing positive excess. This update alters activation times and is not a counterexample to the modulus-threshold problem.

[Proof](https://github.com/eliottcassidy2000/math/blob/7a689b2a0a9972c68125bd09586fdf6017f3e895/research/erdos25_delay_lower_limit_continuum_future_surplus_20261214.md).
