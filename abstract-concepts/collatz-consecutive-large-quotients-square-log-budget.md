# Consecutive large Collatz table quotients cost quadratic starting bits

Use the unhalved map, either sign, with the arc label m=4n+s. For a start label m and the label m_t at horizon t, write D_t=gcd(m,m_t). For each fixed δ>0, a single start can have
```
D_t ≥ δ·2^t
```
at only O_δ(sqrt(log(2m))) **consecutive** positive horizons. The order is attained on both rails for any fixed δ≤1/2. This is a finite shared-start cost, not an independence estimate or a Collatz proof. It addresses the multi-horizon version of the [single-horizon broken-gap budget](https://github.com/eliottcassidy2000/math/blob/f5cd3c25fed64fc4dc56bdafb6e65f13b07d4c9b/research/collatz-endpoint-quotient-sharp-broken-gap-budget.md).

## An lcm bound for consecutive exponential translates

Let x_i=2^(E+i)+K for i=0,…,r−1, E≥1, with fixed odd K and all x_i positive. For arbitrary divisors d_i of x_i, set P_r=∏_(j=1)^r (2^j−1), with P_0=1. Then
```
lcm(d_0,…,d_(r−1)) ≥ (∏ d_i)/P_(r−1).
```
Indeed, the odd part of ∏_(j≠i)(x_j−x_i) is up to sign P_i P_(r−1−i). This divides P_(r−1): the ratio is the Gaussian binomial counting i-dimensional subspaces of F₂^(r−1), as seen by counting ordered independent vectors and dividing by the number of ordered bases of such a subspace. The partial-fraction identity for 1/∏ x_i is a sum of terms 1/[x_i∏_(j≠i)(x_j−x_i)]. Multiply by lcm(x_i)·P_(r−1). The result has only a power of two in its denominator, whereas the product ∏x_i is odd. Thus ∏x_i/lcm(x_i) divides P_(r−1). Replacing each x_i by d_i can only decrease the prime valuation of the product divided by the lcm: that valuation is the sum of all but the largest valuation, or equivalently the minimum of the sums omitting one entry.

## From the common quotient to the starting bits

Write the word carrying horizon t as 2^(e_t) m_t=3^(o_t)m+sC_t, with separate even and odd counts in full elementary time. Then D_t=gcd(m,C_t). Along a run of E's, the update C→C+2^e gives C_t=2^(e_t)+K with K fixed. Every positive horizon reached by an E has odd C_t: the first E makes it odd (before it there was at most one O), and all further updates preserve oddness. Thus the lcm bound applies to any r consecutive E arrivals at horizons T,…,T+r−1. Because their D_t all divide the same m,
```
log_2 m ≥ Σ_(i=0)^(r−1) log_2 D_(T+i) − log_2 P_(r−1)
        ≥ r(T + log_2 δ).
```
The last step uses P_(r−1)≤2^[r(r−1)/2]. In a run of ℓ marked E arrivals, use the last ceil(ℓ/2) arrivals, which start at T≥1+floor(ℓ/2). This gives log_2 m ≥ ℓ²/4−O_δ(ℓ).

To handle a consecutive block including O arrivals, use the bound C_t/2^t ≤8(3/4)^o_t for o_t≥1. This follows from the normalized carry formula in the linked single-horizon argument: the j-th O from the right has at least j−1 later E's, so the geometric sum is bounded by the word with all intervening E gaps minimal. At the last marked horizon, δ≤C_t/2^t forces o_t=O_δ(1). So the entire block has only O_δ(1) odd arrivals and at most O_δ(1) even runs, proving the bound. No separate CRT choices at each horizon are allowed.

## Sharp scale and example

For a pure E prefix of a steps, the carries are 2^t−1. Let L=lcm_(1≤t≤a)(2^t−1). Choosing n divisible by 2^a and 4n+s divisible by L gives D_t=2^t−1 at every horizon t≤a, which is at least 2^(t−1). The least positive solution n is at most 2^aL<2^[a+a(a+1)/2], so the quadratic bit-cost order is sharp on each rail. At a=8 the common divisor requirement is L=21,082,635. The + start 2,208,406,016 and the − start 3,188,748,544 give the same eight quotients (1,3,7,15,31,63,127,255).

This controls dense consecutive certification at a fixed absolute threshold. It does not control sparse hits at independently chosen horizons, nor force any such certificate along a hypothetical escaping orbit.
