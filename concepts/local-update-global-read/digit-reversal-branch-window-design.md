# A digit-reversal reveal clock balances every branch window

**Carrier.** The named leaves of a complete d-ary tree, presented cyclically. A depth-j prefix is a residue class modulo d^j when the leaf address is read least-significant digit first.

**Operation.** Digit reversal turns every contiguous block of k reveal times into a sample with counts floor(k/d^j) or ceil(k/d^j) at depth j. This attains the linear broadcast estimator's optimum for every window size, even when its weights may be optimized separately. Every such universal reveal order is digit reversal followed by a rooted tree automorphism.

**Forgets / preserves.** A stride coprime to d retains full balance. A nonunit stride can erase a level of branching without erasing the number of observations: step d^t keeps a whole initial prefix fixed. If the free-depth optimal noise is E, the actual noise is λ^(−2t)(1+E)−1. A universally balanced order is also incompatible with a one-coordinate Gray walk: at least d^(n−1) cyclic moves change multiple coordinates, attained by digit reversal.

**Scope.** A deterministic reveal order for labelled tree leaves, not an adaptive sampling result, arbitrary nonlinear decoding, or a claim about prime addresses. See [the proof and modular stride law](https://github.com/eliottcassidy2000/math/blob/615b279d9f8086ac1a0f500dc90a682003db498a/research/heraclitus-tree-leaf-digit-reversal-robust-reveal-order.md).
