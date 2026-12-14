# Count on the jump ledger, not across the whole launch range

**Carrier:** a finite weighted set of terminal-gap launches carried by the fixed right-edge absolute folds z↦|z−A|. Weights can count launches, select primes, or retain a finer input residue rail.

**Move:** store the K-step difference of the height histogram, with zero outside the nonnegative grid. A fold reflects the left jumps and translates the right jumps. Each old jump is used at most once; only up to K+1 boundary addresses are new. Thus m folds starting from an unweighted interval on one K-grid need at most 2+m(K+1) jump entries, independently of the trial cap length. At K=1 the bound is attained. A clipped sign fixed by a lower chart or a transparent half-centered fold also has a linear jump update.

**Read:** summing all jump rays up to the height threshold gives the exact number (or weight) of failing launches. At the prime prefix through 43, five of seven even candidates through 14 give height one; the other two have composite endpoints. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/91ab46601c528643929b9a96fc0c5d38b4957e34/research/fermat_gilbreath_right_edge_fold_histogram_sparse_jumps_20261214.md).

**Do not transfer:** this prices a supplied trial family and supplied drivers. It neither shows the immediate-next prime lies in the cap nor finds prime weights without a sieve. Compare [right-edge residue interval fibres](right-edge-chart-residue-interval-fibres.md): knowing possible heights is cheaper than counting their preimages, but both are separate from arithmetic occurrence.
