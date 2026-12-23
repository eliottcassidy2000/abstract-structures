# Conditional Moore-57: the first two deletion obstructions to 28 spanning trees

Suppose the degree-57, diameter-two Moore graph G exists. Let F be a set of at most 85 deleted edges. Then G-F has 28 edge-disjoint spanning trees iff both conditions hold:

1. No vertex is incident with more than 29 deleted edges.
2. No undeleted edge joins two vertices that each meet 29 deleted edges.

With the first condition imposed, 58 is the smallest deletion budget that can obstruct packing. The two checks cease to suffice at exactly 86 deletions.

## Proof

Use the [Nash-Williams–Tutte partition criterion](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.70668): each k-part partition needs at least 28(k-1) crossing edges after deletion. Call the initial excess above this requirement its slack. The graph has N=3250, is triangle-free and has largest nonconstant adjacency eigenvalue 7, by A²=56I-A+J. A shore of size s<=N/2 has cut at least 50s(1-s/N). For 5<=s<=N/2 this is >112. For s=2,3,4 use triangle-freeness to see that the minimum nontrivial cut equals 112 and occurs only for a two-vertex adjacent shore. The k=2 cut of such a shore has slack 84, but under condition 1 at most 58 edges can be deleted from it.

If a partition has two or more nonsingleton parts and k>=3, sum the cuts on parts. It has slack at least (57k+2(112-57))/2-28(k-1)=k/2+83, hence integer slack at least 85. The all-singleton partition has slack 1653. The only remaining partition has one nonsingleton part and t singleton parts, with union T of those singleton vertices. Its slack equals 29t-e(T). At t=1 this gives the first condition. At t=2 it gives slack 58 if the sites are nonadjacent and 57 if adjacent. A crossing deletion count of 58 in the adjacent case requires exactly 29 deletions at each endpoint and no deletion of the shared edge, the second condition. At t=3 triangle-freeness gives slack >=85. At t>=4 the spectral bound e(T)<=(7t+50t²/N)/2 gives slack >=25.5t-25t²/N. For 4<=t<=172 this is >96, and for t>=172 it is at least t/2>=86. This exhausts the partitions.

To break packing with 58 deletions under condition 1 choose 29 other edges from each endpoint of one edge, leaving that edge intact. To witness failure of both checks at budget 86, take an induced three-vertex path; delete 29 edges from each leaf to the outside and 28 from the center to the outside. Outside degrees in F are at most three. The two saturated leaves are nonadjacent, so both tests hold. The partition with three singletons and the rest has slack 85 and loses 86 edges.

## Archive comparisons

- [Mixed deletion and reversal costs](https://github.com/eliottcassidy2000/math/blob/345ed48dff4bb19af7fbb283ad417c75bc896694/research/erdos-regular-tournament-mixed-vertex-arc-topology.md) distinguishes deleting a vertex from changing a surviving arc. Here an undeleted adjacent pair, not merely two saturated degrees, causes the obstruction.
- [Seventh trace under reversals](https://github.com/eliottcassidy2000/math/blob/345ed48dff4bb19af7fbb283ad417c75bc896694/05-knowledge/results/hadamard_seventh_trace_doubly_regular_arc_reversal_noise_20261211.md) shows why spectral control can remain exact for bulk behavior. Here the spectral cut bound clears the large shores, leaving named singleton blocks to check explicitly.
- [Paley half-bank slope loss](https://github.com/eliottcassidy2000/math/blob/345ed48dff4bb19af7fbb283ad417c75bc896694/05-knowledge/results/littlewood_cyclic_crt_palette_paley_slope_loss_20261212.md) retains a loss conditioned on an overlap. Here the overlapping deletion counts at an edge distinguish the pair obstruction from the two star counts.

This is conditional on a Moore-57 graph and does not assert existence or nonexistence.
