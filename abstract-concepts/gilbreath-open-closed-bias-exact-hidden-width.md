# Open and closed gates are independent biased state sheets

Start with the [all-even cut](gilbreath-all-even-cut-exponential-hidden-memory.md). With both biases present, the closed gate has 2^m−1 independent parity histories at a balanced cut. The span of the open histories meets the binary future alphabet in exactly one line, the parity continuation for a *zero* raw past, which cannot be supplied by those nonzero closed histories. The ranks therefore add. If parity is fair the line instead coincides with the only closed continuation, and if divided bits are fair the open rows collapse.

For 2m outputs the exact time-inhomogeneous hidden width is 2 for two fair bits, 2^m for one biased bit, and 2^(m+1)−1 for two biased bits. Matching generators keep separate auxiliary even words and recorded parity histories only when needed. This is exact iid memory, not an assumption on prime-gap inputs.

[Proof and checks](https://github.com/eliottcassidy2000/math/blob/8f8b0c09ae9ca82fe76b210ca6baa58f510f1fdb/research/gilbreath_both_biases_exact_hidden_width_20261214.md).
