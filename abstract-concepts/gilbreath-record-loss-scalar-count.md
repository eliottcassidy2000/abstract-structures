# One exact record-loss update counts a cap-three wall fibre

The [interval inverse](gilbreath-binary-wall-record-zero-intervals.md) for a prescribed binary wall adds a window [L,t] only when the current zero age L is a new record. If a valid prefix fails this new window, its preceding input L−1 must be marked. All prior constraints ending at or after L−1 are then satisfied, and the earlier ones are exactly the prefix through L−2.

- **Count:** double the preceding count each new row and subtract the count at row L−2 only at a new zero record. Linear arithmetic operations; it retains the position of the earlier prefix.
- **Extrema:** with the first one fixed, the only-one wall gives the smallest fibre (avoid long unmarked runs); any wall without a later zero record allows every hidden bit.
- **Benchmark:** for iid uniform original heights 0–3, the probability of a binary infinite wall lies strictly between 0.2072140105 and 0.2072142043. The finite counts use the recursion; the tail uses aligned wall parity plus an all-unmarked first-failure window.
- **Scope:** a top-input benchmark, not an iid driver law or a prime forecast. See [the terminal-mark rigidity at other caps](https://github.com/eliottcassidy2000/math/commit/3e9ca1b7017162d8a5b80983e44a0135e43da76b) and [cap-two cube fibres](https://github.com/eliottcassidy2000/math/commit/14cde3f65cd176d4515efad9c869fddb61d84dd9) for distinct inverse regimes.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/45bac72be2bebd4609d77bbffa1b30f640a92088/research/gilbreath-cap-three-record-count-and-uniform-wall-law.md).
