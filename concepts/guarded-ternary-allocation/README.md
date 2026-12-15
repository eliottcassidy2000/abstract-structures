# Guarded ternary allocation

## Operation

Record allocations in a Ferrers box, then use 00,01,10 with fixed separators for a Fibonacci guard.

## Scope and smallest useful check

The block mark is needed for inversion: an unmarked end parity can erase distinct carries. [Source](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b)

[Originating atlas entry](../../cards/kaczynski-observation-gluing-atlas.md).

## A guarded support has real integral carry channels

[Determinant-cover test lines](https://github.com/eliottcassidy2000/math/blob/54039b08648f29cd42ec19f12b914baaaed0b003/research/eight-plane-determinant-ferrers-guarded-carry-intersections.md) use actual norm-neutral root moves. For fixed port order, any nonadjacent subset of twelve root orbits gives a valid Zeckendorf address. The endpoint gives kᵢ mod 2 while the three marked pairings give 1+⌊kᵢ/2⌋+⌊kⱼ/2⌋. Two separated moves at the same port leave the endpoint untouched and add one to both incident pairings. The three pairings recover the unsummed per-port carries.

[Exact failure of bounded Fibonacci widths](https://github.com/eliottcassidy2000/math/blob/291e8ab4b5aefe516f586cdb951eac918d841245/research/zeckendorf-ferrers-dyadic-width-precision-carry-aliases.md): even the actual n and its Ferrers companion B modulo a fixed power of two, together with all endpoint bits, eventually miss the integral carry. In the twelve-site chart five bits per width suffice and four do not. Distinguish this from the one-seam stripe phase approximation and from a geometric claim beyond the twelve available roots.

- [Exact fixed sidecar](https://github.com/eliottcassidy2000/math/blob/8854717873e7020ff82e7be09f114ca0ab2304f1/research/ferrers-width-fibers-optimal-five-symbol-fixed-sidecar.md): when four dyadic bits of each Ferrers width and the three endpoint bits are known, the ambiguity graph forces five symbols in any fixed carry-only report. One weighted pair-reading mod 5 attains it; literal pair-digit probes need four bits. This differs from one report-dependent bit.
- [Graph guard and hereditary balance](https://github.com/eliottcassidy2000/math/blob/372b5e2302452fd86cab0cd68c2914bd5361da43/research/ferrers-sheet-balance-from-cycle-and-feedback-guards.md): the three nonzero relative moves give the same character sum −1, so an arbitrary conflict guard is balanced within one under every pinning iff it has no induced 3-divisible cycle. [Petersen](https://github.com/eliottcassidy2000/math/blob/90c2b42593a2df71b16a733bfb624a697dc3d1d4/research/petersen-guard-one-shot-and-hereditary-ferrers-balance.md) separates fixing today's report (two pins) from retaining that property under future pins (exactly 80 available three-pin repairs). This is a read-selection theorem in the marked test family, not a classification of actual prime gaps.

- [Optimal observed Petersen pin cost](https://github.com/eliottcassidy2000/math/blob/5de3d5066cad6c30d8363a32945e4357494cf20e/research/petersen-ferrers-optimally-adaptive-pin-cost.md): two imposed mixed pins can guarantee lasting repair, but observing hidden colors needs three in the worst case and 3795/1516 on average. The distinction matters before treating a repair witness as a decoder.
- [Degree-seven Moore upgrade](https://github.com/eliottcassidy2000/math/blob/bbe77d8f972fd6d8ec35c7c435b1c451f23fed6c/research/moore-seven-hoffman-singleton-ferrers-exact-six-pin-repair.md): the fifty-site Hoffman–Singleton guard needs six imposed pins; two moved pins leave 600 hexagons. The general closed-ball incidence law sharpens the distinction between total cycle mass and what a named move actually removes.

- [The 6,300 optimal Hoffman–Singleton banks have an omitted-label parametrization](https://github.com/eliottcassidy2000/math/blob/2f2870dfebb282b6a409571724a6677075da77f6/research/hoffman-singleton-6300-stars-as-omitted-matching-labels.md): the star hub and unused neighbor pair fix a K₆ round robin, and the seventh-looking physical choice is exactly one of six omitted matching labels. The labels carry the S₅ action on its Sylow-5 subgroups. This uses the certified finite star classification and distinguishes physical bank from aggregate shore counts.
