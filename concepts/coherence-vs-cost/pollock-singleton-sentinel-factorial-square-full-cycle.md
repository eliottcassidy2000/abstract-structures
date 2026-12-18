# Exactly twice a factorial square: full odd cycles with one Pollock sentinel

A closed formula explaining the [singleton-shore heptagon census](https://github.com/eliottcassidy2000/abstract-structures/blob/fa60b30431f4dfc80f6463bd57ec8b2f71aca370/abstract-concepts/majority-pair-return-spectra-and-heptagon-census.md), complementary to the [Ferrers layer clock](https://github.com/eliottcassidy2000/math/blob/90fdd6b81c5935a65ecc9837ee52bccb3ee467ee/research/weil-pollock-singleton-ferrers-clock-and-seven-trade-census.md). We count simple directed cycles, not all circulations of the same length.

Let the parts be labeled shores A and B and a singleton c. Assume no directed four-cycle. The old Ferrers rows are the outgoing neighborhoods R_a in B, nested under inclusion.

## All odd-cycle multiplicities

Fix a direction around c by specifying that the successor of c is in A. Put A+ = {a : c → a}, B− = {b : b → c} and T_a = R_a ∩ B−. The number of directed cycles of length 2k+1 in that direction is the sum, over ordered distinct a_1,...,a_k in A+, of

$$
|T_{a_k}| \prod_{i=1}^{k-1}|T_{a_i}\setminus T_{a_{i+1}}|.
$$

Add the analogous expression after interchanging A and B.

**Why all its old vertices have the indicated sentinel directions.** A cycle from c necessarily alternates after removing c, so write it c,a_1,b_1,...,a_k,b_k,c. Each b_i for i<k lies in R_(a_i) but not R_(a_(i+1)). Nesting gives strict successive inclusions, hence every a_i points to b_k. If any later a_i pointed to c, use some b in R_(a_1) \ R_(a_i) to obtain c → a_1 → b → a_i → c, a forbidden square. If any earlier b_i received an arc from c, then c → b_i → a_(i+1) → b_k → c would be a forbidden square. This proves the indicated direction at every used vertex.

**Why the product works.** For each i<k choose b_i from its indicated successive set difference, and choose b_k from the final row. If the product is nonzero, the restricted rows are strictly nested. The difference sets and the final set are disjoint, so each choice gives a simple cycle. Conversely all cycles arise this way and c fixes the starting point. Thus the longest simple cycle in each direction is determined by the number of distinct nonempty rows of the restricted matrix, not just the unmarked Ferrers shape.

## The factorial-square theorem

For shores of sizes (k,k,1), the number of labeled four-cycle-free orientations with a directed Hamilton cycle is exactly **2(k!)²**, for every k≥1. Every such orientation has exactly one directed Hamilton cycle. A full cycle uses all old vertices, so in its chosen direction c→A and B→c uniformly. The k old outgoing rows must be distinct, nonempty and nested inside a k-element set; their sizes are therefore k,k−1,...,1. Their decreasing order labels the A vertices, and the successive removed columns plus the last remaining column label the B vertices. These choices are independent permutations, with one choice of each of the two successor shores. Conversely each staircase and its uniform sentinel passes the four-cycle test and gives its unique full cycle. This gives 72 for the heptagon, by hand, and 1,152 for a full directed nine-cycle. A simple nine-cycle is not necessary for a nine-term trade, since triangles can repeat.

For a fixed uniform sentinel orientation c→A, B→c, the number with exactly h distinct nonempty rows on labeled shores of sizes a,b is
$$
(h!)^2 S(a+1,h+1) S(b+1,h+1),
$$
where S counts partitions into nonempty blocks. Add one dummy row to the optional empty row block, leaving h nonempty row-types in order. Add one dummy column to the optional unused column block, leaving h nonempty successive column differences in order. This explains the two Stirling factors. For h>0 the simple odd-cycle lengths are exactly 3,5,...,2h+1; for h=0 there is no directed cycle.

Direct all-orientation replay gives 152 four-cycle-free graphs with sizes (2,2,1), including 8 with a full cycle, and 5,000 with sizes (3,3,1), including 72 with a full cycle. The replay detects four-cycles by incomparable out-neighborhoods in the same part and counts closed Hamilton walks rooted at c.

Scope: a majority preference graph on local labeled magnitudes. To make the circulation comparison an arithmetic equivalence through a specified finite horizon, use [separated magnitudes](https://github.com/eliottcassidy2000/abstract-structures/blob/6b97aaf349b9f745fa129f66b35a717933484ddc/concepts/coherence-vs-cost/pollock-marked-sentinel-five-slot-ferrers-law.md). Neither count claims a positive-integer Pollock bound.
