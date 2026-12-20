# The dyadic carry ledger has an explicit linear-precision rate

The [Gaussian threshold](https://github.com/eliottcassidy2000/abstract-structures/blob/d5ca7a7a2932f9cce61860382ed28976ee275a3d/abstract-concepts/gilbreath-carry-budget-half-precision-transition.md) describes a window of width √k. At a fixed precision ratio 0<θ<1/2, put (b−1)/k→θ. Both the retained fraction and the bit budget per source slot have exponential rate −I(θ), where, for x=2θ−1,
```
 h = asinh( x / (3 sqrt(1−x²)) ),
 I(θ) = log(4) + x h − log(3 cosh(h)+sqrt(1+9 sinh(h)²)).
```
Above half precision the *discarded* fraction has rate −I(θ), and I(θ)=I(1−θ). The sub-half rate interpolates between log(4/3) at the low-precision edge and zero at half precision. In particular I(1/2+δ)=(2/3)δ²+O(δ⁴), matching the Gaussian variance 3/4.

For the proof, the carry matrix gives the limiting log-moment generating function per digit
```
 Λ(t) = t/2 + log(3 cosh(t/2)+sqrt(1+9 sinh(t/2)²)) − log(4).
```
The starting and ending zero state only affects a positive prefactor. Deleting the all-ones row does not change Λ at any finite t: its weight is 2^k and the dominant eigenvalue is ≥3. Differentiate to get Λ'(t)=1/2+(3/2)sinh(t/2)/sqrt(1+9 sinh(t/2)²). Solving Λ'(t)=θ gives t=2h; then I=θt−Λ(t). An exponential Markov bound gives the upper estimate. For the matching lower estimate use the tilt at an interior ratio strictly inside the surviving (or discarded) range. The tilted count concentrates there by differentiating the dominant eigenvalue twice, giving variance O(k). Narrow the tilt back to θ. For the surviving bit budget, the extra weight is at least 1 whenever a slot survives and at most O(k), so it has the same exponential rate. Neither asymptotic assumes anything about prime-gap distributions.
