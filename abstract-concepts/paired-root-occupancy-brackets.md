# Paired integer roots bracket unvisited states

**Dictionary.** Count multiple visits to each state. Binomial moments count tuples of visits, not states; the zero atom counts holes. An interpolation polynomial with adjacent integer root pairs has no sign changes on the integer support. One leftover root gives the odd-order lower certificate; the even-order majorant uses the same two-site terminal skip. The matching probability law comes from fixing its last atom and triangular binomial inversion.

**Preserves:** the first d moments exactly. **Forgets:** ordering, first-visit times, and any number of later arrivals. The next opposite-parity moment can escape at arbitrarily high occupancy; an actual maximum occupancy K prices that escape sharply at a cost proportional to 1/K. A largest occupancy measured in one prefix is not a uniform cap.

**Use:** [even-order upper half and finite Q replay](https://github.com/eliottcassidy2000/math/blob/aa68367ed3c72f3112a28c57488651e4f7a807b6/research/erdos422_hofstadter_q_sharp_upper_moment_certificates_20261214.md); [odd lower half](https://github.com/eliottcassidy2000/math/commit/f4b3bce33393e4a461a602b86f05c49c27264f13). For controlling arrivals rather than snapshot occupancy, see [stopped parent drift](gauss-stopped-parent-drift-sparse-jump-cost.md). Erdős #422 remains open.
