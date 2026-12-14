# Exact finite p-adic phase ambiguity, by sliding valuation windows

The [untrusted pair theorem](https://github.com/eliottcassidy2000/math/blob/3db650b66bccb5818a2de3868c35d907561cbbe9/research/satake_pair_phase_without_trusted_star_exact_distance_decoder_20261214.md) prices when arbitrary circle phases are indistinguishable. If the unknown phases instead lie in the p^t-th roots of unity, the erased bank has an exact finite ambiguity count: **one digit per unpinned component of a sliding valuation window**. This counts actual phase assignments and survives when the hard sublevel criterion alone provides no size.

Divide all weights by their gcd, which changes neither the primitive pair read nor the circle-rotation action. Let w_i=p^{v_i}u_i with p∤u_i, so min v_i=0. Use a primitive p^t-th root and write the unknown angle exponent as u_i x_i in Z/p^t. For an available read ij with v_i≤v_j, the difference between two assignments is invisible iff
```
x_j = p^(v_j−v_i) x_i  mod p^t .
```
The unit factors on the two sides of the primitive read are the same after this normalization and can be divided out.

Label the ordinary base-p digit l of x_i by height k=l−v_i. At height k the active sites have
```
−k ≤ v_i ≤ t−1−k .
```
Within this window every surviving edge equates the corresponding digits. A component of the induced graph is pinned to zero if it contains a site joined by a surviving edge to a site below the valuation window (v_i<−k). An edge to a site above the valuation window imposes no condition at that height. Indeed the higher-valuation endpoint is always the dependent variable: its early digits are forced zero by the shift, and the other endpoint's late digits are simply truncated. There are no carries, since the only operation relating the digits is multiplication by a pure p-power. Consequently, if c_k is the number of unpinned components at height k, the number of invisible difference assignments is exactly p^(Σ_k c_k). This description enumerates a set of assignments; the digit coordinates are not asserted to be group factors, since adding two assignments can carry.

Common rotation inside the finite alphabet has exactly p^t elements: some normalized weight is a unit at p, so any circle rotation carrying a finite assignment to another finite assignment must itself be a p^t-th root. It acts freely and lies in the kernel. Hence the invisible ambiguity **up to rotation** is exactly p^(Σ c_k−t), for any retained bank. This also gives the full finite code weight enumerator with no ambiguities in the metric: if E is the set of recorded edge coordinates, compute the above kernel cardinality up to rotation for each surviving subset F⊆E. It counts precisely the classes with zero word on F; Boolean Möbius inversion gives the number with each exact support (the weight distribution follows by summing by support size). The count is of phase classes; if the original full bank is not injective, every distinct codeword has the same kernel multiplicity.

**Two-weight check.** Weights 1 and p with no surviving read have 2t free digits and therefore p^t ambiguous classes. With their read retained, x_2=p x_1 has t free digits; the top digit on the low site is free while the bottom digit on the high site is pinned. Modulo rotation nothing remains. This is the simplest example where a window is neither just a lower sublevel nor an upper superlevel. The result is finite phase algebra, not a claim about numerical precision of approximate circle phases or global Satake realization.
