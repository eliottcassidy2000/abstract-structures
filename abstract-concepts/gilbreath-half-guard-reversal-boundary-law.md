# Time reversal changes the optimized half-guard cost by at most one

The [seven-slot Klein example](https://github.com/eliottcassidy2000/abstract-structures/blob/27e780c1644286d3d543d49ea60134a3ee63a591/abstract-concepts/gilbreath-klein-cheapest-lines-duality-and-rigidity.md) distinguishes reversed schedules by a single cost unit. This is the maximum for *any length*, with no constraint on the numbers of passes and failures. There is an exact endpoint criterion for when the distinction survives. Everything here concerns the optimized synthetic guard, not a distribution of actual prime gaps.

Let C(w) be the minimum normalized half-guard cost on a prescribed pass/fail word, started at zero. Append a pass and put S(w)=C(wP). Then S(w)=S(reverse(w)). Moreover S(w)−C(w) is either zero or one. Therefore
```
|C(w) − C(reverse(w))| ≤ 1.
```
A single failure followed by a pass versus its reversal attains one.

## Symmetric run weights

Apply the [weighted run-matching formula](https://github.com/eliottcassidy2000/abstract-structures/blob/ccb071344453b011562983fa4859239334b5e769/abstract-concepts/gilbreath-half-guard-cost-weighted-run-matching.md). In wP every singleton has a following pass, including a singleton that ended w. Thus stand-alone penalties are 2 for a singleton, 1 for a long odd run, and 0 for an even run. Between runs separated by one pass, the positive matching rewards are **2 between two singletons** and **1 between a singleton and a long odd run**, in either order. All other rewards can be ignored. Both the run penalties and this undirected weighted path are unchanged by reversal. A leading pass costs nothing, so each reversal gives exactly the stated symmetric padded cost.

The sole change on removing the padding is when w ends in a singleton failure: its stand-alone penalty drops by one and so does the reward on its incident edge, if it has one. The matching optimum drops by one exactly when every original optimum uses that edge. In that case S(w)−C(w)=0. If no such edge is mandatory, the matching optimum stays the same, and S(w)−C(w)=1. If the terminal run is not a singleton (or if w already ends in a pass), the marginal is zero.

Thus reversal is broken exactly when the two endpoint marginals differ. Boundary defects cannot add coherently across interior failure runs: the entire optimized bulk is reversible, though the unoptimized folding dynamics need not be.
