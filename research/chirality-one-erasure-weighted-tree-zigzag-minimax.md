# A path minimizes peak load among all edge-weighted one-erasure trees

This closes the arbitrary-load version of [Euler's weighted-tree reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1797953873773409). It assumes whole-output recoding, the optimal q+1 reads and each of q groups used exactly twice (minimum total incidence for one erasure). It does not lower-bound the split-triple or three-hub oracle.

For sorted positive output loads w_1≤...≤w_q, the minimum, over all trees with these edge weights, of the largest incident-weight sum is
```
C_* = max_{1≤i≤floor(q/2)} (w_i+w_{q+1−i})   (q≥2);
C_*=w_1 for q=1.
```
An optimal tree is the zigzag path whose successive edge weights are w_q,w_1,w_{q−1},w_2,.... The peak physical vertex count of the associated private-triangle bouquet is 1+2C_*.

Proof of the lower bound. Suppose a tree has peak C<w_i+w_{q+1−i} for some i≤floor(q/2). Mark the i largest edges, each weighing at least u=w_{q+1−i}. Since w_i≤u, we have C<2u and marked edges cannot touch. Any other edge that joins an endpoint of a marked edge must have weight ≤C−u<w_i. There are at most i−1 such eligible connector edges in the entire tree. Delete all eligible connectors. Each marked edge is now a separate two-vertex component, and deletion of at most i−1 edges makes at most i components. So the marked two-vertex components exhaust the graph. The original tree then had at most 2i−1 edges, contradicting q≥2i. Thus every paired sum is a necessary cap. Every neighboring pair in the zigzag list is either (w_i,w_{q+1−i}) or no heavier than that pair, proving sufficiency.

For the erasure bank, assign one output group to its two path endpoints with coefficient +1. Delete any read, root the path at the missing read and orient away from it. The row-vertex-to-child-edge assignment is the unique perfect matching of the retained bipartite support, so the surviving square matrix has determinant ±1. No generic coefficients are necessary; leaf peeling provides an exact decoder. Exhausted 69 sorted small load multisets (q≤4, weights 1–4), all labeled trees and edge assignments; every optimum matched. The previously observed loads at nine and eleven imaginary slots give 33 and 45 vertices. The formula handles every other whole-output load census equally.

Archive splices:
- [Davenport–Zannier tree passports](https://github.com/eliottcassidy2000/math/blob/41b88bd18ee1ad4db5c8064b93a425d3496a7f3e/research/nemenyi-keller-leading-differential-davenport-zannier-tree-passport-newton-moments.md): retain a weighted tree and its marked component structure rather than an average load.
- [Gilbreath lifetime Ferrers bank](https://github.com/eliottcassidy2000/math/blob/41b88bd18ee1ad4db5c8064b93a425d3496a7f3e/research/shannon-gilbreath-nested-interval-bank-ferrers-count-shortest-pairing.md): the allowed connector neighborhoods are nested by the actual ordered weights.
- [Petersen-clock nested interval optima](https://github.com/eliottcassidy2000/math/blob/41b88bd18ee1ad4db5c8064b93a425d3496a7f3e/research/euler-nested-interval-eight-optima-petersen-clock.md): the maximum span and total span are distinct resources; here the zigzag solves the peak while the every-group-twice total is already fixed.
