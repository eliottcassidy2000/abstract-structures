# Two parent budgets and binary carries

A shared subtraction can be cheap for one geometric parent and expensive for its overlapping neighbor. In the pinned-wall near-dyadic cone, the single-inner color's left-edge subtraction would overspend the other parent. The remaining right-edge reflections are identical translates because the preceding spectrum is symmetric. Their translation weights are 2^(j−2)−2; binary digit sum gives exact positions of the 6,8,8 blocks and trailing ones give the intervening four-color positions.

[Proof, range and replay](https://github.com/eliottcassidy2000/math/blob/1ddb50bc2a733d1a7da6d136ba5b43021b41f900/research/gilbreath_near_dyadic_full_color_count_binary_carry_20261215.md). Compare [odd phase marks](gilbreath-disjoint-triangles-odd-phase-colors.md): ownership is part of the height budget. These are model parameters, not frequencies on actual prime windows.

**Wider-band correction.** A level-two subtraction at the left exterior of B is sometimes legal, but it costs 2(k−1) in A. At k=13, r=25 this recovers exactly one additional color, giving five rather than four. This does not affect the narrower binary-block formula. [Exact two-edge criterion and witness](https://github.com/eliottcassidy2000/math/blob/0a638af6e21fd38736305fab64693d2f5628a588/research/gilbreath_near_dyadic_two_edge_wide_band_exact_repair_20261215.md).
