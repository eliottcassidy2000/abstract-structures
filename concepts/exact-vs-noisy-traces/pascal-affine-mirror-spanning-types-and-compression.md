# The affine-span formula behind binary Pascal mirror reports

The [four-cell formula and all-rank compression](https://github.com/eliottcassidy2000/math/blob/0799b53eb9f2b2a4d2e346cf4f7cf5bc785be397/research/gilbreath-affine-mirror-three-kernel-dimension-overlapping-circuits.md) extend to arbitrary kernel dimension. The exact optimization over type sizes and offsets is still open in higher dimension.

Let H define an affine binary defect Hx=b and let K=ker H, of dimension e, contain the all-one vector. Choose a basis starting with this vector. Address each coordinate by the evaluations of the remaining e−1 basis vectors; group equal addresses into nonempty cells indexed by a finite set A in F₂^(e−1). A spans that affine space, by independence of the basis. The kernel is exactly the possible evaluations of affine functions ℓ on A, repeated within each cell.

Take a particular solution x₀. At type a let m_a(ℓ) be the number of zero symbols in cell a of x₀+ℓ. In the selected column set, call a cell partial if at least one site is omitted, and let J be the set of partial types. The selected columns are independent iff J affinely spans A: a kernel vector supported on the selected columns is precisely a nonzero affine function vanishing on J. Thus the exact number C of nonzero reports is
```
C = Σ_(J⊆A affinely spanning) Σ_(ℓ affine) Π_(a∈J) (2^m_a(ℓ) − 1).
```
Indeed in a partial type a solution support has 2^m_a−1 possible supersets; a full type has exactly one. An independent selected set contains at most one solution support. This reduces the combinatorics of independence to at most 2^(e−1) distinct address types, regardless of the physical width. It applies also to b=0 (if desired as an auxiliary count), but then the affine defect does not have agreeing endpoints.

## Compression in any type, not just a four-cell overlap

Delete one zero and one one from a mixed type i of size at least three; the shortened type remains nonempty. Keep the same affine evaluation code on the shortened word and the restricted marked solution. For every ℓ, m_i decreases by one. Write C' for the shortened count, and W(J,ℓ)=Π_(a∈J)(2^m_a(ℓ)−1), using the old counts on types other than i. In C−2C', a spanning J not containing i contributes −W(J,ℓ). Its partner J∪{i} contributes +W(J,ℓ), since 2^m−1=2(2^(m−1)−1)+1. They cancel. Exactly the spanning J for which i is essential remain:
```
C − 2C' = Σ_(J spanning, i∈J, J\{i} not spanning) Σ_ℓ W(J\{i},ℓ).
```
Each affine basis B containing i contributes exactly 2 times the product, over a in B\{i}, of (2^(weight in a)+2^(zeros in a)−2); affine functions restrict freely to the basis. In particular the increment is at least twice the number of affine bases containing i. With four types forming the full two-bit square, the essential spanning J are just the three-element bases containing i, recovering the lower increment six and the more precise twice-sum-of-pairs formula. In larger kernels, essential supersets of bases can contribute additional positive terms. This is an exact support-count reduction, not a bound on the prime wall.
