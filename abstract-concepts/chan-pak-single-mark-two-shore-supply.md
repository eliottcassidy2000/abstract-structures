# Two-shore count supply after quotienting a single marked tournament

- **Carrier:** any tournament with a marked vertex whose deletion is transitive. Strip forced singleton ends and retain the root-contact word starting in 0 and ending in 1.
- **Operation:** split a spanning path at its mark. The two extreme contacts control the binary weight of the open interval; reverse-complement is passing to the converse.
- **Preserved:** after normalizing by the dyadic height, disjoint prefix/suffix registers couple to independent uniform variables on [1,2]. The count is their product divided by 4, to error O(2^(-k/2)) in interval probabilities.
- **What the quotient loses:** reverse-complement halves supply, but even aside from that, different orbits collide in the integer count. Modularity or even perfect distinguishability of the registers does not guarantee placement of a target count.
- **Exact obstruction:** two adjacent size-rungs are the only ones that fit a fixed dyadic height shell. Their log densities cancel phase and supply at most ln(2) of the odd targets, with O(sqrt(height)) error uniformly on subintervals. The coefficient is an upper bound, not an equality for attained counts.
- **Transfer test:** allow a second mark or a nontransitive deletion. Identify which new seam contribution changes the support and which merely multiplies the old count; do not infer prime or sevenfold coverage from removal of this one obstruction.

[Proof, limits, direct DP checks, and exact census](https://github.com/eliottcassidy2000/math/blob/100d596e6d69e4078c3216a154f75d2ad130417c/research/fermat-chan-pak-single-mark-two-shore-log-two-barrier.md).
