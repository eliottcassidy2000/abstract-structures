# Marked exchange versus the scalar pigeonhole principle

**Reuse when:** a proposed compression argument preserves a path total, histogram, or apex, but its lower bound assumes it preserves named endpoint states.

- **Raw cardinality:** exact records require enough distinct codes for the named states.
- **Cut rank:** in a linear wire model the rank across a fixed cut is at most the product of its wire dimensions. Two registers with N labels each require cut rank N² for exact exchange. Replacing this operator by a scalar total may reduce the target rank all the way to one.
- **Robust cost:** ordinary rank and rank after cutting the tensor are different invariants. Changing the exchange by one ordinary rank-one matrix can lower its shore-cut rank to N(N−1)/2, exactly. Use [the proof and its finite checks](https://github.com/eliottcassidy2000/math/blob/4d17b90e0da9eefd69abe0b36f345db7df608044/research/cauchy-tate-exchange-marked-seam-rank-one-sharp.md) as a test case for any error model.
- **Geometric cost:** the [Tate-for-divisors preprint's proposed exchange obstruction](https://github.com/openai/math/blob/main/preprints/The-Tate-conjecture-for-divisors-in-positive-characteristic-December-19-2026/build/main.tex#L1243-L1349) additionally prices placement and uses its own error/closure argument. Do not replace it with the exact rank lower bound.

Existing examples: [a single named nine-clock contrast](https://github.com/eliottcassidy2000/math/blob/d33831aa30a8306a47051bcbba5065e7ed59f362/research/k4-toothpick-chan-pak-and-signed-partner-read.md), [four-tag partner observer](https://github.com/eliottcassidy2000/math/blob/d33831aa30a8306a47051bcbba5065e7ed59f362/research/gauss-four-tag-excursion-exact-optimal-partner-observer.md), and [recovering parity rather than the whole Gilbreath tensor](https://github.com/eliottcassidy2000/math/blob/e1b5d24a26db9e42bbb85230e5f5f00388f518c1/research/shannon-gilbreath-three-shadow-target-rank-all-depths.md).

**Proof obligation before using this on a conjecture:** specify the decoded target, prove the conjectural failure produces the purported cheap encoder, and check that the cost and error metrics really fall under the chosen lower bound. An exact gadget by itself supplies none of those transfer steps.
