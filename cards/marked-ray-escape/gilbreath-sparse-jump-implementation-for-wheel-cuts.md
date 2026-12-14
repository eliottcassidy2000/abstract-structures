# Use jumps, not lattice occupancy, for wheel-cut decoding

For each height residue, encode its multiplicity by the jump list of a step function on the residue's arithmetic progression. A proper fold adds at most two seam jumps in each source residue, then translates or reflects, and merges lists in each destination. Thus a fixed wheel q and m folds have O(qm) stored jumps, despite arbitrary numeric trial interval and height. A cut query costs O(q(m+1)^2) operations and retains all multiplicities; a min/max summary misses real holes. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/3b0874313d991a8783dfdef69c2ab84e73b96ca9/research/gilbreath_sparse_jump_wheel_fold_inverse_decoder_20261214.md).

This makes the wheel-rank oracle constructive. In the actual pair the first unpaid candidates are at half-gaps 3 and 9 respectively under the zero-ones reserve. Only the second has an earlier paid prime at half-gap 3. The arithmetic guarantee remains open.
