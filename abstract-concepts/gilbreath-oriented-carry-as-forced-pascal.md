# Gilbreath's second digit is Pascal addition plus an oriented carry

The parity row is a homogeneous binary Pascal triangle. The next digit is a forced binary Pascal triangle: add one exactly at edges where the neighbors have opposite parity and the smaller height is odd. Taking reflection differences makes the source the XOR of the marks on reflected edges. Each source propagates only along its Pascal-odd cone; cancellations are possible.

**Useful diagnostic.** XOR the recorded reflected carry contributions out of the second-bit boundary and invert Pascal to recover the entrance defect. If the parity row is homogeneous, all later carries vanish. A raw palindrome mod 4 is neither sufficient nor necessary for mod-4 boundary agreement. At the real prime-3 prefix ending at 31 the first source leaves the compulsory 0-versus-2 edge mismatch; the second source cancels its descendants. In the first 10,000 anchored widths the second digit eliminates only that one earlier parity onset. [Proof and examples](https://github.com/eliottcassidy2000/math/blob/b9cbf624a1d5c9ca92b0005edf3eaeeae3418057/research/gilbreath_mod4_oriented_carry_pascal_defect.md).

**Boundary.** This is a genuine subdivision of the parity/height picture, but the carry needs the comparison of the integer heights, not just their residues. It supplies no bound on prime carry density or on Gilbreath's apex.
