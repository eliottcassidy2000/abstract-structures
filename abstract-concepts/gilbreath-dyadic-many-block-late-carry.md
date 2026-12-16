# An exact many-block late-carry read for Gilbreath / Rule 90

Let x_j(i) be the depth-j absolute-difference array from any integer tape. For powers of two h≥2 and R≥2 set L=Rh. Keep the R named reads x_h(i+jh), j=0,...,R−1, and the single apex x_L(i). Their difference is even, and half the difference modulo 2 is exactly
```
sum_{1<=j<R, 2j!=R} x_0(i+jh)
+ sum_{0<=j<R} x_0(i+jh+h/2)
+ sum_{h<=t<L} sum_{s bit-submask of (L−1−t)} ε_t(i+s)
```
where ε_t(k)=1 if x_t(k+1)−x_t(k) is negative and odd. No comparison at any level before h contributes, regardless of how many blocks are combined. The first sum excludes the central multiple of h. When R=2 the first sum is empty, giving [the published two-block identity](https://github.com/eliottcassidy2000/abstract-structures/blob/ca0a31cc15a3e33885d05b1a70cf090527b16419/abstract-concepts/moore57-support90-cross-packet-hidden-trade-41-and-gilbreath-carry.md). Compare [named staggered endpoint pooling](../translations/gilbreath/staggered-endpoint-parity-vs-fixed-width-overlap.md), which works at one binary digit; this marks the next digit and a specific portion of the space-time cone.

Write E for the forward shift and Δ=E−1. The recurrence mod 4 is x_(t+1)=Δx_t+2ε_t. Put W=Σ_(0≤j<R) E^(jh). Modulo 2, W=Δ^(L−h), since W=(1+E^h)^(R−1) in characteristic two. Thus in W x_h−x_L all terms from ε_t for t<h cancel; the rest have Pascal submask coefficients and the sign disappears after division by 2 modulo 2.

For the seed term use Δ^q=1+E^q+2E^(q/2) mod 4 for powers of two q≥2, by induction by squaring. Substituting gives
```
W Δ^h−Δ^L
=2[sum_(1<=j<R) E^(jh) − E^(L/2) + W E^(h/2)]  mod 4,
```
which gives the stated two seed sums. A direct replay on 1,280 integer tapes over h,R∈{2,4,8,16} checked the identity with no failures.

For actual prime half-gaps this is a deterministic cut identity at every dyadic scale. It does not bound the surviving late comparison flags, nor imply the integer wall equals 1. A useful next test is whether different coarse partitions can force the same late flag subtotal from fewer marked cells on an actual prime prefix.
