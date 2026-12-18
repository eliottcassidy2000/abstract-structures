# The marked primorial cusp law

The [primorial crossover](cyclic-lattice-short-vector-exact-cusp-law.md) gives the mass of a short-vector event. The same exact direction sum identifies its internal registers. Let N be the primorial through y, R=y^u with fixed u>0, and sample a uniform cyclic index-N lattice conditioned on lambda_1<=R. For large y this event has a unique primitive ambient direction modulo sign. Mark its angle Theta in [0,pi), its shortest length ratio r=lambda_1/R, and the scaled log multiplier T_y=log D/log y, where D is the least positive integer that puts that primitive ambient vector into the lattice.

Then the three marks converge jointly to independent variables:
```
Theta uniform in [0,pi),
Pr(r<=x)=x² for 0<=x<=1,
T distributed as the Dickman variable conditioned on T<=u.
```
For 0<u<=1 the last law is uniform on [0,u]. Thus the power-of-y cost of the ambient multiplier follows a flat conditional law in that range, while the actual short vector has the ordinary planar area law.

## Proof: count directions before discarding them

Let B be any interval of angles and 0<x<=1. Define f_B(z) to be the number of primitive lattice vectors up to sign with angle in B and length at most z, divided by z² (zero when z<1). It is uniformly bounded, and
```
f_B(z) -> (3/pi)|B|/pi
```
by the sector-area count and Möbius inversion, using O(z+1) boundary error for every fixed sector. The exact size-biased multiplier M in the cited cusp law therefore gives, for any interval I with boundary of Dickman mass zero, the exact numerator
```
Pr(Theta in B, lambda_1<=xR, log D/log y in I)
 = (x² R²/N) E[f_B(xR/M) 1_(log M/log y in I)].
```
The event on the left presupposes the short direction, automatically given by the length bound. There is no overcount since R²<N. The size bias is unchanged by the angular restriction because the direction's multiplier has the same law for every primitive ambient direction.

By the Laplace-transform convergence in the crossover theorem, log M/log y tends to T. Away from a shrinking neighborhood of u the f_B factor tends uniformly to its constant below u and vanishes above u. The limiting law has no atom at u, so the expectation tends to (3/pi)(|B|/pi) Pr(T in I, T<=u). Divide by the crossover probability. These rectangles determine the joint law. The planar radial and angle limits use the actual ambient primitive direction; treating the vector as primitive only inside the sampled lattice would erase D.

This is a local geometric distribution for the image lattice, not a result about imposing additional basis congruences.
