# Spectral union and phase normalization for full direction reads

**Objects.** A translation module, with a read that outputs a whole function of position for each direction. Assume the coefficient field admits an exact character decomposition and the read commutes with translation.

**Invariant.** A whole-direction read vanishes exactly when its row vanishes in every occupied frequency. Thus the global set of active directions is a union of supports of the component words, not a sum of their weights. Distinct minimum supports can impose holes immediately above the least weight. The statement fails for a read taken at just one position because characters can then cancel.

**Move.** For a fixed support, keep the frequencies that admit a word supported there. If those frequency vectors are independent, translate to normalize each nonzero coefficient phase independently, then check only their occupancy subsets. Keep the nonlinear pass separate: an identifying parity does not tell whether a local route is physically eligible.

**Worked example.** In the [binary affine-polar cover](https://github.com/eliottcassidy2000/math/blob/951677b95881e7f8ab77b82740e4bfd45a2ba49b/05-knowledge/results/binary-gap-parity-minimum-eight-directions-escape.md), the minimum support size is eight, nine is impossible, and 2,790 binary classes on the minimum supports reduce to 510 checks up to translation. Only the subsequent integer route census proves that all such covers permit at least 27 compatible matchings.
