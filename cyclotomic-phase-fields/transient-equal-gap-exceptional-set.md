# Equal-gap transience leaves a full-dimensional exceptional set

Use the equal-gap digit model of the [fixed-depth spacing and recurrence discussion](https://github.com/eliottcassidy2000/math/blob/1714e8af06636f59aa6b5a96a77a1106af7a3df8/05-knowledge/results/higher_orbit_heat_equal_gap_spacing_and_gaussian_maximum.md#on-one-infinite-digit-address-the-recurrence-threshold-is-five-orbits). There are r disjoint, equally sized nonempty marked bands of residues modulo p−1. Equal-positive means that the visits to each of the r bands have the same positive count. There are two distinct size measures on a growing address.

## 1. In transient ranks, the last hit has a second threshold

Count time in nonneutral hits. Let u_n be the probability that the difference walk is at zero after n hits (u_0=1), and U=Σ u_n. For r≥4, U is finite. Let B be the last return time, with B=0 allowed. The exact probability mass function is

    Pr(B=n)=u_n/U.

Indeed the label at the n-th hit may be one of r choices, but by permutation symmetry each has the same probability of no subsequent return. That probability is 1/U by the renewal identity. In particular this formula uses the unrestricted return kernel, not the first-hit kernel.

Write c=(p+1)/(p−1) and D=c^(r−1)r^(2−r), the determinant of the band-hit walk's asymptotic covariance (the matrix is c(I+J)/r). The [lattice local limit](./equal-gap-recurrence-threshold.md) is u_n ~ r (2πn)^(-(r−1)/2)/sqrt(D) on multiples of r only. Summing on this progression cancels the factor r, so

    Pr(B>N) ~ 2 / ((r−3) U (2π)^((r−1)/2) sqrt(D)) · N^(-(r−3)/2).

In particular B is finite almost surely for every transient rank, but E[B] is infinite for r=4,5 and finite for r≥6. More generally E[B^s] is finite exactly when 0<s<(r−3)/2. The same moment threshold holds for the raw digit depth of the last nonneutral return: lower bound by B; for an upper tail bound use the band-hit tail at a sufficiently small fixed linear fraction of the raw depth, plus the exponentially small chance it takes longer than that depth to record that many hits. Neutral plateaus after the final return have an exponential upper tail in the same sandwich. 

## 2. Addresses returning forever have full Hausdorff dimension

In the ordinary base-p address space, the set E of infinitely many equal-positive depths has Hausdorff dimension 1, even for r≥4 where its uniform measure is zero.

For large fixed L, impose independently at successive L-digit blocks that their own increments count each band equally and positively. Keep the entering residue marked. The full-step chain has all transition entries at least 1/p and stationary law uniform; its return local limit is uniform over the finitely many possible entering residues. For clarity, the full-step increments are the same simplex steps as at band-hit time, plus the zero step if there are neutral residues. Its asymptotic covariance is the band-hit covariance multiplied by the stationary marked fraction, since the centered increments have lag factor 1/p. The Fourier argument of the band-hit local limit applies verbatim with this added zero step (which removes the periodicity when present). If no neutral residues exist, choose L divisible by r. Removing all-neutral paths costs at most exponentially many as a fraction of the full bank. Each allowed prefix at a block boundary therefore admits at least M_L=floor(C p^L L^{−(r−1)/2}) allowed blocks for some C>0 uniform over initial residues.

Select exactly M_L such blocks at each step and give them equal conditional mass. Every cylinder of length kL then has mass at most M_L^{−k}, yielding dimension at least log(M_L)/(L log p). In the real base-p interval a length-p^{−kL} interval intersects at most two such cylinder interiors; ambiguity at endpoints does not change the dimension bound. Let L grow to obtain dimension 1. The balance test is at the block boundaries; no arbitrary suffix completion or Euclidean spacing estimate is needed.

Thus the same recurrence filter can be almost surely transient, have a last encounter with infinite mean, and still have a full-dimensional set of exceptional addresses. None of this says that every equal-gap state is the minimizer outside the four-orbit model.