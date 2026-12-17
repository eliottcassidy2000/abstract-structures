# Root zoom of the tilted interior gives a whole Gamma tail process

The [tilted-interior theorem](https://github.com/eliottcassidy2000/math/blob/db681d7e42abe67d814088a2965a6be127b00a96/research/gauss-project03-large-total-spine-two-scales-marked-pd-and-gamma.md) gives a Gamma(2, rate 2π²) limit for ε times the load beyond distance ε. A single Poisson field supplies the joint answer for *all* positive cutoffs. Write λ=π². In the tilted interior take s=r/ε, z=εy, and let ε tend to zero at fixed positive mark depth. On s>0,z>0 the limiting Poisson intensity on compact interior sets is
```
4λ exp(−2λ s z) ds dz.
```
The integrated load beyond s=a, denoted L_a, thus has Gamma(2, rate 2λa) distribution. The loads acquired in disjoint spatial bands are independent. In particular for 0<a<b,
```
E exp(−u(L_a−L_b)) = [(1+u/(2λb))/(1+u/(2λa))]^2.
```
This is a coupled family of Gamma tails, not independent Gamma draws at different cutoffs.

Under the tilt, the original density is 4(1−r)^(-3)Σ_h λ_h exp(−[λ_h/(1−r)²−λ]y). The zoom has Jacobian one. For the first mode on fixed compact sets the exponent tends to −2λsz and the prefactor tends to 4λ. The other modes vanish exponentially in 1/ε there. To justify integrating the rescaled load outside a compact box, first restrict r≤1/2. The first mode is bounded by 32λ exp(−2λsz), whose z-weighted integral over s≥a is finite. Thus the portions at s very large, z very large, or z very small have negligible expected load uniformly in ε. On r≥1/2 the first-mode unscaled expected tilted load is finite, so multiplying by ε disposes of it. The same holds over the entire spine for the higher modes: their expected tilted loads are bounded by a constant times Σ_(h≥1)1/λ_h, since λ_h≥9λ. In particular the higher modes contribute zero to the scaled loads even though they still exist before zooming. Convergence of the finite-dimensional Laplace transforms follows.

Integrating the field over s≥a gives Lévy density 2exp(−2λaz)/z in size. Its integral against 1−exp(−uz) is 2log(1+u/(2λa)), by integrating exponentials, which proves the Gamma law and the band formula. The further change of coordinates (z,w)=(z,sz) makes the intensity 4λ exp(−2λw) dz dw/z. This separates a scale-invariant size register from an independent exponential location mark before imposing the physical cutoff sz/z=s≥a.

These statements take the large-total conditional limit first, then zoom the tilted interior. They concern the random optimal read-bank model, not an arithmetic rotation.
