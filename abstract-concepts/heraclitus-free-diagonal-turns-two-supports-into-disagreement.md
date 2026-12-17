# A free diagonal changes joint support cost to disagreement

**Aliases:** common-address cost; Boolean OR versus XOR pricing; one-carry Newton elimination.

**Carrier.** Two binary observations indexed by the same low coordinate, with available atoms (1,0), (0,1), and (1,1). An atom costs one unless it lies below a marked depth cutoff.

**Rule.** If every atom is paid, the minimum cost of a prescribed pair (x,y) is x OR y. If the common atom (1,1) is free but the two separate atoms are paid, the cost is x XOR y. If one component is not observed, minimize over it before applying the next transform. This is exact when the three atoms are jointly available under one phase, not merely individually available at unrelated phases.

**Witness.** A single high Pascal carry splits a window into two portions. The upper addresses 5 and 6 realize the three atom types simultaneously. The observations after the carry determine a prefix of one coefficient vector, leaving a weighted Newton-suffix solve for the other instead of an exponential syndrome search. On the unchanged prime anchor, this helped verify a 15-block budget of 42,352 permanent odd right-edge drivers.

**Preserves / forgets.** Preserves the number of necessary physical contributors and the common phase in the outer minimization. It forgets which witness the full arithmetic continuation uses. It does not convert a permanent lower ceiling into an upper bound on the actual next prime gap.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/310a34237527ced84a9ff030603d1a4f8d704948/research/heraclitus-gilbreath-one-carry-weighted-newton-fifteen-blocks.md)
