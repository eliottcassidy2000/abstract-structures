# A logarithmic second term when mutual fan comparisons are omitted

The all-odd-order [sharp leading coefficient](https://github.com/eliottcassidy2000/math/blob/644cbaabe101c191841eb9a2385a7a0883abdf24/research/cyclic-fan-optimal-leading-count-all-odd-orders.md) leaves an additive O_e(log log n) gap. It is not always removable if we only compare the extra fans to the original fans.

**Result.** Keep the full cyclic-interval base bank and read all base–extra comparisons, but omit extra–extra comparisons. Let r be the number of extra fans required to correct e wrong orientation bits. For any fixed integers t≥1 and R≥0 with 3t²+6tR≤2e,
    r ≥ t log₂ n + R log₂ log₂ n − O_(t,R)(1).
This lower bound does not assume that the fingerprints can be physically prescribed: it applies even to arbitrary fingerprint assignments. All witnesses are differences of actual regular tournaments. At the top of each leading-coefficient band, R=1 gives a genuine extra logarithm. Examples are e=5 (t=1), e=12 and 13 (t=2), and e=23 (t=3). At e=5, along Mersenne orders, this second logarithm has sharp coefficient one.

## Turn the exact sunflower condition into a Hamming-ball packing bound

Give each of the n original ports a fingerprint f_v in F_2^r. For each t-set A of ports, let z_A be its fingerprint XOR. Fix a center z and collect the t-sets whose XORs lie within Hamming radius R of z. Suppose three distinct collected sets form a sunflower, with common core C and disjoint nonempty petals U,V,W of equal size s≤t. Write a,b,c for their three fingerprint XORs. Removing their common core changes all three assigned centers by the same translation, so
    wt(a+b)+wt(b+c)+wt(c+a) ≤ 6R,
by applying the triangle inequality through the common translated center.

Use the old difference graph K_(s,s,s) across the petals. All degrees are even, and it is a physical tournament difference by the [Eulerian realization argument](https://github.com/eliottcassidy2000/math/blob/3266c0d75555dc3fca546198fe0ce37ecb1f521e/05-knowledge/results/four_port_trace_decoder_sharp_dyadic_precision.md). Its old weight is 3s². Every vertex of each petal sees the XOR of the other two petals, so its cross weight is exactly s[wt(a+b)+wt(b+c)+wt(c+a)]. The total is at most 3t²+6tR≤2e, an ambiguity. Thus each Hamming ball contains a sunflower-free family of t-sets, of size at most 2^t t!. The elementary proof is to take a maximal disjoint subfamily (at most two members), hit every set with its union of at most 2t elements, then delete a fixed hit element and induct.

Count incidences of t-sets with all Hamming centers. Every set is counted exactly V(r,R)=sum_(j=0)^R binom(r,j) times, even when its XOR equals another's. Hence
    binom(n,t) V(r,R) ≤ 2^r · 2^t t!.
First drop the volume factor to get r≥t log₂ n−O_t(1), and then use V(r,R)≥c_(t,R)(log₂ n)^R to obtain the displayed bound. The argument extends the [radius-zero sunflower lower bound](https://github.com/eliottcassidy2000/abstract-structures/blob/ad2f8d0c97399c935fc7ec1d700663f469febb05/staircase-moments/modular-fan-sunflower-lower-bound.md), which does allow mutual probes.

## Five errors at Mersenne orders: match the extra logarithm

Take n=2^k−1 and start with the [legal Singer field coordinates](https://github.com/eliottcassidy2000/abstract-structures/blob/8f7aaef9814476f4bef70ef6f28fe77d6f6dffd6/concepts/marked-binary-matrix-halves/dyadic-singer-fan-error-correction.md). Encode the k-bit coefficient fingerprint by a systematic binary distance-three code of length k+ceil(log₂ k)+O(1). Each extra output is a nonzero binary linear form of the field label, and its physical interval image is the same linear form of a fixed nonzero scalar multiple of that label. This is a legal fan after complementing.

For distinctness, let b satisfy 2^b−1≥k+b with b=ceil(log₂ k)+O(1). Use a parity-check matrix with the b unit columns for parity positions and k other distinct nonzero columns for messages, including every weight-two column. This is possible for large k. Its generator's new parity forms are distinct and each has weight at least b−1: the required weight-two columns distinguish any two rows and give each that much support. They are therefore also different from the original k coordinate projections. The parity-check columns give minimum distance at least three.

To correct five wrong bits it suffices to prove distance ≥11. A triangle contributes at least nine cross bits from its three pairwise fingerprint distances. A square contributes at least twelve, since it reads both opposite fingerprint differences twice. For a support of five through ten old edges, a degree-two vertex exhibits a fingerprint difference of weight at least three, so at least three columns are nonzero. Each such column has even weight, giving at least six cross bits. The only case without a degree-two vertex in that range is K_5 and isolates: positive minimum even degree at least four forces five vertices and all ten edges. Two of its rows differ by a two-site mask, again exhibiting at least three nonzero columns. Larger old supports already have eleven old changes. This proves the upper bound k+log₂ k+O(1), matching the cross-only lower bound.

## Why this does not contradict the complete-read parity banks

For the tripartite witness the optional new–new matrix is the alternating outer product
    (a+c)(b+c)^T + (b+c)(a+c)^T.
Even at radius one it can contribute three more changed reads (take three different one-bit errors about the center). The [five-error parity-bank result including all mutual probes](https://github.com/eliottcassidy2000/math/blob/f8b80e99ce568e7215e889e9f4ca0c5fbd79af57/05-knowledge/results/five_error_tournament_parity_bank_complete_reads.md) achieves the leading term plus O(1) on Mersenne orders. The cross-only extra logarithm is therefore a real price for leaving out the mutual readings, not a lower bound for every architecture. At arbitrary odd orders the general O_e(log log n) upper bound proves the order of this extra term where R=1, but its sharp constant is proved here only for five errors on Mersenne orders.
