# A shared budget of new marks goes into one equal-price Lucas run

**Intake.** A certified binary cut has separate [Lucas runs](gilbreath-mixed-label-gap-parity-join.md). For the observation-design model, take one already priced path per run, and subdivide it by adding readable internal marks. Combine the [weighted adaptive parity budget](https://github.com/eliottcassidy2000/math/commit/cf4e0ee172822c66df1375e61a7ba85a28f062d9) with the [one-path geometric subdivision](https://github.com/eliottcassidy2000/math/commit/31dd2458838d964526bc307f9026b2da52d1bd9a). The lie allowance is global, not separate per path.

**Exact allocation.** For k disjoint equal-price paths of price W apiece and h additional marks in total, the exact optimal adaptive cost is
```
(e+1)kW + e W/(2^(h+1)−1).
```
The optimal allocation puts **all h marks on one path** and spaces its h+1 pieces geometrically. For e>0 with continuous prices this is the unique allocation up to the chosen path and permutation of segment lengths. For integer weights, with a per-path subdivision into positive prices, replace the fraction by its ceiling until h reaches W−1; thereafter the minimum surcharge is already e if one has a budget of at most h marks. Fixed queries always cost (2e+1)kW.

**Proof.** Let the resulting n=k+h primitive prices be sorted from largest to smallest. Write S_i for their suffix sum, and D=max_i(w_i−S_(i+1)) for the adaptive surcharge per lie. Iteration of S_i≤2S_(i+1)+D gives S_i≤(2^(n−i+1)−1)D. The largest k−1 pieces remove at most (k−1)W, so S_k≥W. This yields the sharp lower bound. To attain it, leave k−1 paths whole and subdivide the last path geometrically. Each unsplit path has at least W in its tail and creates no positive deficit. In the continuous optimum equality forces the first k−1 pieces to be W and hence to occupy whole paths. The integer lower bound follows by divisibility; the sharp [integer one-path construction](https://github.com/eliottcassidy2000/math/commit/31dd2458838d964526bc307f9026b2da52d1bd9a) attains it within the count cap just stated.

**Unequal prices.** If path prices W₁≥⋯≥Wₖ differ, removing j largest pieces can touch at most j paths, so
```
D ≥ max_(0≤j<k) (W_(j+1)+⋯+W_k)/(2^(k+h−j)−1).
```
Concentration on the cheapest path still attains the j=k−1 bound whenever every unsplit W_i is at most its later path-price sum plus that bound. It is not always optimal without this balance: for paths costing 10 and 5 and two new marks, the globally geometric pieces (8,4,2,1) partition as 8+2 and 4+1, attaining D=1 with one extra mark on each path.

This is a design theorem for serial paths with independent primitive reads, not a claim that the real prime tapes permit arbitrary marks or prices. If shortcut queries within a path are priced by path distance, they can be simulated by fresh primitive queries at the same cost and with no increase in the number of wrong answers; thus they do not change the optimum. Cheaper cross-path or ground queries are outside this statement.
