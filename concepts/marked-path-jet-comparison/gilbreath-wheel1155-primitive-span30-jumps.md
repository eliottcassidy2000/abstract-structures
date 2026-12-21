# Wheel 1155: the next primitive jumps are at spans 21 and 28

Extend [Euler's primitive replay](https://github.com/eliottcassidy2000/math/blob/0eec8b59bb2e5df627209244b2d7135d30fec5e0/research/euler-gilbreath-wheel1155-primitive-span18-pricing.md) in the same 527→622 frame of half-span 625, fourth-row observation, half-gaps at most five, and the same marked endpoints. The local cutoff is a half-span constraint, not a bound on raw gap count. Both the primitive-only and all-group DAGs give exactly these values and every length in the listed intervals, with no gaps.

| Local cutoff | Maximum product | All maximizing lengths | One factor multiset |
|---|---:|---|---|
| 18–20 | 84,934,656 | 173–211 | 16 binary, 4 ternary, 2 quaternary |
| 21–27 | 150,994,944 | 173–208 | 16 binary, 2 ternary, 4 quaternary |
| 28–30 | 226,492,416 | 173–204 | 15 binary, 3 ternary, 4 quaternary |

At cutoff 21 the two new four-way factors in one maximizing path lie at offsets 235–256 and 340–361 (again 105 apart). Both have observation `001111` and raw gap words `335424,353424,515424,533424`. The product grows by 16/9. At cutoff 28 one maximizing path retains those two factors and uses the three-way piece at offsets 492–520, label `11002011`, raw words `15433354,15433534,33451534`; the product grows by 3/2. No primitive of local span 19–30 has more than four alternatives.

| Primitive span | Count | Factor values |
|---:|---:|---|
|19|0|none|
|20|2|3|
|21|5|4|
|22|11|2,3|
|23|10|2|
|24|0|none|
|25|11|2,3|
|26–27|0|none|
|28|2|3|
|29|0|none|
|30|20|2|

## Why primitive splitting is exact in this compiler

A group contains *all* local words of the same emitted label with the same start and end state. A shared interior seam fixes elapsed span, label index and marked state. Every local prefix can concatenate with every local suffix at that seam; conversely every group word splits uniquely. This makes the cardinality a product, not just a lower bound. When a factor splits again, that additional seam lifts to the whole group by concatenating any other factors. Hence between consecutive common seams each factor is primitive or a singleton. Singleton words are sequences of ordinary moves. Every piece has span at most the original cutoff and the same total label length is recovered. This proves equality of the two DAGs for every cutoff, without requiring the finite census.

## Reproduction

In the linked replay, remove its assertion block and change both recursion limits from 18 to 30. Parameterize its function `run(K, GROUPS=P)`, where `G` is populated from `GROUPS` instead of `P`. Compare `run(K)` with `run(K,groups)` for every K=18,...,30. A maximizing path's factor multiset can be recovered by saving the previous state, span, and move on every strict product improvement (one tied path is enough for a witness; retain the original OR of length bitsets for all lengths). The calculation uses exact integer products. The wheel permits composites and omitted points; it is not an assertion about consecutive primes.
