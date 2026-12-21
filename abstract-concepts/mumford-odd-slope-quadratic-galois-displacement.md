# Quadratic Galois displacement in odd-slope relative units

For the partially ramified crossed order over Z₂, use the [relative-unit ratio basis](https://github.com/eliottcassidy2000/abstract-structures/blob/14e4b4d9efff26050986607d8d01f6969cc708ce/abstract-concepts/mumford-odd-slope-dyadic-relative-unit-depths.md). If e=v₂(λ−1)≥3, its quotient is (D/2ᵉD)× times a scalar factor of size 2ᵉ, fixed by quadratic conjugation. The two quadratic cases below have the same number 2^(2e) of fixed relative units, but the images of σ−1 are different:

| D | Displacement image | Basis action |
|---|---|---|
| Z₂[√2] | C_(2^(e−1)) | g ↦ z g⁻¹, z ↦ z, k ↦ k |
| Z₂[i] | C₂ × C_(2^(e−2)) | j ↦ j⁻¹, h ↦ k h⁻¹, k ↦ k |

In the first row g=1+√2, z=−1, k=5. The action is exact because Norm(g)=−1. The single displacement z g⁻² has order 2^(e−1) by independence of the previously proved cyclic generators. In the second row j=i, h=1+(1+i)³=−1+2i, k=5. Norm(h)=5, so the displacements j⁻² and k h⁻² have orders 2 and 2^(e−2) and are independent. Since the total relative group in either case has size 2^(3e−1), dividing by the displacement size 2^(e−1) gives the fixed count stated above.

Thus at e=3 even the *number* of fixed units fails to distinguish a cyclic order-four displacement from a Klein four one. This is the dyadic quadratic counterpart to [the marked wild-3 action](https://github.com/eliottcassidy2000/math/blob/24f8c8f296a34b54cff582bd54c7289f68a40bda/research/euler-hodge-wild-cyclic-unit-galois-transvection.md), not a claim about the cycle image.
