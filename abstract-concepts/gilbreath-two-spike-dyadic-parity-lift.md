# Check parity lanes before lifting a two-defect tape

- **Carrier:** a one-sided clean four-color rail with two unit defects separated by 3·2^h.
- **Mark:** the rightmost defect determines a parity class; the other parity has one constant, not a free sequence.
- **Move:** split off that constant and halve the remaining tape. When all defects are on the retained parity, this is reversible at the level of clean-rail constraints.
- **Read:** gap three forces exactly two parity constants. Each doubling restores one independent constant. The resulting rails have period dividing 2^(h+1) from site zero.
- **Scope:** exact for this two-defect family. It gives examples reaching half the initial dyadic block, not a universal half-block period theorem or a statement about actual prime gaps.

[Proof and placement replay](https://github.com/eliottcassidy2000/math/blob/73530bd21fc73820633b38caf7348a5ed5208bc2/research/gilbreath_two_defects_three_dyadic_gap_exact_period_20261214.md). Compare [the residue-tree precision card](../concepts/residue-tree-precision/README.md): distinguishing a free lane from a constant lane is necessary to count states under repeated doubling.
