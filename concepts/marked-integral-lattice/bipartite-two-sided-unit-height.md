# Two-sided coordinate marks on bipartite graphs: exact rank and height without padding

Given a graph on n≥1 coordinate axes, require an integral idempotent P and its transpose to preserve every singleton and every edge pair: each remains independent over every prime field. The height is max |Pᵢⱼ|. Only these marked comparisons are imposed, not their mutual dot products. This uses the atlas's [paired-projection distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/493fc9c8e1ccd431125261b7dacc4839f689abcd/concepts/marked-integral-lattice/paired-projection-spreads-and-smith-gluing.md) and sharpens [the bounded-padding construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5a2ebee9c767455f07ff0d6cf27253d2b34640ff/research/euler-two-sided-graph-mark-optimal-rank-with-bounded-height.md) in the bipartite case. It is distinct from the [saturated multipartite obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/36ac40b277ce39b4fdc3afa4b9f9277bc7b28a2a/research/riemann-two-sided-mark-exact-multipartite-auxiliary-budget.md).

**Theorem.** A bipartite graph with an edge always has optimal rank 2 on the original coordinates. The optimal height at rank 2 is 1 except for the three-vertex path P₃, where it is 2. If the graph is edgeless, optimal rank is 1 for odd n and 2 for even n, in either case at height 1. If P must have nonnegative entries, preservation of the singleton marks on both sides alone forces P=I, for any graph.

## Rank-two seeds and extension

Write P=XY, with YX=I₂. At coordinate i write (yᵢ,xᵢ) for the column of Y and transpose of the row of X, so YX=Σᵢ yᵢxᵢᵀ. Each label below is primitive; cross-shore determinants in either bank are ±1. Entries xᵢᵀyⱼ are all 0, ±1. Thus the seeds preserve the named subspaces even on reduction: Y describes P in the split embedding X, and Xᵀ describes Pᵀ in the split embedding Yᵀ.

Use A=(1,0), B=(0,1), C=(1,1), D=(1,−1). A semicolon separates shores.

| Complete bipartite graph | Paired labels (y,x) |
| --- | --- |
| K₁,₁ | (A,A); (B,B) |
| K₂,₂ | (A,A), (B,B); (C,−D), (C,D) |
| K₃,₂ | (A,A), (A,−B), (C,B); (B,−D), (B,D) |
| K₁,₄ | (C,D); (A,B), (B,−A), (B,B), (B,B) |

All four paired sums are I₂ by direct multiplication. To add two vertices on one shore, copy any label (y,x) on that shore as (y,x) and (y,−x). This adds zero to the paired sum and preserves both the unit determinants with the other shore and the height bound globally. The four seeds and swapping shores cover all positive shore sizes except (1,2) and (2,1). Any graph on those shores needs at most the full cross-shore tests; isolated vertices still receive primitive labels. An edge requires rank at least two even modulo 2.

## Exact three-vertex exception

For any integral rank-two idempotent on three coordinates write I−P=uvᵀ, with integral u,v and vᵀu=1, by splitting the rank-one image. A marked edge {i,j} requires the remaining coordinates uₖ and vₖ to be ±1: otherwise a prime dividing one places its nonzero kernel direction in the marked edge plane; zero fails at every prime.

For P₃ order the center first. Therefore u₂v₂ and u₃v₃ must be ±1. Height one forces all uᵢvᵢ to belong to {0,1,2}, so the two leaf products must both equal 1, contradicting vᵀu=1. Height two is attained by u=(1,1,1), v=(−1,1,1). If only the edge {1,2} is marked, the three-vertex height-one witness is u=(1,0,1), v=(0,1,1). Both kernels have at least two coordinates that are units, so every singleton survives. On an edgeless graph both banks in rank one must be signs; their pair products sum to 1 exactly when n is odd. For even n, the rank-two complete bipartite seeds and extension apply.

## Why signs are essential

For an entrywise nonnegative integral idempotent, diagonal entries are 0 or 1 because Pᵢᵢ≥Pᵢᵢ². Let S index the ones. The S×S block is I: for distinct i,j∈S, (P²)ᵢⱼ≥2Pᵢⱼ. The rank equals the trace, so the S columns and rows recover P as P=P[:,S]P[S,:]. If k∉S has a nonzero row and column, some PᵢₖPₖⱼ>0 for i,j∈S. But the S indices already contribute the entire (i,j) entry to P², contradiction. A singleton preserved on both sides needs a nonzero row and column, so S must be all axes.

## Three archive transfers and scope

- [Tournament alpha by subset convolution](https://github.com/eliottcassidy2000/math/blob/52ea1bd6d97c1b2c57364c054c3aeb8fcda91b76/04-computation/alpha_full_ssc.py): replace a long list of shape-type checks with a reusable composition. Here neutral paired labels give an exact two-vertex extension.
- [Lonely Runner broken-clock offsets](https://github.com/eliottcassidy2000/math/blob/a25ba9d20d73c2101b3717d22b61caa03f44624c/07-reflections/the-broken-clock-and-the-lonely-runner-macmini-S62.md): matching coarse behavior does not preserve the exact coincidence test. Here a proper binary coloring does not by itself give the integer pairing identity.
- [ADE lattice-controls moment collision](https://github.com/eliottcassidy2000/math/blob/3cfa4f116912d7f6d7f5eaf32bbfbbd433e51122/05-knowledge/results/session27_repunits_lattices_20261022/session27-lattice-controls-audit/AUDIT.md): shared aggregate invariants can hide the next exact obstruction. Here rank and mod-2 feasibility miss the coefficient obstruction already on P₃.

These are statements about split coordinate marks, not arbitrary measured objects, global arithmetic height, or existence of an absolute shtuka.
