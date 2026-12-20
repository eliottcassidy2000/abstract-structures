# Joint support of two independent quadratic seam bits

The [scalar quadratic seam enumerator](https://github.com/eliottcassidy2000/abstract-structures/blob/a65e33282c0070cb1c6886ad3c15d155d16ceac2/abstract-concepts/witt-composite-clock-quadratic-seam-enumerator.md) determines the smallest support of a two-bit correction only when the correction is allowed to use a single nonzero label. To force genuinely two-bit behavior, require its image to span F₂². The exact minima at four clocks are:

| Clock length | One-bit minimum | Spanning two-bit minimum | Ordered minimizing two-bit patches |
|---:|---:|---:|---:|
| 7 | 28 | 42 | 126 |
| 9 | 120 | 189 | 6 |
| 11 | 528 | 792 | 2790 |
| 15 | 7168 | 11488 | 810 |

All costs count edited quotient squares and use Boolean cap (m−1)+2. These are patches supported on the three named seams, not full or staged repairs.

## Count the three character biases together

For a scalar block in the earlier enumerator, let M be its coefficient space size, e.g. M=2^e on a reciprocal pair of degree-e factors. Relative to the zero block, an active coefficient multiplies the signed bias by ε·2^(−r/2), where (r,ε) is the rank and sign for one active block. To count two quadratic bits, use two coefficients a,b in that block. Their three character combinations have coefficients a,b,a+b. The activity counts are

    000: 1
    011,101,110: M−1 each
    111: (M−1)(M−2).

There are no other patterns. Multiply these triples of signed bias factors across blocks, starting each bias at 2^(m−1). For example the block lists (r,ε,M) at clocks 7, 9, 11, 15 are respectively [(6,+,8)], [(2,−,2),(6,−,8)], [(10,−,32)], [(2,−,2),(4,−,4),(8,+,16)].

Given the three resulting biases T_l for l∈F₂² nonzero and the seam constant c∈F₂², the punctured support is

    (3·2^(m−1)−Σ_l (−1)^(l·c) T_l)/4 − 1[c≠0].

Moreover l vanishes identically on that punctured seam iff its signed bias (−1)^(l·c)T_l equals 2^(m−1). Indeed a degree-two function cannot be supported only at the origin in dimension m−1≥6.

For the three seams independently select a block pattern and constants c₁,c₂,c₁+c₂. Sum their support costs with the product multiplicity. Reject a tuple if any nonzero character vanishes on all three seams. This small exact convolution gives the table. It illustrates why keeping only scalar support minima cannot price a pair of independent directions: at clock 9 the spanning correction needs 189, which is strictly larger than (3/2)·120. The common-bias check across the three characters is the missing datum.
