# All-radix two-digit Armstrong primes have bounded radial/log limit density

The [two-way upper sieve](https://github.com/eliottcassidy2000/math/blob/d2326984fdc560650108b8493db43d8254f682a2/research/narcissistic-value-ordered-two-digit-sieve.md) gives O(sqrt X) two-digit Armstrong primes across all radices and a unique representation n=a²+(at+1)² with a,t positive. Its fiber estimates also give an actual-prime counterpart of the [radial/radix concentration test](hardy-littlewood-actual-twin-radix-limit-density.md), without the singular square-root seam in that other problem.

Put R=sqrt X and give mass 1/R to each point
```
(y,s) = (sqrt(n)/R, log(a)/log(R))
```
for those primes n≤X. Every weak limit has a bounded density on the unit square. In particular the whole two-digit prime sector, at its known upper-bound scale, cannot concentrate on any curve or on any fixed logarithmic split between a and t. This does not assert a nonzero limit or an asymptotic prime count.

## Localized fiber estimate

For a fixed closed radial subinterval [alpha,beta] of (0,1] and split interval I⊂[0,1], let d=beta−alpha>0. As in the source proof split into a≤sqrt R and t≤sqrt R (double counting is harmless). Fix the smaller coordinate v in each part. The other coordinate lies in an interval of length ≤C d R/v+1, even before the split restriction. Indeed sqrt(a²+(at+1)²) has derivative at least t/√2 in a at fixed t, and at least a/√2 in t at fixed a. These lower bounds follow from at+1≥a. The interval can be enlarged to one of length H_v=ceil(C d R/v)+2, so uniformly in v≤sqrt R, log H_v≥(log R)/3 for sufficiently large R at fixed d.

The cited upper-bound sieve applies unchanged in a translated interval: the CRT residue discrepancy is the same, and with alpha>0 all actual n≥alpha²R² exceed the small sieve cutoff. Thus the number in the fiber is
```
≪ (dR/(v log R)) W(v) + O((dR/v+1)^(1/2)),
```
where W is the source's local correction for the chosen orientation, with Σ_(v≤T) W(v)≪T. Sum the errors over v≤sqrt R to get O_d(R^(3/4)). Constants in the main term are absolute.

In the a-fixed part the split interval pins log v/log R to I. In the t-fixed part use at≤sqrt(n)≤√5 at for a,t≥1. Consequently log t/log R lies in 1−I enlarged by O_alpha(1/log R); the error uses the fixed lower radial endpoint. For any interval of v with log span ℓ, partial summation of Σ W(v)≪v gives Σ W(v)/v≪1+ℓ, even for endpoints at 1. After normalizing by R and taking limsup, both parts yield the same bound
```
limsup_R mass([alpha,beta] × I) ≤ C (beta−alpha)|I|.
```
The total mass with y≤alpha is O(alpha) by the original O(sqrt X) count applied at alpha²X. Open-rectangle bounds in the relative unit square pass to every weak limit; the y=0 line has zero mass by the strip bound. Differentiation now gives a density bounded by C. The argument also covers the edges s=0, s=1 and y=1, by shrinking a relative rectangle there.

## The actual radix coordinate

The radix is B=a(1+t²)+t, with at²≤B≤3at². On every radial strip bounded away from zero,
```
log B / log X = 1 − s/2 + O_alpha(1/log X).
```
Hence the measure in (sqrt(n/X),log B/log X) also has bounded limiting density, supported on [0,1]×[1/2,1]. This gives a localized exclusion at scale sqrt X, unlike the full-erasure bound alone. The same upper bound holds after imposing any extra prime-neighbor conditions, but does not determine the retained mass or establish Hardy–Littlewood cancellation. The companion arithmetic fact is that all the marked primes are 1 mod 4, so a twin pair can never have *both* endpoints marked.
