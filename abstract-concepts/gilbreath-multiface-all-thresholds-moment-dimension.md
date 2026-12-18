# Every exponent-face threshold has an exact alphabet growth exponent

The [tetrahedron-packing result](https://github.com/eliottcassidy2000/math/blob/2ebee0b244dbc263199cb24aedf1c7a46c75d3ff/research/littlewood-gilbreath-multiface-threshold-tetrahedron-packing.md) gets the leading constant when the one-bit question is “at least r of d exponents are minimal” with r≤ceil(d/2). The [all-minimal cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/53133be3ad1c467aef771816360d91b1fddd5465/abstract-concepts/gilbreath-one-auxiliary-bit-sharp-multiface-cap.md) has a one-dimensional report instead. **Between those regimes the exact alphabet growth exponent is min(d,2(d−r)+1).** In particular the other side of the midpoint is a ladder of odd dimensions, not a sudden jump from full packing to one dimension.

Fix positive weights w_i. An integer excess vector x≥0 is legal when w·x≤T, and accepted when its support has size at most k=d−r, with 1≤r≤d. Report through any homomorphism from Z^d to a finite abelian group, followed by an arbitrary binary predicate on the report. Then the least possible alphabet size is Θ(T^j), where j=min(d,2k+1). The same exponent is attainable by one odd cyclic alphabet, hence one auxiliary-prime power-residue character in the prime-log model. Constants can depend on the fixed weights and dimension; no leading constant is asserted on the new side of the midpoint.

## Exactly which differences are forbidden, away from the bounded edge

Write P(v), N(v) for the numbers of positive/negative coordinates of v. Write the positive and negative coordinate vectors as v⁺, v⁻ so v=v⁺−v⁻. A collision between an accepted and a rejected vector is impossible if both P(v), N(v)>k: since x−y=v, at least P(v) coordinates of x and N(v) of y are nonzero. Both reject.

Conversely suppose v≠0, min(P(v),N(v))≤k, and both weighted signed parts cost at most T−Σw_i. Orient it with N≤k and P≥1. Beginning at x=v⁺, y=v⁻, add 1 to *both* vectors at each negative coordinate and at t=max(0,k+1−P−N) zero coordinates. There are enough zeros because k<d. Now x has support P+N+t≥k+1, and y has support N+t≤k (when t>0, N+t=k+1−P). The weighted extra cost on either vector is at most Σw_i, so this gives a legal opposite-decision collision. The buffer is uniform in v and the report.

Restrict to any j=min(d,2k+1) coordinates. Every nonzero difference there has a sign occurring at most k times. Consequently the report is injective on the entire j-dimensional slice of the legal simplex of height T−Σw_i. Counting its integer points gives Ω(T^j). The packing lower bound from the cited work also applies to that j-dimensional slice.

## Positivity makes 2k+1 moments sufficient

If j=d, a mixed-radix encoding of x gives O(T^d). Otherwise fix distinct integer positions t_1,…,t_d. Report the 2k+1 moments
```
M_a(x)=Σ_i t_i^a x_i,   a=0,…,2k.
```
Suppose an accepted y has the same moments as x. Set F(t)=∏_(y_i>0)(t−t_i)^2, a nonnegative polynomial of degree at most 2k. Moment equality implies Σ_i F(t_i)x_i=Σ_i F(t_i)y_i=0. Because x_i≥0 and F is strictly positive off the support of y, x has no support outside y. Thus x also accepts. One does not need to recover the x_i. The argument also explains why the positive cone matters.

Take for instance t_i=i. Each moment is a nonnegative integer bounded by a constant times T. Choose an integer radix B exceeding all moment maxima, encode them by Σ_a B^a M_a, and reduce mod any odd integer bigger than the largest encoding. This is a linear homomorphism, has no wrap on the legal simplex, and has alphabet O(T^(2k+1)). Applying the [odd-order Kummer realization](https://github.com/eliottcassidy2000/math/blob/4bb8b86a47720eb2d607e9252ed669e488fc3cf5/research/hardy-gilbreath-signed-shell-odd-kummer-sign-readout.md) realizes this cyclic report at one auxiliary prime, with unmarked primes killed. This does not bound the size of the auxiliary prime.

**First new case:** when d=4 and r=3, the report size is cubic rather than quartic. The three moments are mass, first moment and second moment on four fixed sites. Here the exact decision is M_0 M_2−M_1²=0, including the all-zero excess vector; the identity Σ_(i<j) x_i x_j(t_i−t_j)^2 proves it directly. The lower bound already holds on any three of the four sites. This is a finite wheel-phase readout, not an estimate for consecutive primes or a Gilbreath proof.
