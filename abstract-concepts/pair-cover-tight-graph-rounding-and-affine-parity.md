# Pair cover rounding: only tight signed pairs survive

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/2bf9e4f605980e154f6f720126de8537fd7181ed/research/ramanujan_pair_multicover_tight_graph_proximity_and_affine_parity_20261214.md) · [phase-priced pair stencil](phase-priced-pair-stencil-coarea.md)

**Operation.** Fix a half-integral LP optimum z. Clip every coordinate of an integer candidate into [floor z, ceil z]. The clip is feasible; the discarded displacement points into the tangent cone of the LP at z, so its cost is nonnegative. If z is unique, any optimum already lies in those coordinate intervals.

**Dictionary.** On fractional sites, tight plus/plus, minus/minus and mixed rows become ordinary two-literal clauses. Integer feasibility is 2-SAT; optimization is weighted clause feasibility. In the plus-only case this is exactly weighted vertex cover of the tight induced graph, not the original weighted demand graph. [The older Alcuin bridge](https://github.com/eliottcassidy2000/math/blob/f189a7a66b168f06ab2b67156a740dde1ef7d891/01-canon/theorems/THM-520-alcuin-conflict-tournament-bridge-and-minor-monotonicity.md) can encode this residual graph in ordered tournaments.

**Affine offsets.** On a fixed finite quotient with affine integer rows, the LP eventually has one basis and the tight-clause surcharge depends only on parity. The extra global mass row of the Catalan shore model is outside this two-variable statement. For growing periodic quotients or extra quotas, preserving a bounded rounding space is a separate problem.
