# Exactly what a first-order overlap can descend

For the [generic inseparable Witt carry cover](https://github.com/eliottcassidy2000/abstract-structures/blob/8a33fd70f2780c27e4195e0297bac41efaacd43d/abstract-concepts/witt-carry-generic-inseparable-descent-degree.md), let C=K[B_2,…,B_d], A=K[B_2^{p^r},…,B_d^{p^r}], and let I=(ε_i) be the diagonal ideal in C⊗_A C, with ε_i=B_i'−B_i. Test equality of the two copies of a polynomial f modulo I^s, where s≥1. Its exact equalizer is
```
K[B_2^(p^j),…,B_d^(p^j)],   j=min(r,ceil(log_p s)).
```
At s=1 every polynomial passes, i.e. the reduced overlap detects nothing. At s=2 precisely the p-th powers in the coordinates pass. In particular the first-order thickening detects the root marks B_i themselves, but for r>1 it misses other spurious reads such as B_i^p. The least s that detects all non-descending polynomial reads is p^(r−1)+1.

For proof, the first nonzero ε degree of a monomial B^α which is not an A-monomial is precisely p^v, where v is the minimum p-adic valuation of some exponent α_i (zero exponents have valuation ∞). Indeed writing B_i^{α_i} as a power of B_i^{p^v} makes all smaller degrees vanish, and a single ε_i^{p^v} term has nonzero coefficient when the corresponding exponent divided by p^v is prime to p. Its power of ε_i is below p^r. For any fixed ε multi-index β, two distinct B-monomials cannot cancel its coefficients: the resulting B multi-indices α−β are distinct. The Taylor expansion in the basis with individual ε exponents below p^r therefore detects any monomial whose first nonzero degree is <s. The permitted α are exactly those divisible coordinatewise by p^j, proving the formula. At s beyond the nilpotence exponent of the whole ideal this is already the exact equalizer A, as expected.

This is an exact intermediate-strength comparison test, not a new obstruction to a nonminimal carry register. It explains which powers a coarse overlapping chart can falsely report as descending, even though the full overlap does not.
