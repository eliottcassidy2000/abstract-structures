# Eleven deleted edges and six switches are the sharp local parity-only thresholds

**Local Moore packet model.** Use two named banks of linear five-blocks (any two blocks on a shore meet at most once). Compare binary boards preserving all packet degrees, with no 4-cycles either inside either board or through a shared anchor. A signed unit switch is a signed 2×2 rectangle. The endpoint difference must be legal; individual rectangle terms need not be executed as a path. Six is the least number of unit switches for a trade that is zero in full pooled parity but nonzero in full integer pooling. This is not a second Moore-57 equality layout.

This refines the [four-switch physical visibility and five-switch integer alias](https://github.com/eliottcassidy2000/math/blob/f6a2157f23683ac5ba0e1f17d2ca5ad3e07f1f24/research/gauss-moore57-four-switch-visibility-and-six-star-twelve-threshold.md). An aggregate report that actually agrees over the integers and a parity report that hides an integer difference have different first sizes. The [integer shared-part Erdős atlas](https://github.com/eliottcassidy2000/math/blob/edf2cf7620cdb1a5d5323b80016fabd4437e4d4d/05-knowledge/results/littlewood_erdos1033_600_prouhet_tarry_escott_shared_part_20261212.md) is a useful contrast: that transfer deliberately constructs genuine moment equalities, not aliases of a weaker read.

## At most ten deleted edges cannot give a genuinely parity-only alias

Five unit switches account for at most ten deleted edges. Each changed packet loses at least one (and gains equally many). If neither shore has ten changed packets, both have at most nine, and the [small physical parity classification](https://github.com/eliottcassidy2000/math/blob/4794901fa589ba1391f39260d63221c0c9bff6b3/research/moore57-parity-only-corner-trade-two-single-kernels.md) requires the double-C8 change: two 4×4 regions, each deleting eight edges. It is therefore too large.

Otherwise put the ten changed packets on the first shore. Each loses and gains exactly one edge. Let N and M be the two anchor incidence matrices restricted to changed packets, W the binary change matrix, and Y=W Mᵀ over F₂. Each row of Y is the sum of two distinct opposite block columns and is nonzero (the two transfer endpoints differ). The pooled parity condition says every column of Y lies in ker(N); the union of the support of that kernel must cover all ten first-shore packets.

The binary kernel on an at-most-ten block bank has minimum distance six and only even weights. Dimension at least three is impossible: in a three-dimensional subcode its seven nonzero words would have total weight at least 42, whereas each of at most ten occupied coordinates occurs in four words, giving at most 40. Thus the kernel dimension is one or two.

- **One-dimensional:** its generator has full support, because every row of Y is nonzero. All rows of Y are identical. Hence every transfer uses the same unordered opposite pair: different pairs cannot have the same two-block sum, since a binary dependence needs six columns. The old board partitions all ten first-shore packets between the two opposite packets; the new board swaps those parts. Each part consists of pairwise disjoint blocks by the four-cycle veto. The full-support kernel then says that these parts have exactly the same integer anchor support (no repeated anchors within either part). Consequently the integer pooled change is zero.
- **Two-dimensional:** the three nonzero words have even weights at least six, and total weight 20 since each occupied coordinate is used twice. Their weights are 6,6,8. The two six-word supports overlap in two places; their exclusive groups each have four packets. All rows of Y are constant within each such group (each coordinate has one fixed evaluation functional on the binary kernel). Either four-packet group belongs to a six-word support. Its four blocks are pairwise intersecting, since a six-block dependence is exactly the six K6 stars. But all four rows have the same unordered transfer endpoints, so at least two of the four old edges must go to the same opposite packet. Their blocks share an anchor, giving a 4-cycle. This case is impossible.

Thus even the stronger bound of **at most ten deleted edges**, independently of formal switch decompositions, excludes a genuinely parity-only alias.

## Six switches attain the bound on the switch count

Take the [six-star/twelve-packet Latin witness](https://github.com/eliottcassidy2000/math/blob/ca36acbb8b83c00e6f146dda70c310222e02b118/research/moore57-six-star-twelve-forces-paired-transfer-bundles.md) with nonzero integer pooled contrast. The six stars are paired. On each star pair, four opposite packets transfer, two in each direction. Match the two lost-at-first packets with the two lost-at-second packets and switch the two resulting 2×2 rectangles. The three bundles use exactly six unit switches in all (and delete twelve edges). It follows that parity-only and genuine integer aliases begin at different complexities, six and five, in this local model. The following construction closes the eleven-deletion boundary.

## The deletion threshold is exactly eleven: an 11×11 carrier from the Fano plane

Give each shore three singleton packets S_s for s∈{1,2,3} and eight packets D_(t,b) for t∈{4,5,6,7} and b∈F₂. The indices 1–7 are the nonzero vectors of F₂³ (addition is bitwise XOR). Give them the following 19 anchor blocks, listing packets containing the anchor:

- One anchor on all three S_s.
- For each s=1,2,3, each unordered pair {t,t+s} in the high coset {4,5,6,7}, and each b, one anchor on S_s, D_(t,b), D_(t+s,1−b). Use t<t+s to avoid duplicates.
- For each t one twin anchor on D_(t,0), D_(t,1); and for each b one bundle anchor on all four D_(t,b).

Every packet has five anchors, and every pair of packets meets **once**. Each anchor's type vectors sum to zero: the three types on a triple sum to zero, twins repeat their type, and a bundle is an affine plane. Thus each linear functional on the types gives a binary incidence-kernel vector.

Both old and new cross boards are permutations of the eleven packets. Old fixes every D_(t,b), while new swaps the twins of each type. Old and new act by the two opposite 3-cycles on the S_s. Let F(v) be the binary coverage difference of the row of type v. For a singleton type s it is the sum of the blocks of the other two singleton types. For a double type t it is the sum of its two twins. The singleton sums satisfy F(1)+F(2)+F(3)=0. For t,w in the high coset, t≠w and s=t+w, the relation F(t)+F(w)+F(s)=0 is the incidence kernel given by the unique functional which selects exactly t,w from that coset and the two non-s singleton types. It follows that F is linear on all types. Every anchor's type sum is zero, hence the pooled contrast vanishes modulo two.

In integer pooling it does not vanish: both incidence matrices have Gram 4I+J, hence are injective on the packet coefficients over Q. The 19×19 integer contrast has 36 entries +2, 36 entries −2, two +4 and two −4; all other entries are zero. Its integer L¹ distance is 160. It follows that the exact smallest local deletion count is eleven. The same witness takes six unit switches: four twin swaps and two transpositions on the singleton triangle, and the deletion lower bound precludes five. Thus the 11×11 carrier and the 6×12 Latin carrier optimize different features.

For a reproducible 45-cycle placement, number the anchors 0–18 in the order shown below, with packet labels 0,1,2 for the singletons followed by the twins in order. Use −1 for a vacant cycle position. Any two nonvacant slots within cyclic distance two have disjoint packet lists, so each packet's five anchor points remain separated by at least distance three. Neither support spacing nor a local cross-graph triangle or four-cycle veto excludes the witness.
```
anchors = [[0,1,2],[0,3,6],[0,4,5],[0,7,10],[0,8,9],[1,3,8],[1,4,7],[1,5,10],[1,6,9],[2,3,10],[2,4,9],[2,5,8],[2,6,7],[3,4],[5,6],[7,8],[9,10],[3,5,7,9],[4,6,8,10]]
old = [1,2,0,3,4,5,6,7,8,9,10]
new = [2,0,1,4,3,6,5,8,7,10,9]
cycle45 = [-1,-1,-1,-1,13,-1,3,-1,8,9,-1,-1,-1,11,6,1,-1,10,-1,15,-1,-1,-1,0,-1,14,-1,5,-1,-1,17,18,-1,-1,-1,12,-1,2,-1,-1,7,4,-1,-1,16]
```

Further necessary costs in any hypothetical embedding of this difference into full equality layouts with the named support fixed: each transfer is between blocks meeting at one anchor, so its two-packet grid coverage loses and gains eight labels per packet in each direction. That is at least 176 packet-to-grid edge changes per sign. Any grid cell sees at most one of the 11 marked packets of that sign, since their blocks pairwise meet; hence at least 88 cells per sign lose an old contact to a marked packet. The integer pooled contrast of L¹ size 160 forces at least 80 raw grid-edge changes (each affects at most two pooled entries by one), in an edge class disjoint from the typed contacts and the 22 cross changes. Thus any full realization would change at least 454 edges. These are necessary counts, not a full realization.
