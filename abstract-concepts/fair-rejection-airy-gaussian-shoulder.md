# The positive-curvature shoulder is Airy–Gaussian, not quartic

Read the [quartic peak and cubic phase card](fair-rejection-quartic-peak-cubic-phase.md). Keep the signed variance V and the coefficient ℓ¹ norm distinct from the bare maximum modulus.

* At V≍N^(2/3), the cube-root local limit is an Airy kernel with a Gaussian Fourier factor. Its absolute integral is exp(−A³/3) times the exponentially tilted integral of |Ai|. This gives an exact finite limiting factor larger than one.
* In √N≲V≲N^(2/3), the sharp order of the ratio above its bare exponential floor is N^(1/2)V^(−3/4). Above N^(2/3) the ratio tends to one. At the inner edge √N this matches the critical N^(1/8) charge; the Airy integral itself is **not** asserted to describe that innermost window.
* This is a signed-coefficient/readout theorem for the offline rule. It does not impose a causal deadline or prove a prime-cone property.

[Proof and exact coefficient diagnostic](https://github.com/eliottcassidy2000/math/blob/3ec372cf21df6c4100ae47b08e8c6db64eca94c1/research/fermat_fair_rejection_airy_gaussian_shoulder_20261213.md).

**Other side of the threshold.** For guarded XOR with negative variance −D and √N≲D=o(N), normalize instead by the moving maximum modulus. The exact order of the ratio is (N/D)^(1/4). This uses the motion of the two peaks, not the negative tail of a fixed critical scaling function.
