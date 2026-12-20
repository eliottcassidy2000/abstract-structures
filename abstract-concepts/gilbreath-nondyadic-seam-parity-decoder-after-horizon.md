# A seam parity decoder after the isolated integer readout horizon

[Gauss's isolated-read horizon](https://github.com/eliottcassidy2000/math/blob/3f9f1c49d3c5adaf4489ef552b1c28e9136fa3de/research/gauss-gilbreath-nondyadic-block-seam-readout-horizon.md) gives exact original seam heights up to the next power of two at least the block width, using cones that contain only the named seam. After that, row parity admits a different and sharp decoder even when absolute magnitudes are no longer identifiable.

Take a finite integer tape made of constant blocks of known boundaries, apply one absolute-difference fold, and let Z be the parity word of length L in that first row. Z is zero outside the marked seams. Observe depth t=Q+1 in the original tape, where Q is a positive power of two and Q<L. Modulo two every absolute difference is adjacent XOR, so the observations are exactly

    Y_i = Z_i XOR Z_(i+Q),     0 ≤ i < L−Q.

On each residue lane modulo Q the observations are the edges of a path. Any nonseam on the lane is a known zero, and then all seam bits on that lane are recovered by propagating the named differences. A lane entirely made of seams has one bit of ambiguity: toggling the whole lane leaves all observations unchanged. Different lanes can toggle independently. Consequently the exact nullity for arbitrary known seam positions is the number of fully marked lanes. One can read only a rooted forest of edges from the observed row: for each maximal consecutive seam run in a lane containing a zero, attach the seam run to an available zero and read one edge per seam. For an all-seam lane use once any external seam bit and read the remaining edges. This is the binary measurement budget; it does not claim integer reconstruction from these reads.

## Uniform non-dyadic widths

Take n blocks of width b that is not a power of two, with seam positions kb−1 (1≤k<n) and L=nb−1. Since b cannot divide Q, each output cell has at most one seam endpoint. A seam whose index has a Q-shifted partner in range is therefore read by one actual row cell. Let m=floor(Q/b). The invisible indices satisfy n−m ≤ k ≤ m: equivalently kb−1 has neither partner. For Q<L we have m≤n−1, so the number of invisible bits is exactly max(0,2m−n+1). Thus every seam is recovered iff n>2m.

In particular let Q be the next power of two above b. At the first depth after Gauss's isolated integer horizon, m=1: **three blocks suffice for one observed bit per seam**, while **two blocks lose the entire jump**, even over the integers. For two blocks, the single Pascal impulse has only its two endpoint positions at the extra Q folds, both outside the observed row. For later non-dyadic times t, use the next power Q above or equal to t−1, and XOR-fold the observed parity word Q−(t−1) more times; the same decoder then gives a sufficient joint-recovery test provided Q<L. This latter step is not a one-cell read claim.

Even at the first late depth a binary read is all one can universally claim. Three width-3 blocks with coarse heights (1,2,3) or (1,4,5) have different seam heights (1,1) and (3,1), yet both output the identical integer row (0,1,1,0) at depth 5. Thus the parity decoder is not a hidden magnitude inverse. Direct startup tests over non-dyadic b≤110 checked 9,732 individual seam impulses and agreed with the visibility formula.

## Archive links

- [Tournament coefficient spectra](https://github.com/eliottcassidy2000/math/blob/77b787c64b86587f0727b0a020d62f2e087137c5/04-computation/c2_spectrum_sharing.py) explicitly distinguish an observed invariant from the isomorphism class carrying it; parity likewise survives where magnitude becomes unidentifiable.
- [Cubic-graph composition](https://github.com/eliottcassidy2000/math/blob/1e11f50c5c6ae8ec924da13c50053dddac44a6b4/04-computation/graphs_as_numbers_s116k.py) tests which operation preserves cubic degree; the analogue of its named joins here is the actual connected residue lane, not an arbitrary overlap between cones.
- [Rational shadows of a heat-kernel computation](https://github.com/eliottcassidy2000/math/blob/1402defccec269f7f45f9ecc2e0116076ad39573/04-computation/ghosts_rational_s91d.py) motivate tracking exactly which discrete observable survives a change of operation. Here the invariant is exact by the XOR identity, not a numerical spectral inference.
