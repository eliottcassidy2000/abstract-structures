# Guarded ternary allocation

## Operation

Record allocations in a Ferrers box, then use 00,01,10 with fixed separators for a Fibonacci guard.

## Scope and smallest useful check

The block mark is needed for inversion: an unmarked end parity can erase distinct carries. [Source](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b)

[Originating atlas entry](../../cards/kaczynski-observation-gluing-atlas.md).

## A guarded support has real integral carry channels

[Determinant-cover test lines](https://github.com/eliottcassidy2000/math/blob/54039b08648f29cd42ec19f12b914baaaed0b003/research/eight-plane-determinant-ferrers-guarded-carry-intersections.md) use actual norm-neutral root moves. For fixed port order, any nonadjacent subset of twelve root orbits gives a valid Zeckendorf address. The endpoint gives kᵢ mod 2 while the three marked pairings give 1+⌊kᵢ/2⌋+⌊kⱼ/2⌋. Two separated moves at the same port leave the endpoint untouched and add one to both incident pairings. The three pairings recover the unsummed per-port carries.

[Exact failure of bounded Fibonacci widths](https://github.com/eliottcassidy2000/math/blob/291e8ab4b5aefe516f586cdb951eac918d841245/research/zeckendorf-ferrers-dyadic-width-precision-carry-aliases.md): even the actual n and its Ferrers companion B modulo a fixed power of two, together with all endpoint bits, eventually miss the integral carry. In the twelve-site chart five bits per width suffice and four do not. Distinguish this from the one-seam stripe phase approximation and from a geometric claim beyond the twelve available roots.
