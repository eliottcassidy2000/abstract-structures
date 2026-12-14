# Price a pair edge by the gap between endpoint valuations

**Use before invoking matching:** force every singleton first. If an active edge requires two marked gates where one mark would add one binary valuation, the remaining edge must advance the incoming valuation by at least two. Group the capped valuations in bins of two. This gives a universal pair coloring, sharp via disjoint carry blocks giving cliques.

At precision 2^(k+2) the sharp color count is floor(k/2)+1. This remains true for joint sources and a signed reference board. The construction uses one source. Bipartiteness at modulus 32 does not persist to modulus 64. The coloring is for pair edges after singleton deletion, not a solver for the higher-support constraints and not a statement about arbitrary actual-prime sign changes.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/e72e8602af86174aba982287c0fb65ae65c047d1/research/gilbreath_pair_sign_graph_exact_chromatic_ladder_20261214.md).
