# The random reset limit needs a smooth stationary weight, not smooth drivers

The [smooth-density theorem](https://github.com/eliottcassidy2000/math/blob/d3e673778f1084952066cf2ec8b4be0aaf10941b/research/gilbreath_smooth_driver_universality_residual_life.md) gives the fresh uniform-driver limiting clock W up to a mean rescaling. Its driver smoothness hypothesis is unnecessary.

**Theorem.** At each cap C, let the drivers be iid with an arbitrary probability vector p_(C,e), 0≤e≤C, such that
```
        a/(C+1) ≤ p_(C,e) ≤ b/(C+1)
```
for positive constants a,b independent of C. Write μ_C for its mean. With any parity entrance inside the cap whose number of adjacent pairs tends to infinity, the reset time satisfies T_C/(2μ_C) ⇒ W. The vectors need not approach a density, or even have a limiting scaled mean. In particular a fixed alternating bias favoring even drivers over their odd neighbors, while giving both a uniformly positive fraction of the uniform weight, does not change the rescaled law.

## A shift in the hazard can be moved onto the residual-life weight

Use the exact stationary midpoint weights of the smooth-density theorem. In its notation q_x is the driver tail, w_0=q_1 and w_x=q_x+q_(x+1) for x≥1; π_x=w_x/(2μ_C). For x≥1 the identity
```
           w_x−w_(x+1)=p_x+p_(x+1)
```
makes π change by O(C^−2) per lattice step away from zero; at zero there can be an O(C^−1) boundary jump. Also π_x=O(C^−1) uniformly. For any fixed signed integer offset r, extend both probability vectors by zero and change variables:
```
        Σ_x π_x p_(x+r) = Σ_y π_(y−r)p_y
                         = Σ_y π_y p_y + O_r(C^−2).
```
The interior differences are O_r(C^−2). Only O_r(1) y lie within |r| of a boundary; the product of an O(C^−1) difference with p_y=O(C^−1) makes their total negligible at the same order. The unshifted mean is exactly q_1/(2μ_C)=1/(2μ_C)+O(C^−2). Thus no pointwise smoothness of p is needed.

## Fixed and growing widths

At a fixed radius k, for each jump type j there are r_(k,j) relative shifts. Each of their stationary hazards is the one just computed, up to O_k(C^−2). Removing the illegal centers outside [k,C−k] costs O_k(C^−2) by the same bounded-weight argument. The all-grid lower bound gives the same uniform minorization of the lower half as in the smooth theorem, and the all-grid upper bound bounds any one-step shrink probability by O_k(C^−1). In blocks of floor(sqrt C) attempts, geometric mixing and the probability of two virtual hazards give the same uniform first-jump estimate, with rate r_(k,j)/(2μ_C) per attempt. Hence on time scale 2μ_C, each fixed-radius limit has the **uniform** continuous jump rates and entrance-independent future. This uses fresh iid draws; it does not apply to one random driver repeated indefinitely or to arbitrary forcing with the same histogram.

Above radius K the expected time to reach below K is O(C/K) by the source theorem's geometric-band argument using the lower bound on all individual masses. Since μ_C is a fixed positive fraction of C, this is O(1/K) on the rescaled clock. No fold cuts the number of height choices by more than half, so the radius on entry below K is still of order K. Letting K tend to infinity gives the same W as the [uniform scaling limit](https://github.com/eliottcassidy2000/math/commit/3838ea34c8100dce16b55ad9d897e116a48f9ebf).

The proof averages lattice-shifted hazards against the residual-life weights, not against an assumed smooth input density. It is a random-driver benchmark, not a mixing statement about prime differences.
