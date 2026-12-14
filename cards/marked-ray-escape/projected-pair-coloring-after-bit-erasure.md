# Projected-pair coloring after a named erasure

**Aliases:** one-bit collision checksum; raw-tap erasure; projected collision graph.

**Carrier:** A finite set of words, a trusted first observation, and a fixed raw-coordinate bank. The first observation has fibers of size at most two.

**Operation:** Remove the erased coordinate. Project each pair in a size-two fiber onto the surviving coordinates. Build a graph on the resulting words, with a conflict edge for each collided pair.

**Preserves:** A single extra bit independent of the first observation is enough exactly when the graph is loopless and bipartite. The two colors convert each conflict into a consistent inequality. Making every pair differ somewhere only excludes loops, not odd cycles.

**Forgets:** The checksum need not recover the raw word by itself. A fixed tap bank can permit a different coloring for each known erasure; it does not thereby tolerate an unknown corruption.

**Breaking test:** A capped Gilbreath model has a six-tap bank surviving any single bit loss. Two separate bits from each of two gap registers are forced. Losing either of those whole registers cannot be repaired, even with all other registers used.

[Exact capped model and replay](https://github.com/eliottcassidy2000/math/blob/f8f11a8a0a881a9be6399adcaabb5c44816fc4f1/research/heraclitus_gilbreath_cap14_mixed_bit_single_erasure_20261214.md).