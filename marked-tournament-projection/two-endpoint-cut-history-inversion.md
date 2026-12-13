# Two-endpoint tournament cut histories

**Exact mechanism.** Mark a directed Hamilton spine, then use two separate edit graphs. Single local arc reversals merge ordered strong components. The physical blue/black lines complement all off-spine chords and have an indiscrete endpoint.

Under increasing chord span, encode each endpoint by the first span that kills each cut. The two histories become independent per-span constraint problems on intervals of a binary word. A no-birth before the specified time forces the entire interval; a birth requires one occurrence of the right symbol. A scan storing the last 0 and 1 counts the full inverse fiber. Reflection folds intervals to intervals and counts the blue subfiber with the same algorithm.

The forward read has a different complexity: query each chord that crosses a cut still missing a color at the start of its shell. Its mean on uniform marked lines is (2.093453046186275ldots n+O(1)). Use inclusion–exclusion on unresolved cuts with overlaps counted by connected components of the shorter-chord hypergraph.

For local geodesics from transitive to an ordered component profile, one endpoint flip per nonsingleton block is forced. The reachable numbers of self-converse-status changes are counted by opening and closing pairs of reflected blocks; see the proof for exact even/odd spectra.

[Proof, finite checks, and links to earlier mechanisms](https://github.com/eliottcassidy2000/math/blob/4bea30121d8ce2d5d03a6d4256264283f25569dd/research/tournament_topology_colored_geodesics_and_cut_history_inverse_20261213.md).
