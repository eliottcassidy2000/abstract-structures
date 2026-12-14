# The boundary needs a single nearby strip, not a global tiling

The [prime-packet rigidity test](https://github.com/eliottcassidy2000/abstract-structures/commit/ccfebd8c327e067200a600488822f71593159c17) controls local maximum cones. The following exact reduction identifies one place to spend such control and distinguishes it from pushing a bound across the whole infinite array.

Index the primes p_0=2,p_1=3,… and write a_i=(p_(i+2)−p_(i+1))/2 for i≥0. Let D(a)_i=|a_(i+1)−a_i|. The unscaled boundary entry b_t in the original difference table satisfies b_1=1 and
```
b_(t+1) = |b_t−2(D^(t−1)a)_0|   (t≥1).
```
This follows by separating the leading odd term from the even differences among all odd primes. Thus the first failure is exactly the first t with (D^(t−1)a)_0≥2, at which the next boundary becomes 2(D^(t−1)a)_0−1. Equivalently the whole conjecture is exactly that the first element of every row of D^j a is binary. The auxiliary cap-two fixed-wall models do not assume or prove this binary-entry condition.

There is a one-sided localized certificate: for any t and width n≥t+1, if at any time j≤t the first n−j entries of D^j a are all binary, all further entries in their forward triangle are binary and the first boundary is safe through time n+1 (provided it was safe through that entrance time). In particular different scales may use different entrance depths or widths; global binary saturation is unnecessary. At a first failure no predecessor subtriangle that covers its apex may have an entirely binary top row. This is the structural reason a zero-only or orange-only cover cannot certify it without also checking the finite interfaces.

As a simple rigidity gain on the actual nonnegative input, for every t≥1 no entry of D^t a equals the maximum of its initial predecessor cone: all a_i are positive, so the maximum guard would force a constant input cone and hence output zero. This drops the cone bound by at least one absolutely, but iterating this step requires tracking newly created zeros and comparing overlaps. No global bound or Gilbreath proof is asserted.
