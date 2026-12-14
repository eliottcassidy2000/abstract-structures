# The exact surviving charge of one fold swap

Extend [the two-driver chronology identity](https://github.com/eliottcassidy2000/math/commit/e320b79e4bb49b6ab97c0fbc85934ae5eb0229e7) and [the marked fold ledger](gilbreath-endpoint-pulse-exact-debt.md). Propagate the two post-swap heights through the same suffix, but retain just their sorted endpoints and relative sign.

Put m=(x+y)/2 and d=|x−y|/2 for the current pair. A common fold F_b(z)=|z−b| transforms these coordinates by

    m' = max(d, |m−b|),      d' = min(d, |m−b|).

The signed difference after the fold is the old signed difference multiplied by sign(m−b) when |m−b|>=d and d>0. For a crossing with 0<|m−b|<d it has the same sign rule, but with magnitude 2|m−b|. If m=b the trajectories merge exactly. To verify, write the sorted inputs as m±d and fold each around b. The two new magnitudes are d+|m−b| and |d−|m−b||. The order of the output from the two named inputs is read by the sign of (m+d−b)^2−(m−d−b)^2=4d(m−b).

Thus the final half-defect is exactly the minimum of its starting value and all successive distances of the midpoint to the common driver, measured *before* that fold. As long as the half-defect is unchanged, the midpoint follows the scalar fold and the intervening drivers are outside the open two-height interval. For integer input and a unit-hot swap, a dangerous entrance creates d=1 and an integer midpoint. Such a unit of discrepancy either survives intact to the end, or vanishes at the first driver equal to the actual midpoint. Before that time the midpoint obeys its own ordinary fold orbit. The orientation at the end is the product of the comparison signs of that orbit.

For many swaps, telescope their signed discrepancies using the actual shared suffix at each swap. An exact terminal error can only arise from swaps whose midpoint survives this test, and opposite surviving signs cancel. This is a deterministic sharpening of charging every dangerous entrance. It does not give an arithmetic estimate on the relevant midpoints along prime diagonals.
