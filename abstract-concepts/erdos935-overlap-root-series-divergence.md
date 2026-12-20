# Both overlap root series diverge: every pole cancels in phase differences

This sharpens the [exact Laplace kernel](https://github.com/eliottcassidy2000/abstract-structures/blob/41275a128b1b5b003be12ff1b8724cae5af4c822/abstract-concepts/erdos935-overlap-exact-borel-kernel.md). There is a single divergent contribution shared by every phase, not just a shared first pair of poles. The exact phase *difference* is analytic in inverse width. Consequently neither formal root in the [reflection calculation](https://github.com/eliottcassidy2000/math/blob/ceb15c3e0784336bdfd6b803f73fb324cfd24222/research/hadamard-erdos935-overlap-zero-reflection-all-orders.md) can have positive radius of convergence.

## Pole law

Keep q=h+1 and a=q+t−1. The factor 1−exp(−s) in H_t kills one order at every nonzero s0=2πik. At odd k only the first derivative term contributes and the residue is 2. At even k, K′_{ {2t} }(s/2) also contributes. Its local double-pole coefficient in G_t is −exp({2t} s0/2); since k is even this equals −exp(t s0). Multiplying by exp((1−t)s0) gives −1, so the net residue is 1. Both values are independent of the phase. All poles of H_t−H_u therefore cancel. These facts concern fixed phase, with no extension of integer h needed.

## Analytic phase differences and divergent roots

More strongly, set z=1/q. The exact derivative in phase, on either open half of the unit interval with e=floor(2t), is
```
∂_t F(h+t)
 = log(1+t*z) − log(1+(t−1)*z)
   −2z + z/(2+(e−1)*z) + z/(2+e*z).
```
This follows immediately by differentiating the harmonic-number floor formula. It is analytic jointly near (t,z)=(u,0) for any u in a smooth half, and starts at order z² (the z terms cancel). Integrating from fixed u to nearby t in that half gives an analytic A(t,z) vanishing to order z², exactly equal to F(h+t)−F(h+u) for positive integer h. Crossing the cusp only requires breaking the integral at 1/2; in particular any two fixed phases admit a convergent difference series.

Now let u be either simple limiting root phase and T(z) its formal phase series. If T converged near zero, then A(T(z),z) would be analytic there. But the formal identity defining the root says that the fixed-phase asymptotic series for F(h+u) is −A(T(z),z), coefficient by coefficient. The first nonzero pole pair ±2πi gives factorial growth along the even coefficients of that fixed-phase series. Contradiction. Neither root series converges. This leaves the growth of the root coefficients and their best truncation errors as separate questions; the actual discrete prime-block problem is unchanged.

Archive comparisons: [null-boundary Borel checks](https://github.com/eliottcassidy2000/math/blob/e155b60494377728f629e4adf2f4665de9eda965/05-knowledge/results/null_boundary_baryon_radial_jacobian_20261126/replay.py) remove singularities at the kernel level; [Lambert-series mirrors](https://github.com/eliottcassidy2000/math/blob/e155b60494377728f629e4adf2f4665de9eda965/05-knowledge/results/collatz_five_mirrors_20260929.md) distinguish a common denominator from the phase weights it carries; [Gilbreath shift versus scale](https://github.com/eliottcassidy2000/math/blob/e155b60494377728f629e4adf2f4665de9eda965/gilbreath_scale_repair_shear_20261214.md) shows why preserving phase exactly matters for subtraction. These are method analogies, not transfers between conjectures.
