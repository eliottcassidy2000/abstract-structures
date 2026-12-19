# Exact Smith precision cost for the fully distinct symmetric tensor slot

Continue [the carry-free polarization test](https://github.com/eliottcassidy2000/math/blob/1f8ead5a03b283ab72998cac84f6ef9d7fec319a/research/moonshine-open-leg-polarization-carry-law.md). A symmetric d-linear tensor coefficient uses d distinct named basis vectors, once each. Allow at most r formal free vector variables in its polarized read. Then its minimum unavoidable p-valuation is
```
 V_p(d,r) = sum_{j≥1} max(0, floor((d+r−1)/p^j)−r+1).
```
This is the exact Smith exponent of the one-coordinate read map if all the allowed reads are used jointly. Thus with data mod p^k the coordinate is known only mod p^max(k−V_p,0), and that precision is attained. It is a marked formal-polynomial statement; it does not assume interpolation from field-valued queries.

For any block lengths l_i summing to d, the coefficient multiplier is the product of l_i! because all names are distinct. Each j contributes Σ_i floor(l_i/p^j) to its valuation. This is at least F_j=max(0,ceil((d−r(p^j−1))/p^j)), since there are at most r(p^j−1) discarded units of remainder. This equals the displayed summand.

The important point is that one allocation realizes all floor minima *at the same time*. Put F_0=d and use total digit counts D_j=F_j−pF_(j+1), with F_j=0 at large j. These counts lie between 0 and r(p−1): if F_(j+1)>0, writing Q_j=floor((d+r−1)/p^j) gives D_j=(Q_j mod p)+(p−1)(r−1); if F_(j+1)=0, then Q_j≤pr−1 and D_j=F_j≤r(p−1). This includes j=0 with Q_0=d+r−1. Distribute D_j arbitrarily among r base-p digits bounded by p−1. Read those columns as the integers l_i. Their sum telescopes to d, and the sum of their floors at precision j telescopes to F_j. Assign the d distinct names to slots of those lengths. Empty columns can be dropped.

For the four-vertex quartic at p=2 the exact surcharges for r=1,2,3,4 are 3,1,1,0. In particular the extra third leg brings **no** extra binary precision even at high powers of two, while the fourth leg does. For eight distinct names the surcharges for r=1,…,8 are 7,4,3,2,2,1,1,0. This sharpens the marked tetrahedral and cube comparison without identifying a tournament tensor with a vertex operator algebra.
