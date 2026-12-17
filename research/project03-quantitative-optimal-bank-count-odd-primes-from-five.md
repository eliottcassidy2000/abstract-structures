# Counting all shortest one-error physical banks for q≥5

Combine the [four missing cells and exact size theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/cf42063bd0a4e2719f8c3298b2fe28103b660fcf/research/project03-one-error-all-binary-depths-and-four-unreadable-cells.md) with the [laminar enumeration on the ternary register](https://github.com/eliottcassidy2000/abstract-structures/blob/780fd506b1012c10dc36044844e630ff223ad8ff/research/project03-ternary-one-error-optimum-complete-bank-classification.md). For modulus 2^k q, q≥5 odd prime, put b=q+1, m=2^(k−2), and g=3m. Let `P_b=(b)_6/8`, and `A_m` be the count of laminar banks with m−1 masks that distinguish m panel leaves (A_1=1; with B_1=1, A_(2h)=2A_hB_h and B_(2h)=B_h²+2A_hB_h).

* For **k≥3**, the number of minimum-count banks at the sharp height is exactly
```
P_b · A_m³ · 2^[g(b−1)−4].
```
* For **k=2**, the sharp-height count is
```
[P_b+(b−2)_4/4] · 2^[3(b−1)−4].
```
* At unrestricted coefficient height the count at every k≥2 is `P_b·A_m³·2^[g(b−1)]`. In particular, at k≥3 **exactly one sixteenth** of all minimum-count physical banks attain the sharp height. At k=2 the fraction is `(1+1/binom(b,2))/16`. Banks are counted with their physical labels, not modulo symmetry.

## Equality architecture and the four finite-height factors

In the [laminar lower bound](https://github.com/eliottcassidy2000/abstract-structures/blob/cf42063bd0a4e2719f8c3298b2fe28103b660fcf/research/project03-one-error-all-binary-depths-and-four-unreadable-cells.md), a bank at the minimum spends exactly the formal bill, with no extra unit. The equality analysis of the ternary case therefore applies before the protector is needed: all pure leaves and columns, exactly m−1 pure ancestors per branch, two omitted top-by-column probes in each branch, and opposite child choices in each panel across the two omissions. There is one mixed cell per panel and column. A branch exposes one child at either omitted column, so the six omission columns must all be distinct. There are `(b)_6/(2!)³=P_b` ways to choose three named unordered pairs, and the pure ancestors contribute A_m³. At k=2 the same equality structure follows from the [depth-two panel bound](https://github.com/eliottcassidy2000/abstract-structures/blob/584090591e603c6c7b249289bd53f232f587eccb/research/project03-one-error-mod-four-times-odd-prime-sharp-height-and-budget.md).

For each fully readable panel the two omitted columns have two possible complementary assignments; the other b−2 columns give two choices each. This is 2^(b−1). A single missing cell halves that panel's possibilities: it removes one orientation if in an omitted column, or one independent choice otherwise. At k≥3 all four missing cells are in distinct panels (the two signed diagonal cells have distinct parents once n/2≥4). Every omission schedule remains feasible, and all four half-factors multiply.

At k=2 the axial missing cells still lie in separate panels, but the two diagonal misses lie in the same panel, in the +1 and −1 columns, on opposite children. When those two columns are the odd branch's omission pair they fix just one complementary orientation, a half-factor, not a quarter. Otherwise they constrain independent choices and give a quarter-factor. Precisely `(b−2)_4/4` schedules choose that odd omission pair: choose the other two named unordered pairs disjointly. This yields the extra term and explains its disappearance at the next dyadic depth.

This count distinguishes physical choices from observation signatures, as in the [marked visibility atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md). It also keeps separate the [signed endpoint overlap](https://github.com/eliottcassidy2000/math/blob/e518e2d3695a0e7a28d5a9e6c66d6a6e14f8a660/research/lonely-runner-fixed-sixteenth-physical-primitive-bank-no-unit-minor.md) and the [paired directional constraints](https://github.com/eliottcassidy2000/abstract-structures/blob/1447c5e08a930ceefb4fd4aeadaf2473d3274b52/research/project03-ternary-optimal-branch-omission-palettes.md): two unavailable cells need not cost two bits when their assignments share one complement condition. This is a finite physical-bank theorem, not a claim about the projective palette of a specific rotation.
