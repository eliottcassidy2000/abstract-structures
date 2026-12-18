# One short run: an exact central repunit correction

The [reset model](https://github.com/eliottcassidy2000/math/blob/f203c4cd3cb7d67c06cb23e6ae8cbbf821a9c63d/research/hardy-binary-repunit-carry-resets-run-anticoncentration.md) gives a central count limit when all runs grow. A single short run can make the count rise, but its effect has a closed formula. Let a be a nonconstant cyclic binary residue of length L with r one-runs, r zero-runs and one marked run of length u. As all other run lengths grow, the fraction of reset masks giving total weight L tends to

    C_r(u)=f_r(0)+2^(−u)[f_(r−1)(u)−f_r(u)],

where f_r is the law of a sum of r independent G−G' variables and P(G=k)=2^(−k−1). Use f_0=δ_0. The finite-L error in the normalized central count is bounded by Σ_(unmarked runs i) 2^(−ℓ_i). In particular among limiting patterns with r≥2 and exactly one bounded run, the largest possible normalized count is **7/36**, attained at r=2,u=1. This is separated from the one-run limit 1/3; multiple bounded runs are not classified.

## Short run changes the next boundary condition

Independent fair reset decisions determine a unique cyclic carry path except for the all-keep mask. Its two constant carry paths are both excluded at the central weight for a nonconstant residue, so counting central masks is exact. Choose sign so the marked run's excess carry contribution has positive sign. If every unmarked run has a reset, the marked run starts at the opposite target and its next run has the following two possibilities. If the marked run resets at j<u, the combined discrepancy of these two runs is j−G', where G' is the first-reset waiting time in the next run. If the marked run does not reset, its discrepancy is u, and its next run starts already at its own target, so the latter contributes zero. Every remaining run starts at its opposite target and contributes an independent waiting time with alternating sign. Attach fresh independent coins beyond each finite run; the idealized discrepancy differs from the true one only if some unmarked run has no reset. Conditioning the ideal marked waiting time G on G≥u uses the memoryless law G=u+new G. Replacing the entire ideal pair u+G−G' by u on that event of probability 2^(-u) proves the formula; the remaining background discrepancy has the symmetric law f_(r−1).

## Maximization in this family

The Fourier symbol for one signed pair is φ(t)=(5−4cos t)^(-1). Thus f_r(0) decreases with r, and |f_(r−1)(u)−f_r(u)|≤f_(r−1)(0)−f_r(0) because φ^(r−1)(1−φ)≥0. For r≥3 and u≥1 this yields C_r(u)≤(5/27+11/81)/2=13/81. For r=2, direct convolution gives f_1(u)=2^(-u)/3, f_2(u)=2^(-u)(3u+5)/27 for u≥0. Therefore C_2(u)=5/27+(4−3u)/(27·4^u), with the unique maximum at u=1, equal to 7/36. For r=1 the formula is (1−4^(-u))/3. The possibility of a positive correction at r=2,u=1 matters: simply treating every bounded run as an additional smoothing step would have the wrong sign.

A separate exact finite transfer enumeration over all 131,038 nonconstant residues at lengths 2–16 finds central maxima floor(2^L/3) at every length in that interval, attained by a single run with nearly equal shores. This is finite evidence, not an upper bound for every length and run profile. All of these are integer carry results with no primality condition.
