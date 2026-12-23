# Exact neutral repair from a weak triangle-count trap

Let n=2r+1 and start with a weak sink for increasing cyclic-triple count. Its scores are r−1,r,r+1, with a low and a high sites. All low sites beat all high sites. Its exact distance to regularity is 2a arc flips, attainable without ever decreasing the objective.

Each initial high site must reverse an outgoing arc and each low site an incoming arc; these demands concern disjoint edges. Conversely choose one high h and low l. The outneighbors of h and inneighbors of l within the other n−2 vertices each have size r+1, so they intersect in at least three middle vertices. For such a middle m, the two flips h→m and m→l, in either order, give one neutral then one strictly improving move. They make h,l,m middle and leave the remaining extremes in the same configuration. Iterate to attain the lower bound.

For exact enumeration, every shortest edge set makes each high choose a middle to which it has an arc, and each low choose a middle from which it has an arc; each middle must be used equally often by both shores. This follows by saturating the disjoint demands in the lower bound: an extra reversal into a high or out of a low prevents its score from being repaired. Thus the exact count of distinct nearest final orientations is the constant coefficient
```
[x^0] ∏_(h high) (Σ_(m middle,h→m) x_m) · ∏_(l low) (Σ_(m middle,m→l) x_m^−1).
```
For such an edge set, let t_m be the common usage from the two shores. The exact number of nondecreasing shortest paths to it is
```
(2a)! ∏_m [2^(t_m) (t_m!)² / (2t_m)!].
```
Indeed, when a middle has score r, either remaining flip there is neutral. It moves the middle score by one; now the opposite flip is strictly improving and the same type would strictly decrease the count. The local order is therefore t_m opposite-type pairs in either order, using each named arc once, and the orders at distinct middles can be shuffled freely.

At the worst weak traps on 27 and 125 sites the repair distances are 16 and 82 respectively, twice the triangle deficits 8 and 41. This extends the weak-sink result; it does not make strict improvement on the full cube a unique-sink orientation.

Three archive distinctions: [rooted one-score defect](https://github.com/eliottcassidy2000/math/blob/c0a2facf0779b6f36664b35dff5cfd63cb8b550c/research/rooted-tournament-score-one-defect-and-regular-deletion-cuts.md) keeps the two score shores; [mirror controller](https://github.com/eliottcassidy2000/math/blob/c0a2facf0779b6f36664b35dff5cfd63cb8b550c/research/chan-pak-random-mirror-controller-uniform-gaussian-law.md) keeps the physical seam; [odd cubic score sheet](https://github.com/eliottcassidy2000/math/blob/c0a2facf0779b6f36664b35dff5cfd63cb8b550c/research/nemenyi-tournament-score-parity-three-plus-one-cubic-lattices.md) separates small changes in score from the named arcs that cause them.
