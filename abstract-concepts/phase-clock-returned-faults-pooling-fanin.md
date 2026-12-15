# Phase clock: pooling vs. named-read fault costs

Trusted parity marginals leave 480 coordinates. One returned error costs exactly 489 global XOR frames, 508 block-local XOR frames, or 572 fixed single-cell frames. If the data are kept as systematic singleton frames, the nine optimal extra repairs need maximum fan-in 237. This is not a raw-fault bound. [Proof](https://github.com/eliottcassidy2000/math/blob/22d18b317c218662c45ad45d84064e18ed60e8ee/research/selfridge_fermat_crt_clock_pooled_exact_and_fanin_20261215.md).


[Exact systematic fan-in frontier](https://github.com/eliottcassidy2000/math/blob/4672a9a387af1d20133b86491d2e6faa8a3c17ff/research/selfridge_crt_clock_systematic_fanin_frontier_20261215.md): with any number of repair rows, at distance three take the lightest available check columns and balance the partial weight layer. With 480 fixed singleton data frames, a tenth repair drops the fan-in from 237 to 182 for one returned error. For one error plus one erasure, an eleventh repair drops the optimum from 238 to 189, by counting the excluded triples of selected four-columns. Raw faults are still outside this model.
