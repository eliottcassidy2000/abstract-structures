# Every full permutation repair chart from four labels up has uniform edit parity

Let vertices be the permutations of n labels. Connect two permutations when they differ by a transposition `(i,j)`, and mark that edge by e_i+e_j in F₂ⁿ. For a uniform spanning tree the XOR of all marks is exactly uniform on the even-sum subspace for every n≥4. At n=3, the trivial signed tree count is 81 and each of the three nontrivial even-space coefficients before normalization is −3, so four is the sharp threshold (n=2 also nonuniform).

## Proof by signed Kirchhoff and branching

For a cut A|B of the labels with a=|A| and b=|B|, the forest Fourier sign changes exactly the transpositions across the cut. Let L_j be the unweighted full transposition Laplacian on j labels, acting on the regular representation, or on the relevant subgroup. The signed Laplacian is

`2(L_a+L_b)−L_n`.

The normalized reduced determinant is the Fourier coefficient of the parity ledger. An extra zero eigenvector, beyond constants, kills that coefficient. Recall the standard content formula: the central transposition sum acts on a Specht module by the sum of the contents of its Young diagram. Thus on the standard representation L_j acts by j, on (n−2,2) by 2(n−1), and on (n−2,1,1) by 2n.

- If a,b≥2, use the exterior square of the n-label standard representation, i.e. (n−2,1,1). The standard representation restricted to S_a×S_b contains the direct sum of the two standard subrepresentations. Its exterior square therefore contains their tensor product. On that tensor product L_a+L_b=a+b=n, exactly half the global scalar.
- If a=1 swap sides if needed, and use (n−2,2), which exists from n=4. Its restriction to S_{n−1} contains the standard (n−2,1), by deleting the last cell of its second row. There L_{n−1}=n−1, again half the global scalar.

Each nontrivial cut has vanished after identifying complementary cuts. Fourier inversion proves uniformity on exactly 2^(n−1) masks.

At n=3 the full transposition chart is K₃,₃. For a singleton cut, direct reduced determinant with two negative swap labels and one positive gives −3 (all positive gives 81). Therefore the zero mask has probability 2/9, and each weight-two mask has probability 7/27. At n=2 the only mask realized by a tree is the nonzero one.

This generalizes the full 24-state factor in the [Gilbreath edit ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/a5be4c8f803d0e22aed2f27171619606730dfe38/abstract-concepts/gilbreath-optimal-fence-exact-joint-edit-parity.md). It uses branching for named swaps as in the [Young-mark analysis](https://github.com/eliottcassidy2000/math/blob/b5a24992cb7701c148bca1ae6a65ac26ac161b4b/research/shannon-gilbreath-full-permutation-fence-tree-young-marks.md), but needs all cuts rather than one fixed charging order. The restricted chart need not be uniform. This is a tree statement, not a claim about actual prime adjacency.
