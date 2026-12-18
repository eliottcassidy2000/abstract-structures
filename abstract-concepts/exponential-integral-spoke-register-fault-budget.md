# Exponential-integral spokes: cyclotomic observability and a physical fault budget

Source: Long–Le Blanc, [A Short Proof of the Exponential Integral Theorem, Hexagon 2612.03322v1](https://hexagonmath.org/abs/2612.03322v1), [seminar attachment](https://app.slack.com/archives/C0CR5PHT4LR/p1797624074596899). The following is a consequence of its linear transfer theorem, not a claim about the independence of arbitrary periods. It gives an analytic counterpart to the archive's [independent tournament digit frames at 25](https://github.com/eliottcassidy2000/math/blob/f61b6bcd27b96bc67e5115f5ca53758d4af38973/research/first-25-tournament-frames-collapse-by-digit-wise-relabeling.md) and [single-touch cycle observation](https://github.com/eliottcassidy2000/math/blob/0d99ec03d7317d16c84693f2c3c97eaf5f09a92e/research/first-25-square-sum-cycle-single-lie-physical-read-frontier.md).

## Same exponential slope, distinct sheets

Take q=x^m, m≥2, a positive algebraic radius L, ζ a primitive mth root of unity, and a fixed nonzero algebraic ξ. Let w_j be rational weights on oriented spokes from 0 to Lζ^j. Coefficients can be interpreted as chain differences; integral weights already give the sharp obstructions. Write W(t)=Σw_j t^j. In read r, for 1≤r<m, use the monomial x^(r−1):
```
F_r(z) = Σ_j w_j ∫_[0,Lζ^j] x^(r−1) exp(z x^m) dx
       = W(ζ^r) J_r(z),
J_r(z) = ∫_[0,L] x^(r−1) exp(z x^m) dx .
```
The linear transfer theorem says equality at ξ, even with unknown differences that are algebraic linear combinations of exponentials at algebraic slopes, forces F_r≡0 and all nuisance coefficients zero. Since J_r(0)=L^r/r, the analytic response therefore distinguishes exactly W(ζ^r). Thus the common exponential slope L^m at all endpoints does not collapse their angular phase.

The monomial x^(m−1), in contrast, returns W(1)(exp(ξ L^m)−1)/(mξ), which can be absorbed entirely by unknown endpoint exponentials. Uniform increments of all weights are invisible in the admitted rows. If the total weight is known or fixed, this is no ambiguity.

## Sharp number of named monomials with faults

For rational W, a row of order d=m/gcd(m,r)>1 vanishes iff Φ_d divides W. Rows of the same order simultaneously distinguish or fail to distinguish two weight vectors. Chinese remaindering modulo t^m−1 shows that a rational difference can be supported in one arbitrary cyclotomic component. Clearing denominators gives an integer difference, even of two nonnegative integer vectors of the same total. Consequently a bank's minimum Hamming distance modulo uniform weights equals the least number of rows taken at any order d|m, d>1.

So with t wrong responses and e flagged erasures, a fixed bank of distinct monomials exists iff φ(d)≥2t+e+1 for every uncalibrated order. Its sharp size is (2t+e+1) times the number of such orders. The same necessity applies under adaptive reading when an entire order has too few available rows: pick alternatives differing only there and allocate the faults to split their answers. No adaptivity claim is needed for the fixed sufficiency and optimum.

- At m=25 there are two orders, 5 and 25. Two clean rows suffice (r=1,5). Six rows correct one wrong response, and eight correct one wrong response and one erasure.
- At m=24, 144 and 1,440 the clean budgets are 7, 14 and 35. The order-two character has only one row, so even one erasure cannot always be repaired by distinct monomials. For one wrong response, calibrate the four low-multiplicity orders 2,3,4,6 first. The remaining sharp fixed budgets are 9, 30 and 93.
- The crucial discrete input is rational weights. Arbitrary algebraic weights do not force conjugate Fourier characters to move together.

## Pooled analog read is not a bounded-bit shortcut

If arbitrary polynomial readouts are allowed instead of monomial ones, one exact noiseless pooled response with nonzero coefficients at every admitted r distinguishes all nonuniform directions. Apply the linear transfer theorem and then the Taylor expansion
`J_r(z) = L^r Σ_k (L^m z)^k/(k!(mk+r))`.
A linear relation among these J_r would give a rational function Σ_r c_r L^r/(mk+r) vanishing at every nonnegative integer k. Its distinct poles force all c_r=0. The pooling claim assumes access to one exact complex value. It does not buy bounded-bit decoding, finite numerical stability, or an arithmetic comparison between different primes.
