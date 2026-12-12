# Explicit constants for the four-port regular-extension defect

This strengthens the bounds in the [four-port flux formula](https://github.com/eliottcassidy2000/math/blob/10683bac0d444bc1b0a7c55f5d0995b6daac35d2/05-knowledge/results/hadamard_four_port_full_defect_sharp_correction_20261212.md). Use its normalization: on a doubly regular old tournament S of order n, minimize the squared directed-triangle pair defect E over regular four-vertex extensions. The following estimates are uniform in S:
```
(sqrt(2/(3π))−o(1)) n^(3/2)
 ≤ 11n²/24−E_min(n,S)
 ≤ (sqrt(5)/3+o(1)) n^(3/2).
```
The constants are approximately 0.46066 and 0.74536. They do not identify an exact second-order limit.

## Lower bound on the gain: use both available fans

Keep the three support sizes k₁,k₂,k₃ within O(1) of n/3, the first two even and the third odd. Use the same legal four-tip board as the source, with the three upper skew coefficients of D₀ equal to (1,2,0) and signed totals (0,0,1). Partition the old ports uniformly into shores I,J,K of these sizes. Pair I uniformly, and give each pair independently opposed signs to make the fan x₁. Put y=Sx₁. For each J and K let x₂ and x₃ be the signs maximizing their dot product with y, subject to respective totals zero and one. They are independently constrained, and the source flux term is then −x₂ᵗy−2x₃ᵗy. There is no x₂–x₃ term.

For clarity, here is the uniform random-fan calculation. Conditional on one or two specified test vertices belonging to a non-I shore, the paired list in I is obtained by taking the first k₁ entries of a uniform permutation of the other M=n−O(1) indices and pairing adjacent entries. Write z_a for the vector of the specified rows of S at index a. Conditional on the pairing, the corresponding vector of y is a sum of independent signs times z_a−z_b. Its covariance is the sum of the rank-one matrices (z_a−z_b)(z_a−z_b)ᵗ. The expected covariance is k₁ times the empirical covariance of the z_a multiplied by M/(M−1). By row sums zero and SSᵗ=nI−J_allones, the empirical covariance is I+O(1/n), in this fixed dimension, uniformly even after the one or two exclusions. Each covariance entry changes by a bounded amount under a transposition of the list; revealing a uniform permutation one position at a time gives a variance O(n) by the bounded Doob differences (couple two possible next entries by their transposition). Hence covariance divided by n tends in probability to I/3.

For a fixed linear combination of the rows, multiply the conditional characteristic functions cos(t(z_a−z_b)/√n). Since individual coefficients are bounded, log cos u=−u²/2+O(u⁴) and the total error is O(1/n). Averaging proves joint convergence to one or two independent N(0,1/3) variables. The estimates are uniform in the row choices and S. The bounded normalized second moments allow absolute first moments to converge too. In particular E|y_j|/√n→sqrt(2/(3π)), and the expected product of the signs of two distinct tested rows in the same shore tends to 0 (the limiting law has no mass on the axes).

On each shore the sign of y is initially the unconstrained maximizer. Its signed total has second moment o(n²) by the previous two-row test. Balance it to the required total by changing at most half the absolute discrepancy plus one signs. The expected number changed is o(n). The loss in dot product is at most 2√(number changed)·||y|| by Cauchy–Schwarz, and ||y||²=nk₁ exactly. Thus balancing costs o(n^(3/2)) in expectation. The mean value of x₂ᵗy+2x₃ᵗy is therefore
```
(k₂+2k₃)√n · (sqrt(2/(3π))+o(1))
  = (sqrt(2/(3π))+o(1)) n^(3/2).
```
Choose a realization at least this good. Since Σ k_i²=n²/3+O(1), the flux formula proves the lower bound on the gain.

## Upper bound on the gain: the four-port board has a bounded skew budget

In a minimizer, Σ(k_i−n/3)²=O(n^(3/2)): the flux is uniformly O(n^(3/2)) and a balanced legal construction attains the leading value. Thus k_i/n→1/3. Normalize the three disjoint fan columns to unit length and compress S/√n to them. This is a real 3×3 skew matrix of operator norm at most one. Its three upper-triangle entries have squared sum at most one (the operator norm of such a skew matrix is the Euclidean norm of that triple). Undoing the normalization, the flux is bounded in magnitude by (1/3+o(1)) n^(3/2) times the norm of the three upper-triangle coefficients of D₀.

In the source's orthonormal tip basis (1/2,V/2), the D block has skew coordinates x and D₀. Thus the squared norm of that coefficient triple plus ||x||² is 6, since D has twelve unit off-diagonal entries. The vector x is a nonzero integer vector: D1 has four odd coordinates, and D1=Vx. Consequently the coefficient norm is at most √5. Combining this with Σ k_i²≥n²/3 and the uniform O(n) remainder gives the upper bound.

The useful structural distinction is quantitative: geometry of the compressed skew form bounds the best possible gain, while the random-fan limit and the exact signed-total corrections produce a legal gluing with a controlled gain. Neither argument replaces the integral, marked constraints by an unconstrained continuous optimization.
