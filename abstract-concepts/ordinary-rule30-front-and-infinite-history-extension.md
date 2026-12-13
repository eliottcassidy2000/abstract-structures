# Ordinary Rule 30 fronts: finite cycles versus infinite extension

The [Fibonacci hole clocks](curried-reversible-hole-clocks-and-fibonacci-short-cycles.md) use the complement reset, so their AND rule is not the ordinary OR rule. In the ordinary moving front a pair of temporal histories a,b drives the next by a OR b. On a t-cycle this means two complementary lifts if the driver has even parity, none otherwise. The graph of those pair histories counts finite prefixes by walks, but classifies infinite extension by repeatedly pruning sinks. These are different operations on the same transfer object.

At width 12 with no pin the ordinary two- and four-cycle counts are 21 and 9, not the reset counts 55 and 34. For periods dividing 64 the sink-pruned graph behind a leading 1 has five states, and its only infinite profiles are the two phases of one alternating tail. For comparison the finite anchored width-106 strip already has 2,651 distinct exact period-64 cycles. None extends indefinitely at that divisor. This applies to the right-moving front, not the stationary center-column problem.

[Proof, exact census and independent small-width replay](https://github.com/eliottcassidy2000/math/blob/34eeb66549cfdb8d5f9c30a7d55d0138f66bd7c1/research/ordinary_rule30_right_front_cycle_census_and_extension_20261213.md).
