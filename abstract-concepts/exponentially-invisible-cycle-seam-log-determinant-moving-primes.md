# Exponentially invisible cycle seam

[Proof and 4,500 exact determinant comparisons](https://github.com/eliottcassidy2000/math/blob/26de33554dd6091503bfaf153d7a3d9adc4696b8/research/gauss-cycle-seam-invisible-dpp-determinant-moving-prime-weight.md), 2026-12-22.

One marked cyclic shift S_n(t) has S_n(t)^n=tI. For P=a0 prod(1-z/r), the determinant is exactly a0^n prod(1-t/r^n). Gram-normalized kernels have common tight finite-range local law even if the seam is exponentially weak; positive seam exponents yield exponentially close *whole* DPP laws via trace-norm transport, while their normalized log full-occupancy probabilities differ. The piecewise linear response to seam attenuation has breakpoints -log|r| of roots inside the unit disk. This is a precise local-to-global sidecar, not a global shtuka.

For rational t=b^-n, P=prod(1-a_i z), a_i,b distinct positive integers, every fixed finite set of places leaves moving prime log weight n sum log(max(a_i,b)/gcd(a_i,b))+O(log n), because each fixed prime of the coprime difference contributes only O(log n). The full-height claim requires a singular logarithmic tail estimate rather than another bounded moment.

Historical routes:
- [March Cayley monad](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c): hidden roots of transfer.
- [September three-row Collatz reverse tree](https://github.com/eliottcassidy2000/math/commit/7e80c1b44dffe7e0264071739f5af6985a52e1ae): physical growth and valuation coordinates.
- [November cyclic two-port tournament norm](https://github.com/eliottcassidy2000/math/commit/f846ff7f808672fc01542e4dfdc82a4f86ebdbfe): keep named gluing data.
- [Hadamard/Littlewood trace transport](https://github.com/eliottcassidy2000/math/blob/ce6e685e17e3429a5c6a475c41c8bb68f9b27f35/research/hadamard-lyons-thom-noncommuting-dbar-invariant-trace-bound.md).
