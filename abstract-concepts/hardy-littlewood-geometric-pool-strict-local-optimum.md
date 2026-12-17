# Retuned geometric twin pools are strict local optima at every finite width

[The retuned geometric design](https://github.com/eliottcassidy2000/abstract-structures/blob/9acf275e638bc5d190265a811e81311696425a25/abstract-concepts/hardy-littlewood-geometric-pool-with-exact-inverse-norm.md) attains the [sharp leading finite-width conditioning constant](https://github.com/eliottcassidy2000/math/blob/29372c26df636e915e9c5e65cc16bb0bc86621e1/research/hardy-littlewood-positive-pool-sharp-leading-excess.md). At width two the [golden-ratio design is exactly globally optimal](https://github.com/eliottcassidy2000/math/blob/bba36130907262a16826f601f6b64a01d8f65e00/research/hardy-littlewood-two-lag-golden-ratio-exact-optimum.md). For every finite width K≥2, the retuned geometric design is a **strict local minimum with a linear gap** in the absolute inverse coefficient sum. Global optimality at each K>2 is not claimed. The statement concerns only the analytic test.

Set N=K+1 and choose r in (0,1) so Σ_(j=1)^K r^j=1. Let t=r^N, so 2r=1+t. Put P₀=Σ_(j=1)^K (rz)^j and H₀=(1−rz)/(1−tz^N). Fold all Taylor coefficients modulo N (equivalently work on the N-th roots of unity); folding can only decrease their absolute sum. At H₀ it does not decrease it: the only two nonzero residue classes have opposite signs, + at 0 and − at 1.

Consider a real perturbation Δ of P₀ with Δ₀=0, degree ≤K and Δ(1)=0. Let B=(1−rz)^2Δ in the cyclic quotient modulo z^N−1, and denote its real coefficients by B_j. The first-order variation of the folded H is −B/(1−t)^2. Since ΣB_j=0, the directional derivative of the folded absolute sum, times (1−t)^2, is
`−B₀+B₁+sum_(j≥2)|B_j|=2[sum_(j≥2)(−B_j)_+ − B₀]`.

## The missing constant coefficient gives the sign

Let c_k denote the coefficient at residue k of the cyclic inverse (1−rz)^(-2), for 0≤k<N. Direct summation gives
`c_k=r^k[(k+1)/(1−t)+Nt/(1−t)^2]`.
These coefficients strictly decrease: the first step differs by t(1−N/2)/(1−t)<0, using 2r=1+t, and successive ratios decline with k. In particular c₀ is the strict maximum and c_(N−1) the strict minimum.

The condition Δ₀=0 reads Σ_j c_((-j) mod N) B_j=0. Subtract c_(N−1)ΣB_j=0 and divide by c₀−c_(N−1) to obtain
`B₀ = sum_(j≥2) λ_j(−B_j),       0<λ_j<1.`
Thus the directional derivative is strictly positive whenever there is a nonzero B_j for j≥2. If there is none, this last identity and ΣB_j=0 give B₀=B₁=0, hence Δ=0 because r<1 and the cyclic factor is invertible. Explicitly the derivative is at least 2 min_j min(λ_j,1−λ_j) Σ_(j≥2)|B_j|/(1−t)^2, a positive multiple of any norm of Δ at fixed K. The expansion of the folded inverse has uniform O(||Δ||²) error near P₀. Since the full absolute sum dominates its folded version and they agree at P₀, this proves the local minimum with a linear increase.

This extends the golden-ratio calculation via the missing coefficient constraint, not just by inspecting more numerical widths. Related mechanisms: [directed-window holonomy](https://github.com/eliottcassidy2000/math/blob/82a969567b4d71ef71f0c100e11e45d4ca60bf07/research/hardy-littlewood-directed-window-holonomy-tournament.md) tests a whole cycle, not any one edge; [Petersen’s sharp circuit budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/48b751a278f372960079d61bcc5a1da6c8cf07bd/abstract-concepts/petersen-closed-circuit-sharp-all-distances.md) use one binary relation to certify a puncture; [sparse guarded report alphabets](https://github.com/eliottcassidy2000/abstract-structures/blob/baa1e035cc4ec07684c55f47d2bfafaed70c4010/abstract-concepts/gilbreath-sparse-guard-bank-alphabet-tradeoff.md) exemplify compression by a quotient which is exact on a named family and lossy away from it. These are cross-topic proof structures, not a proof of prime cancellation.
