# Two far-edge rectangles in one pool remove the logarithmic conditioning loss

A [single locked far-edge rectangle](https://github.com/eliottcassidy2000/math/blob/94af09e21c4943f0441854bf21603db6a5193cec/research/hardy-littlewood-far-edge-locked-rectangle-sharp-conditioning.md) has optimal first-order amplification of order log²(1/η) when all separations must exceed (1−η)X. A single **positive weighted aggregate of two rectangles** has amplification bounded by an absolute constant, for arbitrarily small η. This does not bound the nonlinear transient uniformly as η tends to zero.

Let β∈[1/2,1), a=1−β and α=β^k with integer k≥2. Use the late interval (βX,X] for both rectangles, and the early intervals (0,αX] and (0,α²X]. Weight the two counts by the inverses of their respective predicted main terms, and average. Both rectangles use only separations above (β−α)X. Given η, choose a≤η/2 and then k so that α≤η/2. Let r denote this averaged relative error. With x the normalized cumulative twin count, U the log shift by −log(1/β), and V=U^k, the asymptotic normalized observation is
```
1+r = [(Vx+V²x)/2] · (x−βUx)/a.
```
Fixed log-ratio effects vanish at infinity. The positive upper-sieve bound and a sufficiently small limsup |r| ensure x is bounded away from zero, since the early factor is bounded above and the late difference is at most x/a.

## The pool is still equivalent to the first moment

Write u=log x. Rearranging the observation expresses u as a weighted sum of u at delays 1,k,2k, with signs +,−,−, up to O(|r|)+o(1). Indeed take logarithms of the two positive weighted sums, and write each logarithm of an exponential average as a weighted average of its inputs by integrating its gradient along the line from zero to those inputs. For each fixed design all three weights are positive and bounded away from zero on the compact range; their sum is one. Expand this signed recurrence until a branch reaches or passes delay 2k. A single negative step of size 2k and two negative steps of size k have opposite signs and meet exactly. Thus the signed leaf mass contracts by a fixed amount. As in the [commensurable rectangle proof](https://github.com/eliottcassidy2000/abstract-structures/blob/24e324d8cc4cecac964874a33bf33d91236b4beb/abstract-concepts/hardy-littlewood-commensurable-rectangle-delay-parity.md), this proves the equivalence and a design-dependent preliminary linear stability bound. The true linearized coefficient then follows by absorbing the quadratic error at sufficiently small relative error for that design.

## A common renewal event gives a uniform inverse

For the discrepancy x−1 the linearized polynomial is
```
L(z)=1−βz+a(z^k+z^(2k))/2.
```
Factor it as (1−βz)(1+Q(z)), with Q(z)=G(z)(z^k+z^(2k))/2 and G(z)=a/(1−βz) the geometric probability series. Q and Q² have common mass bounded away from zero uniformly: the event of taking one jump of size 2k in Q has weight 1/2, and taking two jumps of size k in Q² has weight 1/4. Their remaining waits have laws G and G². At index j the mass ratio G²_j/G_j is a(j+1), so on j≥ceil(1/a) the lower of the two contributions is at least G_j/4. The geometric tail β^ceil(1/a) is at least 1/8 for β≥1/2: β^(1/a)≥1/4 by monotonicity (or the expansion of log(1−a)/a), and one additional power costs at most a factor two. Thus Q and Q² overlap by at least 1/32.

Put R=(Q²−Q)/2. Its Wiener norm, the sum of absolute series coefficients, is at most 1−1/32. Since 1−R=(1+Q)(1−Q/2), the Neumann series gives
```
a ||1/L||₁ = ||G(1−Q/2)/(1−R)||₁ ≤ 48.
```
This is an absolute first-order amplification bound for the relative error of the pooled observation. A constant normalized count perturbation already costs 1/2, so the optimal order in this two-rectangle class is Θ(1), versus Θ(log²(1/η)) in the single locked class. Contrast the geometric-pool optimization, where multiple compatible lags also improve an inverse constant. No four-prime aggregate asymptotic is proved here.
