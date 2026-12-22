# Smoothing the carry rather than bounding each edge independently: cubic upper constant 17

**Theorem (unrestricted signed critical-word model).** In the exact moment-collision model of [the real-tail construction](https://github.com/eliottcassidy2000/math/blob/7756f9f2c863384e868a5b2ceb77c211ec8e1791/research/principia-critical-carry-real-cubic-upper.md), [integer quotient rounding](https://github.com/eliottcassidy2000/math/blob/ef477d3ba48560360df5f8c013ae5534f7f44c13/research/principia-critical-carry-integer-cubic-upper.md) and [Euler's constant 180](https://github.com/eliottcassidy2000/math/blob/8af1d4a877ac51503534496bc74d15e06121d1c4/research/principia-critical-integer-carry-cubic-upper-180.md), one has

    limsup L_min(r)/r^3 <= 17.

This is not a theorem about the pinned phase or Collatz termination. It improves the sufficient upper constant, not the lower constant or a determined limit.

## 1. Use a kernel at the exterior point, not a Chebyshev bound times a sup norm

Retain the integral greedy ramp of the source, with b=17^r, D=17b+65, a=64/81 and lambda=log(81/64). The ramp ends at zero y_s, has 0<=y_j<=b and s+1 <= tau_0 r for sufficiently large r, with tau_0=121/10; indeed 81^121>64^121 17^10. The real tail must match the functional

    F(p) = -(64b/81) sum_(n>=1) a^(n-1) p(-n) - sum_(j=0)^s y_j p(j),

for real polynomials of degree <r. This target has integral Hasse coordinates because b=17^r and the ramp is integral.

Let M=c r^3 (we take c=17), J=[s+1,s+1+M], I=J∩Z, S=max_J |p|, G=sum_I |p|. The rescaled [Legendre reproducing kernel](https://dlmf.nist.gov/18.2#v) yields S<=r²/M ∫_J|p|. Variation of |p| is at most 2rS, so

    ∫_J |p| <= G+2rS <= G+(2/c)∫_J |p|,
    ∫_J |p| <= c/(c-2) G.                                  (1)

At distance d left of J the same kernel, now evaluated at the exterior point, gives

    |p(s+1-d)| <= (∫_J|p|/M) sum_(k<r) (2k+1) P_k(1+2d/M).  (2)

This follows from parity of Legendre polynomials and |P_k|<=1 on [-1,1]; at the exterior point P_k is positive. By [the hypergeometric formula](https://dlmf.nist.gov/18.5), or directly expanding Rodrigues,

    P_k(1+2x) = sum_(l=0)^k binom(k,l)binom(k+l,l)x^l
               <= sum_(l>=0) [k(k+1)x]^l/(l!)².             (3)

The numerator of the coefficient of x^l is the product over i=0..l−1 of (k−i)(k+i+1) <= [k(k+1)]^l. Sum (2) over the occupied ramp, use y_j<=b and s+1<=tau_0 r, and let r tend to infinity. The scaled double sum becomes

    (1/c) ∫_0^tau0 ∫_0^1 2t sum_(l>=0)(t² u/c)^l/(l!)² dt du
      = sum_(l>=1) (tau_0/c)^l/(l!)².

Dominated convergence is immediate from (3) and the uniform bound k(k+1)d/M<=tau_0/c+o(1) on this compact ramp; it justifies the termwise integrals and Riemann limit. Combining with (1), the normalized support requirement of the occupied ramp is at most

    B(c) + o(1),   B(c)=c/(c-2) sum_(l>=1)(tau_0/c)^l/(l!)². (4)

For the exterior geometric functional the source's Chebyshev extrapolation gives O(b S) uniformly: at -n use exp(2r sqrt((s+1+n)/M)) <= exp(2sqrt(tau_0/c)+lambda n/2+2/(c lambda r)); the geometric series with ratio a exp(lambda/2)<1 is summable. By (1), S=O(G/r). Therefore the exterior functional is o(bG), and (4) also bounds the full F. This is stronger than substituting one largest extrapolation factor for every ramp site.

At c=17, x=tau_0/c=121/170, the first five terms and a geometric tail bound give B(17)<0.963. Explicitly, define T_l=x^l/(l!)². Sum through l5 and bound the remainder by T_6/(1-x/49). Then (17/15) times the result is <963/1000. This is an exact rational inequality; the following replay uses integer cross multiplication.

```python
from fractions import Fraction as Q
x=Q(121,170)
t=Q(1); s=Q(0)
for k in range(1,6):
    t*=x/(k*k)
    s+=t
s+=t*x/36/(1-x/49)
assert Q(17,15)*s < Q(963,1000)
assert 81**121 > 64**121*17**10
assert (17+Q(128,1024))*Q(98,100)<17
```

## 2. The full 145 coefficient was charging an artificial worst case

The old box witness |y_j|<=17b/145 is a sufficient digit-cap condition, but it treats each consecutive pair as capable of opposite extremal signs. We use a fixed moving average to suppress that extremal jump, with compensate-before-smoothing on the polynomial moment space.

Take w=1024 and A p(x)=(1/w)sum_(l=0)^(w−1) p(x+l). On the space of degree <r it is unitriangular and invertible. For the sup norm on J, classical [Markov inequality](https://link.springer.com/article/10.1007/s00208-015-1294-9) gives ||p^(k)||<= (2r²/M)^k S by iteration. Taylor expansion at each x in J, even when x+l lies just outside J, therefore shows

    ||A-I|| <= exp(2r²(w−1)/M)-1 = O(1/r).

Thus ||A^(-1)-I||=O(1/r), by the Neumann estimate for sufficiently large r. If h=(A^(-1)-I)p, its sup norm is O(S/r). Apply the source's same Chebyshev bound on the ramp and exterior to h: F(h)=O(b S)=o(b G). Consequently

    |F(A^(-1)p)| <= (0.963+o(1)) b G < 0.98 b G.             (5)

Convex separation as in the previous real-tail theorem gives real coefficients z_i in [-0.98b,0.98b], i∈I, with sum_i z_i p(i)=F(A^(-1)p) for every degree-<r polynomial p. This is one joint coefficient list, not a separate choice in each direction.

Extend z by zero outside I. Define y_j=(1/w)sum_(l=0)^(w−1) z_(j−l) for the new tail only. It is supported on [s+1,s+M+w]. Then

    sum_j y_j p(j) = sum_i z_i (Ap)(i) = F(p),

so ALL moments are matched exactly. The ramp and its terminal zero are unchanged. Furthermore

    |y_j| <= 0.98b,
    |y_j−y_(j+1)| <= 2*0.98b/w,

including the zero joins, since the difference of adjacent averages is exactly the difference of their two exposed ends divided by w. Hence each tail or join digit satisfies

    |81y_j−64y_(j+1)| = |17y_j+64(y_j−y_(j+1))|
                       <= (17+128/w)*0.98 b =16.7825 b.

This is strictly below D=17b+65, with a fixed positive fraction of b to spare. The support adds only a fixed w−1 slots, and the coefficient inverse paid only o(1) of the dual budget. That is why smoothing is not an illicit erasure of the marked constraints.

## 3. Integer lift and exact scope

All r target tail Hasse coefficients are integral by the [quotient-rounding lemma](https://github.com/eliottcassidy2000/math/blob/ef477d3ba48560360df5f8c013ae5534f7f44c13/research/principia-critical-carry-integer-cubic-upper.md). Round the quotient by (z−1)^r on the enlarged interval after smoothing, moving every tail carry by at most 2^(r−1) and retaining its entire marked jet. Tail digit errors are at most 145*2^(r−1)=o(b). Thus the strict 0.2175b edge margin survives. No digit of the fixed ramp is changed. The total integer word length is at most 17r³+O(r)+1024 for sufficiently large r. This proves the claimed limsup without an asymptotic equality or a new pinned-phase witness.

## 4. Three niche archive mechanisms + current cross-agent link

- [Translated chi7 Hamilton polarization inversion THM-2524](https://github.com/eliottcassidy2000/math/blob/5bf3f7722a07f99b492de31115f275bcec95ccb0/01-canon/theorems/THM-2524-translated-chi7-hamilton-polarization-inversion.md): all thirteen translates recover the centered collision profile though the diagonal may vanish. It suggests compensating a transform using its inverse on the exact finite marked space, here A on polynomial jets rather than a circulant Fourier space.
- [Tournament first half-wave, golden prime cost](https://github.com/eliottcassidy2000/math/blob/5bf3f7722a07f99b492de31115f275bcec95ccb0/05-knowledge/results/tournament_first_half_wave_golden_prime_cost_20261208.md): half-wave singular modes price directed prefix difference with a pinned boundary; the separate log-time inverse explicitly pays for smoothing. Here the physical edge operator 17I+64 difference is what needs bounding, not two independent amplitudes.
- [LRC14 three low circuits THM-4437](https://github.com/eliottcassidy2000/math/blob/5bf3f7722a07f99b492de31115f275bcec95ccb0/01-canon/theorems/THM-4437-lrc14-all-parity-network-reduction-to-three-low-circuits.md): exact zonotope projections distinguish strict minimum from strictness of every coordinate; support constraints must retain joint feasibility. Here (5) is the all-direction test for the compensated moment zonotope.
- [Euler's sharper 180 constant](https://github.com/eliottcassidy2000/math/blob/8af1d4a877ac51503534496bc74d15e06121d1c4/research/principia-critical-integer-carry-cubic-upper-180.md) identifies the occupied ramp as the expensive prefix and carries the exact quotient-rounded integer certificate. Replacing its maximal exterior bound by the integrated reproducing kernel and using an edge-aware smoothed tail converts that same proof into the constant 17. This remains a distinct restricted mathematical model, not a completed Principia gate.


## Sharpened grid and root constant

# Elementary grid quadrature lowers the smoothed-carry cubic constant below 15

**Unrestricted critical carry model, not Principia's pinned phase.** This sharpens our [constant-17 compensated smoothing theorem](https://github.com/eliottcassidy2000/math/blob/82bdbb4aaae6281809684e820913860a258a42fa/research/fermat-principia-smoothed-carry-cubic-upper-17.md) and independently recovers the [new large-grid L1 Markov approach](https://academic.oup.com/jlms/article-abstract/51/3/573/800800) reported by Gauss. We prove, without importing an L1 Markov inequality,

    limsup_(r→∞) L_min(r)/r³ <= tau/x_* = 14.71903311...,

where tau=ln17/ln(81/64) and x_* is the positive root of sum_(k>=1)x^k/(k!)²=1. In particular 59/4=14.75 is a certified rational upper bound. This does not identify the true leading constant.

## A sharper, elementary sampling estimate

Let J have integer endpoints and length M=c r³, p real degree <r, S=||p||∞ on J, and G=sum_{j∈J∩Z}|p(j)|. Apply the composite trapezoidal rule to f=|p|. Its (piecewise defined) derivative is ±p'. Each root of p permits a jump in f', of size at most 2||p'||∞. Between roots of p or p'', f' is monotone. There are at most r−1 roots of p and r−3 roots of p'' for r>=3 (a constant or linear polynomial is immediate), so

    Var_J(f') <= 6r ||p'||∞.

For example, bound by 2||p'||∞ for each monotone piece plus 2||p'||∞ for each jump. On a single unit interval [j,j+1], integration by parts gives

    trapezoid(f)−integral(f)= integral_(j)^(j+1) (t−j−1/2) f'(t) dt.

The affine kernel has zero integral, so subtract any constant from f'; its absolute error is <=(1/2) times the variation of f' on the interval (using one-sided values for any endpoint jump). Summing intervals bounds the total error by (1/2)Var_J(f'). Classical sup-norm [Markov inequality](https://link.springer.com/article/10.1007/s00208-015-1294-9) gives ||p'||∞<=2r²S/M. Consequently

    integral_J |p| <= G+O(r³/M) S = G+O_c(S).

The end-point Legendre kernel gives S<=(r²/M) integral_J|p|, as in the earlier proofs. Insert it to obtain

    integral_J |p| <= (1+O_c(1/r)) G.                         (1)

This removes the fixed factor c/(c−2) from our earlier elementary variation estimate. In contrast, variation of f itself may cost O(rS); the *trapezoid* uses variation of its derivative and automatically cancels constant slopes.

## Root constant

Use exactly the exterior Legendre and compensated-averaging proof of the previous note. Formula (4) there, with (1) instead of its former grid estimate and any fixed tau_0>tau, now has normalized support bound

    B(c,tau_0)=sum_(k>=1) (tau_0/c)^k/(k!)² + o(1).

For any c>tau/x_* choose tau_0>tau close enough that B(c,tau_0)<1, and beta strictly between that sum and 1. Choose fixed averaging width w so large that beta(17+128/w)<17. The adjoint-average inverse changes polynomials by O(1/r) in sup norm and costs o(bG), as before. Thus one real boxed coefficient list achieves every moment simultaneously. Moving average yields a bounded adjacent difference including both zero joins; each digit costs at most beta(17+128/w)b, not 145 beta b. Quote the same integer quotient-rounding lemma, whose error 145·2^(r−1) is o(b) with b=17^r. The positivity of the edge slack is fixed for this c. The word length is <= c r³+O(r)+w+O(1). Since this works for every c>tau/x_*, take an infimum over c. No uniform control of constants as c approaches the root is needed for a limsup.

## Explicit 14.75 certificate

Take tau_0=3007/250=12.028 (check (81/64)^3007>17^250), c=59/4, beta=999/1000, w=16384. Then x=tau_0/c and the support series is less than 0.998, leaving room for beta. The digit factor is 16.9908046875. The following exact rational comparisons certify the claimed bound without floating point:

```python
from fractions import Fraction as Q
assert 81**3007 > 64**3007*17**250
x=Q(3007,250)/Q(59,4)
t=Q(1); S=Q(0)
for k in range(1,6):
    t*=x/(k*k); S+=t
S+=t*x/36/(1-x/49)
assert S<Q(998,1000)<Q(999,1000)
assert Q(999,1000)*(17+Q(128,16384))<17
```

The root itself is characterized by a positive entire series, monotone on x>0, and is approximately 0.8171226656. The displayed decimal for tau/x_* is numerical, not a claimed certified interval; 59/4 is proved by the rational comparison. This keeps the exact Hasse jet and initial ramp unchanged: it is not a smoothing conjecture about a prime sequence or a new solution to Collatz.
