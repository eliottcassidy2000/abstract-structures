# Clean-run Newton grades: see which ceiling bits survive a depth cut

**Carrier.** A line, or a ring cut at an intermediate site, with integer heights capped at M. Keep the labels of the maximal runs of {0,M}; the other heights are strictly between them. The cap mask is a direct sum over runs, not the full integer array.

**Move and exact invariant.** Take adjacent absolute differences. On a clean run, use the left-edge Newton bits. At depth t the remaining coordinate list begins at grade t, so a run of length L transmits (L−t)_+ bits. A cone with an intermediate ancestor cannot attain M; this is exact for the specified ceiling. The global rank drop counts the runs longer than t.

**Worked comparison.** At cap three, two clean runs of lengths 3 and 2 give ranks 5,3,1,0. An intermediate site of height 1 or 2 has the same effect on these ranks, but may launch different height-two marks. Compare the [cap-two layer colour ledger](gilbreath-disjoint-input-tiles-coloured-ports-and-odd-wedge.md) and [marked wall contact inverse](gilbreath-four-vertex-all-width-contact-inverse.md): there are separate losses from forgetting physical addresses, discarding a height grade, and ignoring an integer source below the old maximum.

**Random benchmark.** With iid clean tags of probability a and fair clean bits, in the window n a^(t+1)→λ the maximum marks come in Poisson clusters with rate (1−a)λ/(2−a) and positive-geometric sizes. The extra factor 1/(2−a) is exact XOR loss, not a prime model.

**Failure and next test.** At cap three, after every old-maximum grade is erased, the old filter says nothing about height two. Keep the [cap-three odd/even injection ledger](https://github.com/eliottcassidy2000/math/commit/69272d5715a0c92eb8736e2c361fe0e4206fc2ca) or the uncapped integer restart for that question. A pure ring needs cyclic rather than open Newton coordinates. See [proof, archive comparisons and replay](https://github.com/eliottcassidy2000/math/blob/f63a68d113a001e2a96c21fda7b75aded32ed8a6/research/gilbreath-top-cap-newton-barcode-and-random-clusters.md).
