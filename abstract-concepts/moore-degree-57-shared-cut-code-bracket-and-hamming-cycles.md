# The degree-57 pooled-cut benchmark and integrable Hamming cycles

Extend the [pentagon and Petersen fixed-cut benchmarks](https://github.com/eliottcassidy2000/math/blob/ca9cfcb702ba24ac6b946fed9a830feec6f42d28/research/moore-shared-edge-free-cut-decoder-hamming-seven.md). The input is zero or two distinct marked edges, and a fixed cut query measures the XOR of the marks crossing its shore. One report may be wrong. The signatures of individual edges in a successful bank must have pairwise binary distance at least three: this is exactly the condition that any two-mark response is at distance at least three from zero.

## Conditional degree-57 benchmark: 22 through 28 cuts

A hypothetical degree-57 diameter-two Moore graph has 3,250 vertices and 92,625 edges. The plain sphere count only rules out 20 cuts. The coding bound is stronger: a 21-bit code of distance three extends by its parity bit to a 22-bit code of distance four, and [Agrell–Vardy–Zeger, section III](https://publications.lib.chalmers.se/records/fulltext/14987/local_14987.pdf#page=2) bound A(22,4) by 87,378. Hence 21 cuts cannot work, even without the requirement that the edge signatures come from vertex labels.

For the upper bound, assign 23-bit vertex labels greedily. Give the first 24 vertices zero and the unit basis; even in the complete graph these labels give distinct edge sums. At a later vertex v, avoid all used labels, and for each earlier neighbor u and each old edge signature s, forbid the value label(u) XOR s. Distinct labels of earlier neighbors already prevent two new edges at v from colliding with each other. The number forbidden is at most 3,249 + 57·92,625 = 5,282,874 < 2²³. Thus edge XORs remain injective. Encode the vertex labels via a systematic shortened binary Hamming [28,23,≥3] code, which preserves endpoint XOR. Explicitly choose the five unit columns of a parity-check matrix for the parity positions, and the first 23 in integer order among the remaining nonzero 5-bit columns for data. The five parity forms are distinct and have weights 13,13,12,12,12, hence distinct from the data forms. Since the labels include zero and the basis, they give distinct physical cuts, not repeated syntactic names for one cut.

This construction uses only size and maximum degree. The lower and upper bounds say nothing about whether the Moore graph exists. The unclosed point is finding short signature codes that integrate around every actual cycle: the edge XOR must vanish on each cycle, not merely on the total edge set.

## Exact infinite degree-two series

For r≥3 put n=2^r−1 and k=n−r. Both simple cycles C_(2^k) and C_(2^k−1) take exactly n cuts. Use all words of the binary [n,k,3] Hamming code or all nonzero words, respectively. Their XOR is zero because each nonzero coordinate form is 1 at 2^(k−1) words. This makes the words integrable as consecutive edge signatures by telescoping around a cycle, in any order. The distinct nonzero coordinate forms yield distinct nonempty cuts: coincident cuts or an empty cut would give coincident or zero coordinate columns on all these codewords. At n−1 cuts the sphere bound fails since n(2^k−1)>2^(n−1) for r≥3.

One extra small case in both forms: shorten the [7,4,3] Hamming code to a [6,3,≥3] code (restrict one coordinate to zero and delete it). Its full eight words and seven nonzero words give six cuts on C₈ and C₇ respectively; five cuts fail the same sphere bound. The six nonzero distinct forms follow from the parity slice used in the linked K₄ proof.

There is no substitution here of pooled cuts for literal modular multiplication-table reads.
