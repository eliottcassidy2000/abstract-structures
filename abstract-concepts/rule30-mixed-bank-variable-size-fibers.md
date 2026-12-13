# A fixed marked bias fiber can price many bank sizes at once

- **Carrier:** mixed spatial parities on the pair-free eight-register Rule 30 bank.
- **Mark:** adjacent sums and the one hidden alternating coordinate x. Keep both the distance-derived minimum size and the actual size ceiling.
- **Move:** size Σ|x−r_i| cuts the availability interval into at most two feasible intervals. The low-size middle is forbidden even if both ends qualify.
- **Read:** price all permitted sizes with one pass through the bias marks, not one search per size. Sorted physical prices give convexity after each sign breakpoint.
- **Certificate:** for nonnegative prices, clip every register count to h by writing separation as two nonnegative cover inequalities. This bounds the needed size by 8h independently of stock.
- **Scope:** pure-phase interrogation, not arbitrary Rule 30 inversion.

[Proof and 3,000 checks](https://github.com/eliottcassidy2000/math/blob/2f9c2222ac7fb61943f53fed65ad577b38775180/research/rule30_pair_free_alternating_fibers_variable_size_20261213.md).
