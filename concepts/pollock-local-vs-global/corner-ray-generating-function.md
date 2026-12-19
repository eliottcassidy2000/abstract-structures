# Pollock corner rays: an exact quotient enumerator

This dictionary entry combines [the prime-7 reflection](https://github.com/eliottcassidy2000/math/blob/8623528da86e177ef0ee7c4193bc722cc4e69932/research/riemann-pollock-corner-ray-collisions-prime-seven.md) with [Gauss's first-order label count](https://github.com/eliottcassidy2000/math/blob/9bf5c99566e4b0b8004baa8b9bcdc9600da62e94/research/gauss-pollock-corner-first-height-alias.md#how-many-labels-does-the-reflection-identify).

Let A(B) count *distinct affine norm rays* with slope in the ceiling deficit at most 4B, taking the center sufficiently large for the slope bank in question. Then the exact generating function is
```
sum_{B>=0} A(B) z^B =
1/(1-z) * [
 (z^10+z^15)/((1-z)(1-z^9))
 - z^10/(1-z^5)
 - z^91/((1-z^14)(1-z^63))
].
```

Indeed same-parity wall distances d,e≥2 give half-slope label B=(d+9e)/2: positive even-even yields the first numerator z^10, positive odd-odd yields z^15, and the excluded diagonal d=e≥2 contributes z^10/(1−z^5). A double ray appears exactly once as a twin indexed by h≥2, j≥1, with B=14h+63j. This is the last term; its first hit is B=91. The prefactor makes all counts cumulative.

The cumulative sequence has minimal quasiperiod **630**, in the eventual sense. The denominators divide powers of 1−z^630, so 630 works. Primitive 5th, 14th and 63rd roots each give an uncanceled pole (only one of the three summands has a pole at each); hence every quasiperiod is a multiple of their least common multiple. Primitive 7th roots give a double pole from the two twin strides, accounting for a periodic linear term, not just bounded rounding noise.

The leading coefficient is 1/36−1/7056, recovering the deleted fraction 1/196. This is an exact quotient-counting example: raw labels, fixed points/forbidden labels, and two-element fibers have different enumerators. No assumption is made that finite-center accidental intersections are governed by the same period.
