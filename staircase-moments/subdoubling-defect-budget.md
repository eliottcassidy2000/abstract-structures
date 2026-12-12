# Below doubling, an induced doubly regular core forces a quantitative defect

The [minimum extension theorem](doubly-regular-minimal-growth.md) says a doubly regular n-board cannot sit in a larger doubly regular board below order 2n+1. Here is a quantitative obstruction even if the larger board is merely regular. Let N=n+t with both N and n odd, and let C be the old-to-new rectangular skew sign block. The old regularity equations require C1=0. Define the ambient pair defect E=Σ_(i<j)(d_ij−(N+1)/4)², with d_ij the ambient directed-triangle pair count.

The ambient residual Q=S_ambient²+NI−J has zero diagonal and, off the diagonal, Q_ij=4(d_ij−(N+1)/4). To verify this, for an arc i→j in a regular tournament the numbers of old third vertices for the four orientations relative to i,j are a,a,m−1−a,m−a, where m=(N−1)/2 and a is the common out-neighbor count. The common-in count is also a, and d_ij=m−a. Thus (SSᵀ)_ij=4a−2m+1, and S²=−SSᵀ, giving the asserted sign. It follows that ||Q||_F²=32E. In the core block, Q=tI−CCᵀ, since the old square is J−nI. Every row of C has norm √t and the Gram matrix has rank at most t−1. Consequently
```
32 E ≥ ||tI−CCᵀ||_F²
     ≥ n t²(n−t+1)/(t−1)      (2≤t≤n+1).
```
Indeed tr(CCᵀ)=nt, so the sum of the squares of its at most t−1 nonzero eigenvalues is at least (nt)²/(t−1). Expanding the squared Frobenius norm gives the inequality. This is a shared rank budget on the new columns, not a count of local obstructions taken independently. Together with the [fan variance law](regular-fan-variance-doubly-regular.md) it gives a lower bound on the variance of the *next* complementary-fan extension after any subdoubling choice.

For t=2 one can compute E exactly. Write the balanced old-to-new contacts as C=[s,−s], s_i∈{±1}, with 1ᵀs=±1 forced by new regularity. For an old pair, the squared residual is 4 regardless of the signs. For the two new columns against the core, the residual is S_old C + CD−J_(n,2); in the convention with the internal new skew block D=[[0,ε],[−ε,0]], its two columns are S_old s+εs−1 and −S_old s+εs−1. Here ε 1ᵀs=1. Thus the sum of squares of this rectangular residual is 2(||S_old s||²+||εs−1||²)=2(n²−1+2n−2). The off-diagonal entry of the new-to-new residual itself is n−1. Adding the core, both rectangular copies, and new block gives ||Q||²_F=10n²−10, hence E=5(n²−1)/16.

This proves a uniform cost for all two-port attachments to a doubly regular core, not just their first cycle count: after a zero-variance board, every possible two-port extension has the same strictly positive susceptibility to another fan move.
