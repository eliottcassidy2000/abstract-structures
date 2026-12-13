# Cancellation as a stopping distribution on Pascal bridges

**Intake.** Start with the [perpendicular nonnegative cancellation ledger](https://github.com/eliottcassidy2000/math/commit/1afcf8fb1024dde0c53705d13e1d00bf196eabfa) and [the central-strip subsequence](https://github.com/eliottcassidy2000/math/commit/59fe9108393c664eb7aed6f3bb445db4b79f70dd). A mass location is not a forward orange trajectory.

Fix target (t,j), wall w at column zero, and all-addition mass B=Σ_s binom(j,s)w_(t+s)>0. Give each inverse Pascal path from the target to the wall probability w_(t+s)/B, where t+s is its endpoint time. Thus the endpoint S has exactly the weighted binomial law. Read a sampled path in reverse, from wall to target. Independently upon arriving at any cell (v,k+1), keep it alive with probability
```
x_(v,k+1) / [x_(v,k)+x_(v+1,k)]
```
if the denominator is positive; its value on denominator zero does not matter.

**Exact coupling.** The mass of paths first killed when arriving at (t+u,k+1) is exactly the cancellation-ledger charge there, divided by B. Surviving all the way has probability x_(t,j)/B. Indeed the surviving prefix weight at any cell equals its actual height, inductively: combine the two possible parent prefix weights and multiply by the retention ratio. The killed prefix weight is exactly the parent sum minus the actual height, i.e. 2b_(v,k)x_(v+1,k). Each killed prefix has binom(j−1−k,u) unrestricted suffixes reaching the fixed target. This constructs a coupling using the actual signs and heights, not independent hypothetical comparisons.

**Time transport.** Let U be the comparison time offset at killing and set U=S on survival. Pointwise 0≤S−U≤k+1 when killed at column k+1 because each of the first k+1 steps decreases time by at most one. If H_j is a uniform height bound in the window, the probability of being killed at a column with k≥K is ≤2H_j·2^(j−K)/B by the ledger weights. Summing the smaller of this bound and 1 gives
```
E|S−U| ≤ log₂(2^j·2H_j/B) + O(1).
```
Thus the cancellation time law, after recording the negligible survivor mass separately, inherits the wall's weighted binomial pulse profile at scales large compared with that logarithm. It need not inherit an unweighted Gaussian profile: the input wall weights have not disappeared.

**For consecutive primes.** Along the central-pulse subsequence j=2s from the preceding strip theorem, B is at least a constant times 2^j/√j. The [Baker–Harman–Pintz gap bound](https://doi.org/10.1112/plms/83.3.532), together with p_n=O(n log n) and max-height monotonicity, gives H_j=O((j log j)^0.525). So the mean offset in the coupling is at most 1.025 log₂j+O(log log j); conditioning on death changes the comparison by a negligible amount since x_(t,j)/B is exponentially small. Moreover for any ε>0, almost all the cancellation lies in k<(1.025+ε)log₂j and |u−j/2|≤√((0.5125+ε)j log j)+1: insert the same height bound into the horizontal geometric tail and vertical Hoeffding tail of the strip theorem. These conclusions are on that subsequence, not assertions of a wall that is eventually binary or of a forward orange-free wedge.
