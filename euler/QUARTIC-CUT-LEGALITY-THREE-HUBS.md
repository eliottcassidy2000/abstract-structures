# When local edit supports cease to be minimum: two versus three hubs

The [exact second-saturation calculation](https://github.com/eliottcassidy2000/math/commit/39be36eed2ed1fbc16409acf40b3dd3df5387cb7) shows that switching two hubs can beat two individually saturated stars. The same issue can be fully priced through the **next** saturation. This is a legality theorem for edit supports, not a quartic distance minimum in that band.

Let n be 2h+1 or 2h+2 and take a candidate support G on n labels with s≤2(n−4) edges and h≥16. Its class allows toggling any vertex cut and also global reversal. Then G is a smallest representative exactly when the following conditions hold:

- Every degree is at most h.
- For odd n the vertices of degree h form a clique. For even n there is no additional pair condition.
- For odd n there is no independent triple of degrees (h,h−1,h−1).
- For even n there is no independent triple of degrees (h,h,h) or (h,h,h−1).

The triple conditions are automatically satisfied when s≤3h−3 (odd) or s≤3h−2 (even). They first matter at s=3h−2 and 3h−1, respectively. Each first obstruction is realizable: take independent hubs of the forbidden degree pattern, connect them to any number of available distinct leaves per hub, and put no other edges in the graph. Leaf degrees are at most 3, and all chosen edges cross the three-hub cut. None of those examples violates the singleton or pair conditions.

Proof. Toggling a cut on S changes support size by |S|(n−|S|)−2e_G(S,S^c). Thus use the smaller side of each cut. For sides of size at least four, half its cut size is at least 2(n−4), and cannot beat s. A complemented cut has size at least binom(n,2)−floor(n²/4), greater than or equal to 2s for h≥16, so no reversal move helps either. Singleton legality is the degree bound. A pair cut sees d_u+d_v−2·1_(uv in G) and can improve in odd order exactly on a nonadjacent degree-h pair. In even order no pair can improve.

For a triple write D=Σ_(v in S)(h−d_v)+2e_G(S). The number of support edges crossing is 3h−D. The cut violates minimality exactly when D≤2 in odd order and D≤1 in even order. With the odd pair rule at most one saturated vertex is possible in a violating triple (two saturated vertices would be adjacent and leave at least one unit of deficit unless there were three forming a clique). Hence the only possibility is the independent triple (h,h−1,h−1). In even order an internal edge already costs two, so the triple must be independent, with total deficit zero or one. These conditions are both necessary and sufficient.

This is another literal use of the marked-port language: one hub needs a degree count, two need the internal adjacency, and three need the internal edge count **together with** the three deficits. Balance each support on the cut it actually occupies, rather than applying a separate degree certificate at each endpoint.
