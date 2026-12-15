# Exact tame delay precision on the shared-parent curve

The [integral universality of the consecutive bank](https://github.com/eliottcassidy2000/math/blob/31d62dd7988d0e677eecab7981c283a6ec7fdf46/research/fermat-delay-consecutive-bank-integral-universality.md) is for independent monomial values; the [sparse quotient computation](https://github.com/eliottcassidy2000/math/blob/15b427c9d92642c308381c5379ef2dda4bdf7a80/research/fermat-sparse-analytic-delay-bank-exact-root-quotient-and-smith-tariff.md) gives the two-term depth when the present report is exact. Here all reports have the same **finite** precision and the inputs share one parent.

Let p be odd, e≥1, and f(z)=Σ_{j∈S} c_j z^j with all c_j p-adic units. Let a=min S>0 with p∤a, let z=p^e u with u a unit, and take a unit clock r with h=v_p(r−1) finite and positive. For each a-th root of unity ζ in Q_p that does not fix every exponent, let b(ζ) be the first j∈S with ζ^j≠1. Assume p∤(b(ζ)−a) for each such ζ. Let B be the largest b(ζ) if there are any, and let μ be the group of rational p-adic roots of unity whose order divides gcd(S).

At common **raw** precision p^K, the present report and one delay, f(z) and f(rz), determine u modulo p^k up to μ if
```
K ≥ max(ae+k, Be+h+1),  k≥1,
```
with the second term omitted when there are no branches outside μ. These bounds are necessary even with arbitrarily many adaptively chosen positive or negative delays at that same precision. No linear independence of monomial inputs is assumed.

## Proof

Normalize the current report by p^(ae) and apply Hensel: on each fixed residue class of the leading unit the polynomial map has unit derivative, and equal normalized current values have one Hensel lift per compatible residue branch. That compatibility group is μ_a, since the leading coefficient is a unit. A parent on the branch ζ with the same exact current value as z can be written w=ζ z(1+η). For b=b(ζ), the first noninvariant monomial gives v_p(η)=(b−a)e: f(ζz)−f(z) has valuation be and the normalized derivative in the multiplier is a unit. In the hidden group μ the companion is exactly ζz.

Use equality of the present values to eliminate the leading monomial from the difference at one delay. The remaining terms are
```
Σ_{j>a} c_j (r^j−r^a)(z^j−w^j).
```
For j<b the monomial difference has valuation at least je+(b−a)e, strictly greater than be when j>a. For j>b it has valuation at least je>be. At j=b it has exactly valuation be, since ζ^b≠1 already in the residue field. All clock factors have valuation at least h, and at b the valuation is exactly h by the tameness assumption. Thus the displayed difference has valuation exactly be+h. For any other delay r^ℓ all clock factors still have valuation at least h. This gives the same lower bound on observability at every delay (and proves that one additional row attains it).

When the present value is only known mod p^K, replace a candidate w by the unique exact companion in its residue ball. Its unit coordinate changes only mod p^(K−ae), by the unit derivative. Every delayed report is unchanged mod p^K under that replacement, so the exact-companion argument applies verbatim at the stated K. Once the right branch is known, the present report supplies k digits of u. For the lower bound ae+k, perturb u within the same residue ball by a nonzero unit times p^(k−1) when k>1; when k=1 two different admissible residue classes, if present, already tie at K≤ae. If the quotient of the entire residue-unit group by μ is trivial and k=1, no read is needed for that trivial target. All delays of the constructed input pairs tie below the required bound, so adaptivity cannot help.

Example: p=13, r=14, f=z¹²+z²⁰+z²², e=1. Outside the hidden μ₂, first-breaking exponents are 20 and 22. One raw observation digit beyond 23 is the first that distinguishes all current branches: K=24, while the consecutive independent-register argument needs the third row to recover arbitrary monomial values. The wavelength or exponent gcd gives exact permanent blindness; the first exponent breaking each branch, together with the return precision, prices finite observability. The assumptions do not cover a first-breaking clock difference divisible by p, where additional terms or cancellations can compete.
