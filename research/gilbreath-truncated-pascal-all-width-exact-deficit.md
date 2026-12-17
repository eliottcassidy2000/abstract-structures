# Exact apex-one Pascal deficit at every truncated width

The [121–128 and 113–120 bands](https://github.com/eliottcassidy2000/math/blob/342ac70c9d1f196c07e82f62cb2e89401729cda9/research/gilbreath-pascal-apex-product-equality-on-truncated-collars.md) extend to every width and every field in the marked subset-zeta model. Let C be the coefficient support and V the value support on the first n binary masks, with constant coefficient one. Then
```
min(C+V) = min_{d a power of 2, d≤n} (d+ceil(n/d)).
```
For contact deficit subtract two. If 2^r≤n≤2^(r+1), one optimal power is d=2^ceil(r/2). Thus the entire width-64-to-128 band has deficit 6+ceil(n/8), not just the two upper plateaus. This optimizes the sum, not the whole coefficient-budget frontier.

## Proof

Write n=N+t where N is a power of two and 0≤t≤N. At t=0 use the [full-cube support staircase](https://github.com/eliottcassidy2000/math/blob/1fbebd65e0f0ff03f0d3578fdd9b70bd07b9af64/research/littlewood-gilbreath-pascal-contact-apex-sparsity-uncertainty.md). For t>0 split at the top bit. Let A,B be the lower and upper coefficient counts, C=A+B, d the largest power of two ≤A, and u=N/d. The full lower output has at least u entries by the staircase. The possible upper inputs are restrictions to the width-t downset.

**Upper apex does not cancel.** The upper output comes from an input with nonzero constant and support at most C, so the product bound gives V≥u+ceil(t/C). If d≥√t, the function x+t/x is increasing for x≥d; since C is integer, C+ceil(t/C)≥d+ceil(t/d). This pays the candidate d+u+ceil(t/d). If d<√t, AM–GM gives C+ceil(t/C)≥2√t>2d≥d+ceil(t/u) (use t≤du). This pays the candidate u+d+ceil(t/u).

**Upper apex cancels.** The upper coefficient belt alone has nonzero constant and its transform is the difference of the upper output and the restricted lower output. Thus V≥ceil(t/B) by the product bound, as well as V≥u. If u≥√t, then B+max(u,t/B)≥u+t/u: obvious when B≥t/u, and otherwise use that x+t/x decreases for x≤t/u≤√t. Taking the ceiling, and A≥d, pays the candidate u+d+ceil(t/u). If u<√t, then B+max(u,t/B)≥2√t>2u≥u+ceil(t/d). This pays d+u+ceil(t/d).

All candidates are of the asserted form since N=du. For the upper bound, multiply the factors 1−x_i for the log₂(d) lowest bits. This has d coefficients and its values are nonzero exactly at the multiples of d, giving ceil(n/d). If n=N+t<2N then all relevant powers satisfy d≤N; the full endpoint n=2N is already covered by the full-cube theorem.

For the stated closed choice, on positive reals x+n/x decreases up to √n and increases thereafter, and ceiling preserves this ordering at integer x. If r is even, the candidate d=2^(r/2) lies below √n and the next power is 2d. Their unrounded costs are ordered in favor of d because n≤2d². If r is odd, let e=2^floor(r/2). The candidates e,2e bracket √n and the latter costs no more since n≥2e². This gives the formula including ties.

Exact bound-and-witness replay covered all splits N=2,4,...,1024 and every 1≤t≤N. No prime occurrence or wall estimate is inferred.

Archive parallels: [Artin wall–tick rounding](https://github.com/eliottcassidy2000/absolute-shtuka/blob/aa58b19aac2f38c1d25c5bf4fad3a7178299658f/research/artin-flat-wall-tick-interaction-sharp-quarter.md) distinguishes continuous balance from the legal grid. [Parallel divider covariance](https://github.com/eliottcassidy2000/abstract-structures/blob/21f58263583ec3d68338f37b62516b2e3a6dbc29/research/mondrian-parallel-divider-gcd-covariance.md) uses complementary divisors in a different, exact factorization. [Mondrian nested-strip census](https://github.com/eliottcassidy2000/abstract-structures/blob/2f0a3a016113faf1dd0d3ff14baa782daeff3509/research/mondrian-width-bank-complete-census-through-four-panels-two-strips.md) optimizes over discrete geometric banks; unlike that finite census, the two-coordinate bound here works at arbitrarily large widths.
