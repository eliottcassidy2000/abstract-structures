# Absolute moments select even cumulant grading

For a bounded integrable Poisson jump kernel with a smooth strictly monotone interval, the dense absolute-deviation expansion uses only even degrees in the grading r−2 of cumulant r. A monomial of cumulants contributes with the sign of its real characteristic-function term and a Gaussian double factorial. The Gaussian wheel profile's second relative coefficient is positive after the first negative correction, in agreement with the [parallel Edgeworth computation](https://github.com/eliottcassidy2000/abstract-structures/commit/f41e37be5aee7618560b6f3d6c11b50dcce6e869).

**Obstruction.** A unit step kernel gives ordinary Poisson counts: the first correction depends on the fractional intensity because secondary Fourier peaks remain. Local cumulants and cancellation at frequency zero do not justify dropping these modes. Compare the [old box-spline Fourier carrier](https://github.com/eliottcassidy2000/math/blob/70c3fa22057de7bda5a4aae3125c442539512a18/01-canon/theorems/THM-4392-lrc14-raw-carrier-box-spline-fourier-poisson-duality.md) and the [sparse overlap correction](https://github.com/eliottcassidy2000/abstract-structures/commit/a41372294a77a462eca3f70cfc8e1e0605165203/abstract-concepts/gilbreath-poisson-critical-profile-sparse-correction.md).

The expansion is for the limiting profile, not a uniform error estimate at growing finite rank or a result for actual prime endpoints.

[All-orders proof, lattice example and replay](https://github.com/eliottcassidy2000/math/blob/4d784723064a64e468c00d3e56dfb11abf9c28ba/research/ramanujan_granville_poisson_dense_all_orders_and_lattice_control_20261214.md).
