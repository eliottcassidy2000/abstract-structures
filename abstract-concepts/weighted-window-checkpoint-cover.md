# Read precision is a weighted interval, report distance is coverage

**Carrier.** Ordered hidden packet bits with distinct transported valuation slots. Each reader sees an injective known suffix of those slots. Slots may have nonuniform spacing.

**Operation.** Convert a precision cap to a maximum weighted interval, and convert minimum report distance to minimum coordinate coverage. Greedy longest blocks provide both the optimal interval bank and a matching packing of first coordinates. Nonlinear postprocessing cannot detect a bit outside all queried intervals.

**Exact transfer.** For buffered Collatz packets of weights r_i, precision H permits intervals of weight H+1. If G is the number of greedy blocks, fixed correction at distance d costs dG reports; q reports cost exactly d sum r_i−q total trits when dG≤q≤dn. [Proof](https://github.com/eliottcassidy2000/math/blob/a7dfb8b51cc5d2f34f0b03321f345b58a98ff65a/research/collatz-ternary-checkpoint-precision-fault-tradeoff.md). This is a model of reported ternary checkpoint residues, not arbitrary exact-height queries.
