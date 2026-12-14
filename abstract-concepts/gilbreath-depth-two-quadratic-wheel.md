# Gilbreath depth two: a quadratic wheel instead of an affine wheel

ID: `gilbreath.quadratic-wheel-depth-two`. **Proved and scoped.**

**Carrier.** Strictly increasing odd sources; increasing half-gaps; an absolute second-difference strip in {0,d}. Retain the odd primes p dividing d and at least p source positions per factor. Compare the [first-row screen and five-tiling dictionary](gilbreath-five-tilings-and-prime-first-row-screen.md).

**Marked read.** At each p, initial source, half-gap and half-gap increment give the exact coefficients of the source phase polynomial q(j)=x_0+2g_0 j+Hj(j−1). The inverse is exact with the start marked. The odd multiplication-table diagonal tests whether the discriminant is a square. The admissible colors are nonzero constants and nonsquare-discriminant quadratics. Contrast the affine first-row screen: its only rootless states are constants.

**Information loss and obstruction.** For squarefree odd d, take any joint admissible palette by CRT. Integrate any binary strip amplified by d three times to obtain odd sources with positive increasing half-gaps and no divisibility by the wheel primes. The palette is therefore compatible with every strip, with no claim of an integer cap, primes, or mixed first-row signs. This also separates branch geometry from amplitude in the [two-deck Ferrers coordinates](gilbreath-endpoint-mask-integral-cones.md).

**Next test.** Impose a half-gap cap in addition to positivity. In the strictly increasing chamber each nonzero strip bit increases the slope by d and adds a weighted amount to the last gap. Mixed signs may remove that monotone cost, so they need a different argument.

[Proof and replay](https://github.com/eliottcassidy2000/math/commit/1e1396370d14c05afb946fc87920e2fd4281f4a5)
