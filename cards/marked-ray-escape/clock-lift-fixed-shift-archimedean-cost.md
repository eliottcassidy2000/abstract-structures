# Integer real norm for a Frobenius-compatible clock stencil

**Carrier:** fixed cyclic shift basis, ordinary integer circulant representing the local nearest-neighbor lift modulo 2^r. On a sufficiently wide odd clock the binomial addresses are distinct.

**Operation:** compute the valuation histogram and center each coefficient independently modulo 2^r. Among integral representatives the exact real ℓ∞ norm minimum is the sum of those centered magnitudes. With L=2^(r−1), at least (2L²+4)/3 total mass is necessary and largest absolute coefficient L is sharp. Positive unweighted shift copies cannot bypass the lower bound. Sparse support and small absolute coefficient height are different questions.

**Loss:** this is not invariant under arbitrary rational basis changes, denominators, or scaling the real norm. No global shtuka implication. [Proof](https://github.com/eliottcassidy2000/math/blob/7e798a53e9c2aa94810459974b47041667ee7ffd/research/heraclitus_rule90_frobenius_lift_archimedean_integer_height_20261214.md).
