# Crossed CRT triples can be ordered even when the moment signs disagree

In the [crossed-prefix comparison](https://github.com/eliottcassidy2000/math/blob/3c4c7908f4ac31e0846a7ceb6f48a8a8da7ba4b6/research/littlewood-gilbreath-capped-continuation-cone-crossed-prefixes.md), a three-for-three trade has advantage W Δe₂+X Δe₃ at equal total traded mass. Here is a sign rule covering trades where the cubic contribution goes the wrong way.

Sort the two triples A,B by weight. Suppose A has a strictly larger maximum and minimum than B (so the partial sums cross), and e₂(A)≤e₂(B). Then **A improves the score**, even if e₃(A)<e₃(B), throughout the shared-background range of the cited comparison.

Use monic root polynomials P_A and P_B. Equality of e₁ gives P_A(z)−P_B(z)=z Δe₂−Δe₃. At z=min B, P_B(z)=0 and all three factors of P_A(z) are negative. Thus Δe₃>z Δe₂. Since X>0 there, the score difference is greater than (W+zX)Δe₂.

For completeness, W+hX<0 at h=1/64 under the same background bounds as the cited comparison. Divide by C₁ (its positive first product). With R=C₂/C₁≥(24/25)q, H=C₄/C₁≤q³, and 1/3≤q≤21/40, the quotient is
```
63/16 − (31/2)R + 15H
 ≤ 63/16 − (31/2)(24/25)q + 15q³ < 0.
```
The last function is convex and negative at both endpoints. As every traded weight is at most h, W+zX≤W+hX<0. With Δe₂≤0 this proves the strict increase, including the degenerate Δe₂=0 case.

## A genuine shifted-prime example with opposed contributions

Take K=852200 with denominators K·(4,25,100) and K·(5,11,110). Both reciprocal sums equal 3/(10K). Their primes after adding 27 are
```
A: 3408827, 21305027, 85220027
B: 4261027, 9374227, 93742027.
```
All six are prime by trial division, and above the fixed saturated range. For A versus B, Δe₂=(129/10000−126/6050)/K²<0 and Δe₃=(1/10000−1/6050)/K³<0. The cubic term alone favors B, but the root-polynomial bound proves that A beats B for every eligible shared background. This is a fixed-mass score comparison; it does not claim either triple belongs to an optimizer or decide arbitrary exact ties.
