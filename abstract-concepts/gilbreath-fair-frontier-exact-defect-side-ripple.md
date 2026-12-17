# The fair parity frontier on the defect-budget side

The [all-order price cells](https://github.com/eliottcassidy2000/math/blob/65bb77a6748ff4ce003e1265b42cf863d8d4d03f/research/gilbreath-fair-matcher-all-order-half-integer-price-cells.md) imply an explicit polygon on the defect-budget side. At mismatch budget 1/2−ε, write η for the smallest omitted fraction in the closed fair frontier (equivalently in the limiting wheel tradeoff). Define Q_k=(6k+1)(6k+7). The exact vertices near ε=0 are
```
ε_k = (18k+6)/Q_k,    η_k = 9/Q_k       (k≥4).
```
Between adjacent vertices the boundary is the straight chord. With s=(ε−ε_(k+1))/(ε_k−ε_(k+1)) for ε between those two vertices, this gives the uniform expansion
```
η = ε² + (4/3) ε³ + [11/9 + 4s(1−s)] ε⁴ + O(ε⁵).
```
The quartic ripple thus runs between 11/9 at vertex budgets and 20/9 at the midpoint budgets. The error is uniform even when the budget drifts between the cells.

## Recover the polygon rather than just its leading envelope

For inverse price x, the support score is F(x)=max(x·retention−mismatch), with x>0. On the open cell centered at k its slope is 1−9/Q_k and its intercept is −1/2+(18k+6)/Q_k. These recover the stated vertex by the definition of the support line. At a junction x=k+1/2 the two adjacent vertices tie, and every point of their chord also ties in the closed convex frontier (the weighted theorem obtains convexification by joining blocks at bounded seam cost). The chord gives the exact optimum at its intermediate budgets: the positive junction price forbids any larger retention there.

Set t=6k+4 at the vertices. Then Q=t²−9 and ε=(t−2)η/3. Eliminating t gives
```
9 ε²+(12ε−9)η−5η²=0.
```
The analytic branch η=H(ε) with H(0)=0 has H(ε)=ε²+(4/3)ε³+(11/9)ε⁴+O(ε⁵), by equating coefficients. In particular H''(ε)=2+O(ε). The cell width is ε_k−ε_(k+1)=1/(2k²)+O(k⁻³)=2ε²+O(ε³). Linear interpolation of H therefore adds s(1−s) times the square of this width, with error O(ε⁵): this follows by removing the quadratic Taylor polynomial and applying the bound H''=2+O(ε) to the interpolation error. Substitution proves the expansion.

This translates the price-cell effect into a defect-budget effect without differentiating across the kinks. The statement is for the fair or limiting-wheel model and does not assume a corresponding prime path limit.
