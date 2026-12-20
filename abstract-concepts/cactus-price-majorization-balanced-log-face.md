# The cyclic cactus price is exactly optimal on the balanced log face

Consider the compressed square price matrix T with cross-ratio cap K=e^t, put d_ij=log(T_ij)/t, and assume the normalized log matrix is on its **first-order saturation face**: d_ii=0, d_ij+d_ji=1 for i≠j, and every row of d has the same sum. The latter is equivalent to every column having the same sum. On this whole face, for **any** t>0 and any row weights,
```
min_j Σ_i μ_i T_ij ≤ (1/m) Σ_(r=0)^(m−1) K^(r/m).
```
The cyclic construction attains equality with uniform weights. This is not an unrestricted cross-ratio upper bound: it assumes saturation and log balance.

**Proof.** Let a_ij=d_ij−1/2 off the diagonal and a_ii=0. Then a is skew with zero row sums. For c_ijk=a_ij+a_jk+a_ki, a three-name cross-ratio and its reverse give |c_ijk|≤1/2. Fix i, and let J be any k-element subset of indices other than i. Summing c over the third name gives Σ_l c_ijl=m a_ij by the row sums. When summed over j∈J the terms with l∈J cancel in pairs, and the terms l=i vanish. Hence
```
Σ_(j∈J) a_ij ≤ k(m−1−k)/(2m).
```
This is exactly the partial sum of the k largest entries in the cyclic off-diagonal row (r/m−1/2)_(r=1,…,m−1). The full sums agree, so each row is majorized by the cyclic row. Adding back 1/2 and applying convexity of exp(t·) yields the asserted cyclic upper bound on the arithmetic mean of every row of T, including its diagonal 1. A μ-weighted average of these row means is an upper bound on the smallest weighted column mean.

This extends the [weak-distortion rigidity theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/main/research/weil-project11-cactus-weak-distortion-quadratic-sharp.md) in a different direction: the cyclic matrix is exact for every distortion **if** the first-order saturation identities are imposed. [Gauss's three- and four-cycle theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/82e5873ef9f35c723d29178072b3043da55ca596/research/gauss-project11-cactus-cyclic-three-four-price-optima.md) assumes rotation symmetry instead. The sum over J is a cut certificate: only triangles crossing its boundary can pay for large row entries. This is a cactus selector model result, not integral descent.
