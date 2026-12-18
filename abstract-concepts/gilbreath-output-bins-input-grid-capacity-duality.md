# Binning the deadline output and restricting the input grid have identical capacity

The [sharp log-grid menu](gilbreath-deadline-log-spacing-sharp-monge.md) concerns an optimally chosen prior on a restricted set of deadlines. [Euler's output compression](https://github.com/eliottcassidy2000/math/blob/7950b51b143483a14bbac97cb564f79259378c62/research/gilbreath-deadline-output-uniform-prior-compression.md) and [Hadamard's single-bin exact loss](https://github.com/eliottcassidy2000/math/blob/2a1a3643eb71d0a2ece91352b45447d94b0b4fe5/research/gilbreath-output-compression-exact-single-bin-minimax.md) instead concern how much an arbitrary prior can lose. Here is the exact bridge, including a penalty detecting off-grid inputs.

Take an input mass q in [q_1,q_m], draw Y uniformly on [0,q], and observe only the bin J cut at fixed q_1<...<q_m, including [0,q_1]. Write P_q for this discrete law. If a<q<b are adjacent cuts, then **P_q=(1-p)P_a+pP_b**, where
```
tau = (b-a)/b,     p = ((q-a)/q)/tau.
```
The terminal bin has probability p tau and all earlier bins have their endpoint probabilities scaled by the same factor; later bins are zero. Thus randomized rounding in reciprocal mass, not in mass or log mass, simulates every off-grid input. The endpoint-only rows are exactly the finite nested channel. At endpoints the bin read is also sufficient for the unbinned output, because the conditional law inside every accepted bin is uniform. Consequently the capacity of the binned-output channel with *all* continuous inputs equals the capacity of the unbinned-output channel with only the grid inputs. The unique optimal prior for the binned-output channel is supported on the grid, with the finite nested channel's positive optimal weights.

For a quantitative certificate let Q* be the optimal output distribution of the endpoint channel and Q the output distribution under any input prior pi. Every endpoint row has divergence C_grid to Q*. Affinity in reciprocal mass and the mixture identity give exactly
```
 C_grid - I_pi(q;J)
   = KL(Q || Q*) + E_pi[ h_2(p tau) - p h_2(tau) ],
```
where h_2 is binary entropy in nats and the bracket is zero at grid points. In fact the bracket is the information gained by learning which endpoint was selected by the rounding: the terminal bin is the only witness because both endpoint rows have the same law conditional on an earlier bin. Equivalently average the endpoint divergences to Q* and subtract the weighted divergences to their mixture. The bracket is strictly positive for 0<p<1, so no off-grid prior can achieve capacity; with grid support Q=Q* fixes the prior by the invertible triangular endpoint channel. Also h_2(p tau)-p h_2(tau)≥p tau log(1/p) by concavity of −(1−z)log(1−z). For instance, in bins of width parameter tau≥eta, prior mass at p in [alpha,1−alpha] has a strictly positive linear cost per unit mass, at least eta times the smaller of the two endpoint values of p log(1/p) on that p-interval.

Thus output binning has exactly the same **quadratic optimized capacity deficit** as input restriction on a log grid, even though it may lose **linear information under a fixed prior**. The optimizing prior itself changes and in fact must land on the named cuts. No estimate on actual prime gaps or on the true prime suffix law follows.
