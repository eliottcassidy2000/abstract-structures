# Affine deletion kernels and compound rank

**Exact criterion:** For each conflict pair, form the sets of compacted words; the kernel of the fixed linear encoder must avoid every cross difference. For a single output bit, disjoint nonempty sets are forced to be singletons, giving repeated columns. More bits allow an output to be stable only on the pairs not already separated. Finite prefix search admits an exact completion mask for each candidate kernel.

**Compound lower bound:** Rank r with t unknown bit flips forces all clean cross differences to have basis weight ≥2t+1. At r=2t+1, only one difference is possible in a basis made from input columns, so some scalar affine functional solves pure deletion. If pure deletion forbids a single affine bit, the compound rank is at least 2t+2.

**Finite case:** on the 58-label fixed seven-cell Gilbreath suffix chart, two affine outputs take exactly four raw reads for two compacted deletions and seven for three. The two-deletion-plus-flip rank lower bound is four; no matching upper bound asserted. This does not protect the full prime history.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/5f5e88656ca9efcaac6d658e88376f327b40f86c/research/gilbreath_compacted_deletion_two_affine_bits_exact_taps_20261214.md)
