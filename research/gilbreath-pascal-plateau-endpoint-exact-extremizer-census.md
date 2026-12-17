# The exact census at each positive Pascal plateau endpoint

The [fixed-budget plateau theorem](https://github.com/eliottcassidy2000/math/blob/5f8956842d0b20be8375bf9ae8344cb71c0dbc5a/research/gilbreath-truncated-pascal-every-budget-plateau-and-dyadic-frontier.md) says that a budget d+s on a full lower cube of width N, d=2^j and 0<s<d, holds the minimum u=N/d through upper-prefix width t=su. At the positive endpoint all minimizers come from a lower coordinate product and exact cancellation on the upper side. Here is their exact number, over any field and with the coordinates and apex fixed:
```
binom(log₂ u + v₂(s), log₂ u).
```
For N=64 and d=8, along budgets 9 to 15 these counts are 1,4,1,10,1,4,1. The dependence is on the binary valuation of the surplus, not its size.

## Why the cut is determined by the free bits

Let S be the j selected product bits. The lower output support is the full cube on Sᶜ, of size u. The upper belt is fixed by cancellation: its coefficients are minus the lower coefficients restricted to [0,t). Equality at t=su in the marked product bound forces both all u lower output sites into the upper prefix, and an exact Cartesian factor of [0,t) across S|Sᶜ by the [product rigidity theorem](https://github.com/eliottcassidy2000/math/blob/29ec8c3b6d8b8cecf370715fd56ca0c38c987e61/research/gilbreath-pascal-apex-product-rigidity-and-one-hole.md). The Sᶜ factor is therefore full. This means toggling each bit in Sᶜ must preserve the prefix.

An initial segment [0,t) is invariant under toggling bit i exactly when 2^(i+1) divides t. On each full block of length 2^(i+1) the toggle interchanges the two halves. Any nonempty proper terminal block includes some sites whose partners it omits, so it prevents invariance. Thus Sᶜ is an arbitrary log₂ u-element subset of the lowest v₂(t) coordinates. Conversely any such subset gives a full free factor, so the restricted upper product has exactly t/u=s coefficients, and cancelling it gives a minimizer. Distinct choices give distinct lower polynomials and hence distinct full coefficient vectors. Since v₂(t)=log₂ u+v₂(s), the census follows.

For two different endpoint minimizers, their common lower-output size is 2^|Sᶜ∩S′ᶜ|. Consequently for a fixed minimizer the number of endpoint minimizers sharing exactly 2^h lower addresses is
```
binom(log₂ u,h) binom(v₂(s),log₂ u−h),
```
with out-of-range binomial coefficients interpreted as zero. This describes the complete labelled lower-output overlap distribution. It treats neither the interior of the plateau nor the first budget after the plateau, and is not a prime-gap bound.

Archive parallels: the [divider Möbius contrasts](https://github.com/eliottcassidy2000/abstract-structures/blob/21f58263583ec3d68338f37b62516b2e3a6dbc29/research/mondrian-parallel-divider-gcd-covariance.md) measure shared factors rather than independent margins; the [Artin paired-tick threshold](https://github.com/eliottcassidy2000/math/blob/746c1f8f76edbf02ac744415d0e0c4d5cb303e9c/research/artin-adaptive-bin-mass-lattice-sharp-retuning-threshold.md) also has an exact saturation threshold under a budget; and the [Collatz suffix law](https://github.com/eliottcassidy2000/abstract-structures/blob/322c31cd9f4e5ab1f9f52ba4a60d734c80f45c25/research/collatz-common-suffix-sharp-post-spill-two-thirds-law.md) uses common marks to distinguish pointwise success from joint success. The contact-code setting here has a literal Boolean factor behind its overlap law.
