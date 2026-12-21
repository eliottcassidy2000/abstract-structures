# The first dyadic width recovery has an exact integer index

In the [radius-reset law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5ffe4319d89a6d7c5c6036dcfd80be3f8a69e23/research/euclid-project11-roth-dyadic-crossing-recovery-after-radius-jump.md), the pre-reset width recovers approximately (m+1)/182 dyadic jumps later. For the **explicit critical widths** of the fixed-degree, unrounded Roth register optimizer, the first recovered window has index
```
k = b_m + floor((m+1)/182),    b_m = m² − floor(log₂(1260)+1)
```
for every sufficiently large integer m (with degree fixed). In particular the apparent equality r+1=(m+1)/182 when m≡181 mod 182 is **still below** the old width. There is exactly one extra jump in that congruence class relative to first hitting the leading-power threshold.

## Proof

Write k₀=b_m−1 and q=k−k₀=r+1. The [exact critical width formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c6a74e97215c2a02aa54df4a4b8e6d5f64ed9bab/research/euclid-project11-roth-integer-dyadic-crossing-window-count.md) is w_k=τ/(6e ln(2) U_k 2^{j_k}), with N(τ)=2^k−1, L_k=log₂(2^k−1) and U_k=L_k²/728+2log₂(d). Its ingredients give stronger errors than a bare asymptotic:
```
τ = 2^(k/2)/(2α sqrt(ln d)) · (1+O_d(2^(−k/2)))
U_k = k²/728 · (1+O_d(k^(−2)))
j_k = ρ_k²/2912 + O(k·2^(−k)).
```
The last estimate is the [normalized-jump calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d5ffe4319d89a6d7c5c6036dcfd80be3f8a69e23/research/euclid-project11-roth-dyadic-crossing-recovery-after-radius-jump.md#proof-from-the-source-coefficients). The radius changes from 2m+1 to 2m+3. Thus for 1≤q=O(m) within the next plateau,
```
ln(w_(k₀+q)/w_(k₀)) =
  ln(2)(q/2−(m+1)/364) − 2 ln(1+q/k₀) + O_d(m^(−4)).
```
The exponent lies exactly on a 1/364 lattice. A nonzero exponent therefore determines the sign for large m, uniformly in the stated range. At equality the logarithmic correction is −1/(91m)+O_d(m^(−2)), strictly negative. The first recovered index is precisely the first q>(m+1)/182. That q is still in the plateau, whose dyadic length is 2m+1. In the tie class the fractional deficit of the borderline width is asymptotic to 1/(91m).

For example the candidate tie q at m=181 is 1, so the asymptotic rule puts first recovery at r=1, not r=0. More generally the recovered width ratio tends, along m+1≡s mod 182, to 2^((182−s)/364) for 0≤s<182. Its 182 limiting levels equally weight residues when radius levels are sampled uniformly; this is not a sampling assertion about all integer T.

## What transfers, and what does not

This compares the analytic critical widths, not the **actual integer crossing counts**. The existing proof gives counts (1+o(1))w_k; that is not sufficient to inherit the m^−1 tie break. A sufficient next step would be a crossing threshold with relative error o(1/m), uniformly at the two windows (rounding by one is already negligible).

- [Fermat/Bott clock](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fermat-bott-clock): a fixed periodic address selects the only subsequence requiring the finer test; this does not identify the two mechanisms.
- [Upper-tail height and volume comparison](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/height-volume-envelope): leading exponential weight ties, and the polynomial factor decides.
- [Marked Gilbreath staircase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md): returning to the same discrete wall address does not yet mean the boundary has been strictly crossed.
