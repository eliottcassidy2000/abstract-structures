# The first four-hub cut not caught by any triple

Continue the [three-hub legality test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/switching-cut-legality/three-hubs.md). Write n=2h+1 or 2h+2 with h≥16. Restrict to candidates with s≤floor(5(n−5)/2) edits that pass all cuts on one, two and three vertices. In this range, only four-vertex cuts can shorten the support: a larger smaller-side cut has size at least 5(n−5), and a complemented cut has size at least binom(n,2)−floor(n²/4), which is ≥2s for h≥16.

On four vertices S set δ_v=h−d(v) and e=|E(G[S])|. The marked test is the exact defect
```
J = sum_(v∈S) δ_v + 2e .
```
The cut has 4h−J chosen edges. It shortens the support exactly for J≤5 in odd order or J≤3 in even order. The resulting first illegality threshold is 4h−5 in odd order and 4h−3 in even order. Indeed a violating support has at least as many edges as it places on the cut. To realize those lower bounds, take four independent hubs with deficits (1,1,1,2) for odd n and (0,1,1,1) for even n, and place all edges from those hubs to the other vertices. Use any distinct neighbors for each hub; each leaf then has degree at most four. Singleton tests pass. In the odd case no degree-h hub exists and each triple of hubs has total deficit at least three; in the even case each triple of hubs has total deficit at least two, as required. A triple containing a leaf has a deficit at least h−4≥12. This proves sharpness. At the threshold, equality in the count forces all support edges on the improving cut, hence four independent hubs meeting every edge.

The same bookkeeping gives a rule for any marked side of size k: improvement occurs exactly when its deficit plus twice its internal edges is strictly below k(k−1)/2 in odd order or k(k−2)/2 in even order. This supplies a hierarchy of legality tests, not the quartic distance optimum beyond second saturation.
