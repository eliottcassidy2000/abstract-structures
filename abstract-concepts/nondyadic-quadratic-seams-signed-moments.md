# Quadratic Pascal seams need signed joint phases

The [full-block rank bound](pascal-quadratic-pulse-rank.md) gives each Walsh magnitude separately. For two prefix blocks U and v+H, the sharp magnitudes add exactly when the translation v pairs trivially with the shared radical Rad(U)∩H; otherwise the longer block alone gives the best bias. At seven times, the q=x₁x₂ example has attainable magnitudes 4,2,1, yet the last two signs necessarily oppose each other at that joint optimum. Knowing the magnitudes is not enough.

For more blocks use joint moments of the normalized phases {-1,0,1}. Orthogonality turns each moment into a constrained quadratic Gauss sum. The independent three-entry inverse transform on each axis then recovers the actual joint phase counts, including the sign obstruction. Costs scale as 3^k times polynomial-sized matrix work for k dyadic pieces rather than enumeration over all m-bit linear corrections. This carries affine bank constraints exactly, but presupposes a certified binary strip.

[Proof, shared-radical criterion, and 2,826 direct checks](https://github.com/eliottcassidy2000/math/blob/f9d94af4ba33fb201196dede7767ea74aeb51649/research/pascal_quadratic_arbitrary_prefix_signed_moments_20261213.md).
