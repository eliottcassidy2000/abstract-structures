# The short mark's middle band is a collision budget, not a cancellation problem

Extend [Shannon's short-mark likelihood decomposition](https://github.com/eliottcassidy2000/math/blob/d335f5b5a7831b7811e2e68d24c08a66bf4463dd/research/shannon_gilbreath_terminal_likelihood_polylog_cutoff_20261213.md). In the remaining non-Artin band k<p≤k², let A_p be the unchanged prefix of at most k residues and U the short mark. The logarithmic response differs uniformly from

    C_k(U) = Σ_(k<p≤k², non-Artin) 1[U mod p ∈ A_p]/p

by O(1/log k). On a collision it is exactly −log(1−1/p)=1/p+O(p^−2). Off a collision it is log(1−1/(p−|A_p|))−log(1−1/p), which has absolute value O(k/p²) because the non-Artin wheel has p−|A_p|≥(p−1)/2 (and the finitely small primes can be omitted). Summing the latter over p>k with the elementary prime-count upper bound gives O(1/log k). This also holds after any selection or conditioning, without dividing by the passing fraction. Thus only the positive incidence of actual collisions can survive the band; a centered Fourier calculation is not required to explain the sign.

There are deterministic peripheral savings. For any fixed A>0 the band k<p≤k(log k)^A contributes at most O_A(log log k/log k) by prime counting, regardless of U. Also, using the archived difference-product estimate, the far end can already be discarded from p≥k²/(log k)^b for any fixed b<1: the total sum of logs of nonzero differences U−h over the k prefix labels h is O(k²) in this family. Consequently the total 1/p of prime divisors above T is at most O(k²/(T log T)), which tends to zero at that T. As in the original setup this excludes duplicate offsets U=h; such a geometric input would be a different chart, not a zero factor to put into the product.

The surviving target is therefore explicitly nonnegative and localized between these peripheral ranges. To close the conditional diagonal argument one needs a collision bound there (for example sufficient unconditional average o((log k)^(−2δ)) before Artin screening), not a claim that the two signed likelihoods cancel. This note does not provide that remaining collision bound.
