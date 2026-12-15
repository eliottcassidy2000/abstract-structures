# Longest-block support preservation is a unit test

For the parity of disjoint binary AND blocks, the natural divided digit has scale 2^c where c is the longest block length. A lift which vanishes **exactly** wherever the leading parity is zero exists iff c≥1+Σ(k_i−1) over all shorter blocks (keep one longest block out of the sum).

To prove necessity, sum over the odd-order nonzero field scalings of the longest block. A support-preserving lift still exists after this operation if it existed before, and it now has two values along that block. Their difference is an odd-augmentation unit in the shorter 2-adic character ring. Partial Walsh coefficients and division by this unit force the shorter parity at scale 2^c to be integral. One Walsh frequency touching all shorter blocks then sees the exact required divisibility. The converse uses the integer difference of the longest indicator and shorter parity.

[Many-block cutoff proof](https://github.com/eliottcassidy2000/math/blob/72e6a19f80882194270f23d70bbd49640522a2cc/research/scalar-character-many-and-blocks-zero-spill-criterion.md). [Three unequal blocks](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5bd9e3e09827c8936511d7272fcbda1096185914) also price the positive spill, which this shortcut does not. Treat scalar support as separate from forward digit visibility or the Lean projective endpoint.
