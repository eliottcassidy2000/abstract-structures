# Poveda-inspired tournament palette/path decoder spectrum

Two-address palettes on a strongly connected tournament are unordered partitions into two transitive shores. Maximum, runner-up, and third-place counts have exact all-size formulas; from order eight the third-place boards are exactly cyclic books with a single inner directed triangle in an otherwise ordered singleton shore. The order-seven exception has H=25 rather than 51.

- [Extremal theorem](https://github.com/eliottcassidy2000/math/commit/6e4deeba916ad780961b573efb2f9404bb534b2d)
- [Runner-up pair-fiber induction](https://github.com/eliottcassidy2000/math/commit/b1c7a97b6439e651c6cdcbad0848e63d6a435f0d)
- [Third-largest count and missing one-unit gap](https://github.com/eliottcassidy2000/math/commit/5914ed1d8278c66c12639ed67a2d8504d7a5c8da)
- [Third-place rigidity](https://github.com/eliottcassidy2000/math/commit/0659bfaf056def65e6e64d279d9d6246bdad82)
- [Exact bivariate Hamiltonian counts](https://github.com/eliottcassidy2000/math/commit/668c13d3ed602309700b47bc6923021634660cf3)
- [Dyadic terminal spectrum decoder](https://github.com/eliottcassidy2000/math/commit/be00e9d269306f92ab3971f60155c710e68818c8)

The last result applies to all ordered singleton/triangle books: F=2^s 6^r and H=3^r+2^s12^r forget the placement. Endpoint terminal counts normalized by 3^r, after removing two anchors, have multiplicity 1 or 3 at successive powers of 2 with gaps one or two. The terminal spectrum reconstructs the actual block word. This is a direct covering-versus-decoding example, a powers-of-two/four staircase, and a genuine path-level bridge; the palette statistic itself is not monotone in Hamiltonian count and does not prove Chan–Pak.