# The five-site capacity gap sees the largest prime power

Let q be an odd base, h=(q−1)/2, and Δ=4h/3−s for a non-reflected shortest five-site antidiagonal tie, in the notation of [Euler's largest-prime result](https://github.com/eliottcassidy2000/math/blob/ff2ebed82712e4e96d78a7dc98cb8486b9a6e3dd/research/euler-pascal-five-site-largest-prime-gap.md). Put M=Δ+C₀ with an absolute shift absorbing the bounded overshoot. For every pʳ exactly dividing q,
```
M ≳ min_{0≤j≤r} max(pʲ, p^(r−j)/√q).
```
The implied constant is absolute, even when p is small, r grows and q/pʳ varies. In particular M ≳ max(p/√q, p^(r/2)/q^(1/4)). Thus an odd prime-power base satisfies M ≳ q^(1/4), even for fixed p=3 or 5 as r→∞. More generally, a pʳ-slot of size at least q^(1/2+ε) forces a q^(ε/2) gap. This is a formal carry bound, not a statement about prime gaps.

## Mark the three places where precision can be lost

Use the [central quantization and normalized trace estimate](https://github.com/eliottcassidy2000/math/blob/dfcbbb0d1091fac038feb1af7ce07d13be023f3a/research/pascal-five-site-prime-power-edge-multiscale-gap.md), in the range M=o(√q). It suffices to work along a hypothetical sequence violating the bound, since the right side is ≤√q. In the central-2 orientation write
```
R=q−2d, T=6b−q, H=3T−R ∈ {14,16,…,28},
W=H−8R−36=18(a+e)−12q .
```
Here R,T,W are nonzero and O(M); q divides abde. Let j be the maximum of the p-valuations of b,d,a+e, each truncated at r. Then pʲ≪M (use R,T,W respectively).

The key difference from a fixed-cofactor proof is that the three loss valuations have *bounded pairwise overlap at every prime*, not just disjoint support at large primes. Modulo pᶦ for i≤r:
* If pᶦ divides b and d, it divides H.
* If pᶦ divides d and a+e, it divides H−36.
* If pᶦ divides b and a+e, it divides 9H−36.

All three constants are nonzero on the finite list. Also min(v_p(a),v_p(e))≤v_p(a+e). The sum of the two even valuations and the smaller odd valuation, truncated at r, is at most j+v_p(B), where B=|H(H−36)(9H−36)|: order those three valuations, bound their maximum by j, and bound the two smaller by the sum of their three pairwise minima. So one odd slot z has gcd(z,pʳ) ≥ p^(r−j)/B. This is the bounded-overlap version of the [same-frame gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): use a+e from the same tie, not a separately fitted sum.

## Convert retained precision into a width bound

The coordinate x=2z/q has odd denominator at most Bq/p^(r−j) and even numerator in lowest terms. The normalized trace estimate gives |g(x)|≪M²/q, where g is f_H(X)=3HX²−(4H+24)X+36 for a, or 3f_H(4/3−X) for e. Both have integer coefficients. On the irrational branches x is not a root. At H=28 the rational roots for a are 1/3 and 9/7, and those for e are 1 and 1/21. All have odd numerator, so x is not a root there either. The denominator-squared lower bound gives M ≳ p^(r−j)/√q. Take the maximum with pʲ, then minimize over j.

For the endpoint orientations the [four-offset bound](https://github.com/eliottcassidy2000/math/blob/47f9066a7c1a7313f27d7f3539f96d2443915f9b/research/pascal-five-site-endpoint-cubic-edge-gap.md) gives M ≳ p^ceil(r/4). This dominates the displayed minimum: choose j=ceil(r/4) and use q≥pʳ. The geometric mean of the two terms in the maximum gives the continuous estimate; for the largest-prime estimate use p^(r−j)≥p when j=0, and pʲ≥p otherwise.

The bound still does not cover bases with no large prime-power slot. The next question is whether the two marked odd coordinates constrain *how several separate large slots split between them* beyond applying this argument to each slot independently.
