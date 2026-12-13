# Mod-15 idempotent height fibres and recurrent backtracks

Start at [the mod-three seam](gilbreath-forced-residue-walk-and-salem-seam.md) and [the marked 210-wheel laps](shortest-wheel-laps-ternary-products-and-pascal-modes.md). After retaining the mod-five prime phase, a block of 15 heights has an exact eight-port directed reachability table. Joining two copies gives the same table. It is therefore possible to count all recurrent components for every cap using the first, last, and internal block roles instead of extrapolating from bounded lengths.

For H=3k+1, adding five to k contributes thirty core states, one new two-state backtrack, and eight transient states. A named height-zero state in the core has both final wrap and nonwrap moves in every case. Thus the Lucas bit does not reduce the exponential candidate growth at any fixed cap on this wheel. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/4bf00b536acffdeb4e5c57eaa07f6b1d9061feab/research/ramanujan_gilbreath_mod15_height_cycle_exact_recurrent_components_20261213.md).

The [independent finite-horizon entropy bound](https://github.com/eliottcassidy2000/math/commit/5ad3d8a2d6f3aeac65c4ba69f0a18cffbcdb9a7c) profits from retaining the same seam. The idempotent table here preserves reachability and recurrent edges, not exact weighted path counts; these are different transfers.
