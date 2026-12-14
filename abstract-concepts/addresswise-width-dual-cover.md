# Addresswise width pays twice

[Exact Erdős #25 transfer and strict example](https://github.com/eliottcassidy2000/math/blob/20cf79ca76395788c81696f493313b6cccd262bd/research/erdos25_addresswise_overlap_width_20261214.md). Extends the [divisor-bank core edit](divisor-bank-null-address-core.md) and [marked-overlap cover](erdos25-marked-overlaps-quantitative-divisor-covers.md).

A box has both a shape (exponent vector) and a labeled location. Instead of globally coloring incomparable shapes, bound the width of the active boxes at each observation point. Locally split them into chains for a second-moment estimate; there is no need to transport that split to any other point. In the LP dual, maximal threshold boxes form an antichain, so the very same bound controls how many times the proof pays at a point. The primal uses local chains and the dual local antichains, with neither requiring a global chain partition.

Keep box labels and original row identities. Shape-only comparison can report unbounded width on disjoint address blocks, and an unmarked union measure cannot by itself pay for a list of overlapping guards. Taking only local width closes both reads; arithmetic activation is a separate requirement for passing from Haar to natural density.
