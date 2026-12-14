# The equality trie for opposite-block parity damage

The [opposite-block Pascal support bound](gilbreath-prime-opposite-block-pascal-support.md) counts odd cells, not repairs. Equality is more rigid than the number alone: process cell addresses from their least significant bit upward. A 1 bit of the row depth makes every occupied branch split; a 0 bit lets each occupied branch choose exactly one child. After the highest bit of the depth there is one defect per occupied residue. The key induction is that a minimum support is also inclusion-minimal among supports divisible to the required order, even when the proper subset could have higher multiplicity.

This classifies binary transition words, not prime realizability. A prime replay finds four-defect minima at depth six, with one full parity class modulo eight; the smallest of 57 sampled depth-seven corridors has 12 defects rather than the theoretical eight.

[Proof and consecutive-prime replay](https://github.com/eliottcassidy2000/math/blob/1b7b62cb5ba5610d2abe8c2418865cdb3ff172bf/research/gilbreath-opposite-block-minimum-odd-cell-support-classification.md).
