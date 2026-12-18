# A binomial drive for Gilbreath’s two boundaries

The [two-boundary observability theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/4711ecc2e86b7aea72175cb79994c236810ce8a4/abstract-concepts/gilbreath-arbitrary-strip-exact-two-boundary-observability.md) uses 2k−2 outputs, but its geometric input rule has cap of bit length quadratic in k. One fixed drive still works for bounded initial heights and arbitrary prescribed input parities with a cap at most (H+1)2^(3k−1)+1, i.e. bit length linear in k. This does not claim the cap or the output count is optimal.

Let k≥2 and every initial height be an integer between 0 and H. Write b_i and e_i for the left and right entries of row i of the initial absolute-difference triangle (i=0,…,k−1), with e_0 known. At time t prepend x_t to the strip, take absolute adjacent differences, and read the last entry. Put M=(H+1)2^(2k−1). Define the drive, indexed by t=1,…,2k−2, by

    X(z)=Σ_(t≥1) x_t z^(t−1)
        = M(1+z)^k/(1−z)+E(z),

where the coefficients of E are zero or one with the prescribed parities (M is even). Inputs are positive and at most M 2^k+1.

## Why the prescribed subtraction signs all hold

In the touched cone, at index j and time j+n consider the signed candidate F_j(z)=Σ_(n≥0) f_(j+n,j)z^n. Outside the cone keep the genuine old difference triangle. With the left-minus-right choice in the cone,

    F_j(z) = X(z)/(1+z)^j − Σ_(i=0)^(j−1) b_i/(1+z)^(j−i).

For j=1 the recurrence is (1+z)F₁=X−b₀; at subsequent j it is (1+z)F_j=F_(j−1)−b_(j−1), since the right parent on first touch is the old b_(j−1). At time t=j+n the baseline coefficient M[z^n](1+z)^(k−j)/(1−z) is at least M. By the binomial coefficient formula for (1+z)^(-j) and the hockey-stick sum, the absolute perturbation from E is at most binom(t,j) and that from the b_i is at most H binom(t,j−1). Their sum is at most (H+1)2^t<M throughout the horizon. Thus every signed candidate is positive. Induction in time now identifies it with the actual absolute-difference update, for all initial states at once.

## Decoding

The first k−1 outputs give the old right edge beyond e_0. Then compute X(z)−(1+z)^k F_k(z) modulo z^(k−1) from the remaining k−1 outputs; the polynomial it represents is Σ_(i=0)^(k−1) b_i(1+z)^i. The shared corner b_(k−1)=e_(k−1) is already known. Subtract its term; what remains has degree at most k−2 in z and determines all remaining b_i. This is integer decoding, regardless of the parity pattern.

An exact replay checked the sign of every touched cell and absence of collisions between distinct boundary records for all 5,456 strips with entries in {0,1,2,3} at widths 2 through 6 under alternating prescribed parities. To reproduce it, build row t by absolute differences of (x_t,old row), assert each touched left parent exceeds its right parent, then group the output words by the initial difference-triangle boundaries.

## Scope and cross-links

- [The independent SAT proof](https://github.com/eliottcassidy2000/math/blob/14e9715b081344342f072af8fe663a4ba11ce1ab/research/gilbreath-last-receipt-full-lift-box-exact-reset-51.md) closes the actual last-receipt reset at 51 appends for that finite marked prime instance. It is distinct from this arbitrary-input probe and neither settles the prime-2 wall.
- [Converse-even Walsh blindness](https://github.com/eliottcassidy2000/math/blob/23bb5c311d22eda6bce5eef00e784ccff7b68f53/05-knowledge/results/regular_triangle_seam_universal_even_walsh_degree12_20261211.md): a whole observer class can be blind to a changed seam. Our drive never distinguishes strips with identical boundary records, by the underlying observability theorem; amplification is not extra state information.
- [Tournament two-arc selectors](https://github.com/eliottcassidy2000/math/blob/85d1d3c9d759dd8044c7e1584ff7252b8d88a094/research/tournament-two-arc-selector-toothpick-contact-code.md): the crossing board determines whether a face is universal. Here the binomial background is a common choice making one decoder work over an entire box and any prescribed parity schedule.
- [The lonely-runner Cantor-set stress test](https://github.com/eliottcassidy2000/math/blob/3c8e0d41009c31b3b7427cee7835debb7d9e30d6/07-reflections/dodge-is-not-patch-the-far-element-equidistributes.md): more size is not automatically global control. The proof here works by imposing all the sign constraints together, via convolution rather than a separate large-input bound at each gate.
