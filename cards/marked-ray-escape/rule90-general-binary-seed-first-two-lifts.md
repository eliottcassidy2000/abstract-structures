# The first binary clock lift is a named pair-convolution test

Generalize the [nearest-neighbor clock obstruction](https://github.com/eliottcassidy2000/math/blob/b002adfedd8308fb5e049f327569bc62535f71c6/research/selfridge_fermat_pascal_named_holes_and_rule90_clock_lift_20261214.md). Let A be any binary seed in Z_2[T]/(T^n−1), sigma(T)=T², and define
`J=Σ_(i<j, A_i=A_j=1) T^(i+j)`
with circular exponents. The exact identity A²=sigma(A)+2J holds with integer coefficients. A lift U=A+2V modulo 4 exists **iff** J mod 2 is in the image of sigma on the binary clock. If it exists the possible V form the affine fiber sigma(V)=J. For odd n this is unique; for even n it says exactly that all odd-index coefficients of J vanish modulo 2, and then there are 2^(n/2) finite lifts. This is a literal pair read: not all binary clock patterns have a nearest-neighbor-like mod-4 lift.

At the next level, for each allowed binary V form the integer quotient
`K=(J +2 A V+2 V²−sigma(V))/2`.
The numerator is coefficientwise even by the prior condition. Writing U=A+2V+4W, the equation mod 8 is exactly sigma(W)=K mod 2. This follows by expanding the square, where the terms containing 4W are all multiples of 8. Thus a *situated* residue V must be retained until it is tested, not just the count of V lifts. A different integer representative of V changes K by an element of im sigma modulo 2 (up to sign) and leaves the obstruction unchanged.

There is a nontrivial sufficient family even on widths divisible by four. If the binary seed lies in the odd-order subgroup of the cyclic group (addresses divisible by the full 2-part of n), do the whole lift in that odd clock. Each step lifts uniquely inside this subring because sigma is bijective modulo 2 there: an arbitrary provisional lift's residual determines its next bit. This yields an exact solution in the original clock without making sigma invertible on all its positions. For example width 36 permits seeds supported on multiples of four, using the nine-clock, although the nearest-neighbor seed fails mod 8. Extra finite lifts in the ambient ring are not claimed to be unique or compatible over precisions.

In the marked K4 view, the first hidden digit is the parity of *pairs* of occupied sites that sum to each address. Erasing the addresses before reading the pair count cannot solve the lift. This is a cyclic integral ring calculation, not an absolute shtuka construction or a statement about consecutive-prime cooling.
