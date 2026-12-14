# For the joint edit chain, reset on a fixed packet is an exact interval test

The [log-free fair-copy coupling](https://github.com/eliottcassidy2000/math/blob/45c090b725e566bb45439409db99fbca96207199/research/gilbreath_fair_copy_log_free_gaussian_coupling_20261214.md) uses a sufficient three-column reset. For arbitrary observed columns (including actual prime signs) one can test reset of the boundary *without* assuming that event or any sampling law.

Write the message map as (T_i(d)=f_i+epsilon_ioperatorname{clip}(d,-c_i,c_i)), where (f_i=aH_{m next}), (c_i=b|J_i|), and (epsilon_i) is the coupling sign (choose either sign when (c_i=0)). Start (A_0=0,sigma_0=1), and set (A_i=f_i+epsilon_i A_{i-1}), (sigma_i=epsilon_isigma_{i-1}). In the transported frame (z_i=sigma_i(d_i-A_i)), step (i) is exactly projection onto
[
 I_i = [-sigma_{i-1}A_{i-1}-c_i, -sigma_{i-1}A_{i-1}+c_i].
]
This follows by translating the center and allowing the signed coordinate to reflect the symmetric clipping interval. The transported incoming variable starts at (z_0=d_0).

Projections to real intervals compose as the projection to their intersection whenever their intersection is nonempty. If the next interval is disjoint from the running intersection, the composite is constant (the endpoint of the next interval closest to that intersection), and subsequent steps cannot restore dependence. Touching at exactly one point also makes the composite constant. Thus erasure of an arbitrary real incoming message by the packet is **equivalent** to (max_iinf I_ige min_isup I_i). If the bounds have not crossed, the exact surviving width for an arbitrary incoming message is their difference. For a known bounded incoming interval, include it in the intersection test for erasure on that interval. For a reset location and output value, update the two endpoints by projection in chronological order and stop as soon as they coincide.

There is a marked two-edge version: a reset occurs iff two transported intervals (or one interval of zero width) witness crossed bounds. Put (alpha_i=-sigma_{i-1}A_{i-1}). For a pair i<j the condition is (|alpha_j-alpha_i|ge c_i+c_j). The difference (alpha_j-alpha_i) is the sum of intervening fields with the *same ordered coupling signs* (alpha_{k+1}-alpha_k=-sigma_k f_k). The earlier three-column event is just the nearest-neighbor case of this exact condition. Several moderate fields can erase the state when no single triple passes that sufficient test.

This concerns only the two-state joint parity-edit optimizer, not an erasure of orange heights in the original Gilbreath array. It gives a deterministic marker one can actually search for on an aligned prime tape, without presuming the fair-bit innovations or their Gaussian limit.
