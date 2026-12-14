# Signed Rule 90, strict folds, and marked Chan–Pak clock rank

Use when a binary parity stencil has multiple integer lifts, or when a path-count invariant loses a marked mixed-characteristic effect.

- In the [strict fold realization](https://github.com/eliottcassidy2000/math/blob/64d827cea680c365ce0ee128082c24e6f6928c95/research/ramanujan_gilbreath_exact_fold_sparsity_signed_lucas_all_depths.md), the minimum support is the binary digit product except that at dyadic depth D≥2 an increasing label tape forces the integer midpoint of (1−X^(D/2))². Affine moment constraints explain why.
- In the [marked tournament transfer and cyclic rank calculation](https://github.com/eliottcassidy2000/math/blob/5a6d98da8dbb4f78079d4af851171797c77ca585/research/ramanujan_chan_pak_rule90_integer_lift_signed_clock_rank.md), weights on intrinsic degree rises select either the distinct-bit factors or the repeated midpoint factor. Normalize the parity-bank difference **over the integers** before reduction, and keep the return channel distinct.
- The dyadic pair 1−X^D and (1−X^(D/2))² is identical on every characteristic-two clock, but over F_3 at D=8 has ranks (0,4) on the 8-cycle and (2,1) on the 3-cycle. For general m=p^v u the exact nullity is the root-multiplicity intersection with X^m−1.
- Reuse the distinction: binary support, integer normalization, reduced root order, and thick root multiplicity are four separate reads. This is an exact finite dictionary, not original unmarked Chan–Pak, consecutive-prime Gilbreath, or an absolute shtuka (no descent object).
