# Spare marks, shell imbalances, and reversible swaps

Read [the AMM/Hamming-shell card](exchangeable-apex-rejection-hamming-shells.md), [coherence vs. cost](../concepts/coherence-vs-cost/README.md), and [Hadamard's exchangeable shell coordinates](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-3417-exchangeable-krawtchouk-shell-inversion-and-radial-high-minor-converse.md).

**Operation.** A pair that swaps an apex outcome but keeps the total Hamming weight is fair conditional on any exchangeable law. The sharp full-access capacity in a layer is twice its smaller output class. Local moves require an actual matching, not just its two class counts. One spare turns full XOR into an adjacent-rank match: recursively split the Boolean cube into symmetric chains and move one bit between the spare and its matched original position. AND also needs only one spare to accept, but is limited by its rare positive output.

**Transfer.** With r ignored marks, the XOR rejection probability is a mean absolute normalized Krawtchouk coefficient of the total-weight distribution. At fixed nonfair bias it tends to |1−2p|^r; at fair bias it is asymptotic to E|He_r(Z)| n^(−r/2). This uses the same shell invariant as the signed-minor audit, not the labeled minor data. It prices an unconstrained rejection procedure; it neither meets the original AMM deadline nor inspects actual prime-derived state distributions.

[Proof and 1,235 checks](https://github.com/eliottcassidy2000/math/blob/ce273bb741f393a34de07cfe353c78bb44333e23/research/ramanujan_lucas_fair_rejection_spare_marks_krawtchouk_20261213.md).
