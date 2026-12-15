# Folded CRT spectra: keep axes jointly and count packet names

- **Object:** an integer multiset on a product of marked coordinate alphabets. A fold gives the joint histogram on some axes; one named report can contain several folds.
- **Operation:** for rank n, let k=1+floor(log2 n), capped by the dimension. For each k-set S, count report names with at least one fold keeping S jointly.
- **Exact loss:** the minimum of those counts is the Hamming distance on a full CRT period. An alternating box on S attains exactly that disagreement set. Cover every such S in at least 2e+s+1 independent names to correct e bad reports and s known erasures.
- **Smallest failure:** one packet holding both singleton histograms cannot see the diagonal-versus-off-diagonal swap of two points on two binary axes. The union of the named axes is not a joint histogram.
- **Transfer limit:** the same test works on a marked tournament tiling cube if the data really are histogram projections of an integer multiset. It is not a statement about unrooted classes, arbitrary spectrum observables or consecutive primes. A shorter window can remove the bad box.

[Pinned proof and nine replays](https://github.com/eliottcassidy2000/absolute-shtuka/blob/943b1f51ca171c22e41819b900fa64a31563f316/sources/folded-smith-packet-distance-by-coordinate-coverage.md).
