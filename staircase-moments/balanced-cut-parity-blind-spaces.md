# Balanced cuts: the even frame erases the star sector; the odd frame keeps it

This extends the [regular fan variance](regular-fan-variance-doubly-regular.md) to an arbitrary symmetric pair reading, including triangle-membership counts on nonregular tournaments. Work over the reals. Let n≥4, give the edges of K_n weights w_ij, and observe F(s)=Σ_(i<j) w_ij s_i s_j for every sign vector with Σs_i=q. In the parity cases of interest, q=0 for even n and q=1 for odd n.

Decompose the weights orthogonally in the ordinary edge inner product:
```
w_ij = c + a_i+a_j + b_ij,
Σa_i=0,      Σ_(j≠i)b_ij=0 for all i.
```
One obtains c by averaging, and a_i by dividing the remaining row sum by n−2. The three pieces are a constant, a star term and a zero-row-sum term. The constant contributes c(q²−n)/2 (nonzero in the balanced cases). The star part contributes exactly q Σa_i s_i. So the very same star mode is erased when the two shores have equal size and carried as a linear boundary reading when one slot is left unmatched.

Let μ_j=E(s_1…s_j) on distinct indices under the uniform slice; extract it as [t^j](1+t)^((n+q)/2)(1−t)^((n−q)/2)/binom(n,j). Then
```
Var(F) = q²(1−μ₂) Σa_i² + (1−2μ₂+μ₄) Σ_(i<j)b_ij².
```
Proof: for the star part use Σa=0. For the second part the sum of b_e b_f over intersecting unordered pairs of edges is −Σ b², and over disjoint pairs it is (Σ b²)/2. Its mean is zero. The two terms are uncorrelated: in the cross moment E[s_i s_j s_k], the terms with k=i or j have expected sign q/n and the others share a common three-index expectation. Both weighted sums vanish by the zero rows and Σa=0.

For even n this gives exactly n−1 invisible dimensions, the stars with sum-zero coefficients. The centered harmonic weight has positive multiplier n(n−2)/[(n−1)(n−3)]. For odd n it gives no invisible dimension: the mean determines c, the two positive variance coefficients detect the other two components. They are (n+1)/n in star-coordinate norm and (n²−1)/[n(n−2)] in the zero-row-sum norm. In the full edge norm the star coefficient is smaller by another factor n−2, so the odd frame retains the star sector, but with an order-1/n sensitivity. This contrasts exact visibility with the leading asymptotic readout.

There is a low-cost repair if the even balanced bank is already fixed: use n−1 near-balanced marked probes with q=2 to recover a after subtracting the constant and zero-row-sum readings. The sign vectors span after projecting away constants: any i,j can be swapped between the shores, giving the differences e_i−e_j. Since the missing space has dimension n−1, this many additional scalar linear probes are necessary. For n=4 the q=2 slice is still sufficient.

**Contestable geometry made exact.** On a regular tournament, triangle-pair weights have constant row sums, so there is no star piece and the odd-fan variance specializes to the previous formula. For arbitrary pair weights, this proves a genuine odd/even contrast that remains even when the cut sizes become arbitrarily close in relative terms. It concerns labeled pair probes, not an assertion that distinct tournaments realize every missing star vector.
