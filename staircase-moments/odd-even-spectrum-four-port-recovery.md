# One fan splits the odd–even spectra; four ports recover the hidden arrows

Let S be the skew sign matrix of an odd regular tournament and let x have signs ±1 and sum 1. First add one apex with old-to-new column x; then add its complement with column −x, and orient the two new ports forward. The intermediate board is near-regular and the final board is regular. This is the spectral counterpart to the [square-shell counting law](regular-fan-variance-doubly-regular.md).

Set P=det(zI−S) and q=xᵀ(zI−S)⁻¹x. The polynomials of the two successive boards are P₁=P(z+q) and P₂=P(z²+2zq+1) by a Schur complement. In particular P₂=2zP₁+(1−z²)P. The odd part of the resolvent numerator is skew and vanishes under the same vector on both sides, so q=z xᵀ(z²I−S²)⁻¹x. Varying x across all marked fans still sees only S². Conversely the z⁻³ term xᵀS²x recovers S² from all the fans: its diagonal is fixed, its row sums vanish, and [the balanced-cut theorem](balanced-cut-parity-blind-spaces.md) gives injectivity on off-diagonal symmetric weights when the sum of signs is 1.

For a doubly regular core, S²=J−nI. Its paired polynomials are exactly
```
P₁ =   (z²+n)^((n−3)/2) · (z⁴+2nz²+1)
P₂ = z (z²+n)^((n−3)/2) · (z⁴+(3n+1)z²+n+2).
```
The even least squared singular value is n−√(n²−1)∼1/(2n). The odd board has its exact zero mode, but the next squared singular value tends to 1/3. This numerical difference persists along the *same* attachment, not just between unrelated distributions.

## A physical four-port decoder

Take two balanced columns x,y of sum 1, C=[x,−x,y,−y], and A=[[0,1],[−1,0]]. Let u=(1,−1)ᵀ, Q=uuᵀ, and use two new internal blocks D_± with diagonal blocks A,A and upper cross block ±Q, lower cross block ∓Q. They both have row sums Cᵀ1; the full skew boards B_± are both regular. Their differential reading is
```
tr(B_+⁴)−tr(B_−⁴) = 64 xᵀ S y.
```
In the expansion by blocks of B², the norm of S²−CCᵀ is unchanged. The changing cross parts of D² are skew two-by-two matrices orthogonal to the symmetric corresponding blocks of CᵀC, so the norm of D²−CᵀC is unchanged. Also ||CD||²=−tr(CᵀCD²) gives equal norms. Thus only the term comparing SC and CD in 2||SC+CD||² remains, giving the stated factor. A direct replay on the regular seven-carousel, with x=(1,1,1,1,−1,−1,−1) and y=(−1,1,1,1,1,−1,−1), gives traces 4730 and 3450 and xᵀSy=20.

The projections of balanced sign columns span the old sum-zero space: swaps across the two signs give 2(e_i−e_j), and that bipartite swap graph is connected. Use n−1 such projected columns as a basis, reading the differential for each unordered pair. This recovers S on the sum-zero space, hence everywhere by old regularity. Thus four ports are the sharp uniform threshold in the marked regular-extension model: a two-port extension must be complementary, and two distinct boards with equal S² (already S and −S with named labels) cannot be told apart there. This is an orientation decoder, not an optimization of the full four-port pair defect.
