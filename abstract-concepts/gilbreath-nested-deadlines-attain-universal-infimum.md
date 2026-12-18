# A single nested deadline bank attains the sharp infimum

[Hadamard's universal lower bound](https://github.com/eliottcassidy2000/math/blob/467d0590436db6c892ab01cc61e71750af3b9940/research/gilbreath-nested-deadlines-sharp-universal-competitive-ratio.md) is 3/[8(log 2)^3]. [Fixed nonlattice splits](https://github.com/eliottcassidy2000/abstract-structures/blob/a58000dba4352cdb76e1ba1fc50cfc28e0c6e817/abstract-concepts/gilbreath-deadline-nested-nonlattice-insertion.md) approach this bound but do not attain it. The following single nested sequence attains it. Grow gaps by splitting one largest gap at a time, using proportions p_j=1/2+1/(4√j) and q_j=1−p_j for the split from depth j−1 to depth j. Ties can be ordered arbitrarily. As the number of gaps tends to infinity, the ratio of its capacity deficit to the best same-budget deficit converges to 3/[8(log 2)^3].

## Thresholds and asymptotically uniform overshoot

Normalize the log interval to length 1 and let h=log 2. For a uniformly chosen location the successive minus-log gap increments Y_j take values −log p_j, −log q_j with respective probabilities p_j,q_j, independently: at every depth the proportions are the same in each parent. Write S_d=Σ_(j≤d)Y_j. Taylor expansion gives E(Y_j)−h=O(1/j), Var(Y_j)=O(1/j), and |Y_j−h|=O(j^(-1/2)) uniformly for both choices.

The phase S_d modulo h converges in law to uniform. For any nonzero integer k write ξ=2πk/h. The squared modulus of the jth characteristic factor is
```
  1 − 2 p_j q_j [1−cos(ξ log(p_j/q_j))].
```
For fixed k the subtracted term is bounded below by c_k/j for all large j, so the product vanishes. Trigonometric approximation gives the phase claim. This damping is cumulative even though the individual perturbations tend to zero.

For threshold T, split all intervals longer than exp(−T), and let O_T be the first overshoot at or above T on the random branch. Set r=floor(T/h), m=floor(r^(1/4)), d=r−m. The mean and variance bounds imply S_d−dh=O_P(log r), so with probability tending to one the threshold is between hm/2 and 2hm ahead of S_d. For the next 3m increments, all partial sums are within O(m/√r)=o(1) of their exactly dyadic counterparts. Thus, except when T−S_d is within o(1) of a multiple of h, the first-passage index equals the exactly dyadic first-passage index starting from S_d, and the overshoots differ by o(1). The exception has probability tending to zero by uniform phase convergence, uniformly over the rotation T mod h (use finitely many overlapping arcs of a given small length, then let the length decrease). The same argument treats exact ties. Consequently O_T converges in law to Uniform[0,h]. The overshoots are uniformly bounded because every q_j≥1/4.

## Capacity ratio, including partial batches

If threshold T leaves n_T gaps l_i, size bias gives exp(−T)n_T=E exp(O_T)→1/h and exp(2T)Σl_i³=E exp(−2O_T)→3/(8h). Multiplying gives n_T²Σl_i³→3/(8h³). Gaps exactly tied at a threshold have total length P(O_T=0)=o(1) by the continuous limit. Splitting any fraction of those tied gaps changes both rescaled factors by o(1), so the ratio converges at every budget. Finally W(d)=d/e−d³/(24e)+O(d⁵) turns this cubic-gap ratio into the capacity-deficit ratio, since the largest gap vanishes and the optimal n-gap menu uses equal log spacing. All steps concern the continuum nested deadline model, not the law of actual prime gaps.
