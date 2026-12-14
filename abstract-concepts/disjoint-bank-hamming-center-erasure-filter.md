# Disjoint-bank Hamming-center filter

**Aliases:** translated quartet filter; two-bank Pascal center; fixed-extension erasure radius.

**Carrier.** Binary inverse-zeta masks E from losing named Pascal lanes. A common star basis for r additional fixed queries marks a set U of buckets used an odd number of times, and retaining saturation requires d(U,E)≤r for every allowed E.

**Operation.** If two allowed toggle masks A,B have disjoint support, take all four translated toggles F, F+A, F+B, F+A+B. The worst distance is the sum of independent worst distances on A, B, and the distance on the leftover coordinates. For equal 16-sets it is 16 plus the two absolute deviations from weight 8 plus the leftover distance. Fixing leftover bits yields additive filters on each bank and then on pairs. A final full mask sweep is still needed.

**Preserves / forgets.** Exactly preserves the constraints of each translated quartet and provides an exhaustive split search for the Hamming center, not the legality of realizing U with actual new queries. On the 35-lane chart at 84,047, three losses have exact center radius 20, so any fixed insurance retaining the old chart needs at least 55 lanes. No wall conclusion. [Pinned proof and replay](https://github.com/eliottcassidy2000/math/blob/9e2bc0adbaaa15cdb0bfdc87cf12f7a7aa14ef4b/research/heraclitus_gilbreath_three_erasure_pascal_radius20_20261214.md).
