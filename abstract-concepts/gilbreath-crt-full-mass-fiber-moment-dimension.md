# Dimension bound for all fixed-mass higher-order reads

The [full-fiber score cover](https://github.com/eliottcassidy2000/math/blob/e27ae7cd2c2f26286381e37b95d500c5975c8612/research/gauss-gilbreath-crt-mass-fiber-score-dimension.md) extends to smooth additive reads. For sufficiently small fixed mass, weights on the reciprocal-even lattice and spacing x_(j+1)≤C x_j^α with 1<α<2, let F=Σφ(x_j), where φ(0)=0 and φ′(x)=c+O(x^(k−1)), k≥2. The whole readout set has Hausdorff dimension at most
```
(2−α)/[(α−1)(k−1+α)].
```
For cube spacing α=4/3 this gives 6/7 for the two ratio-log reads, 6/10 for a cubic read, and 6/13 for the quartic read. This is not an estimate restricted to the two-choice family.

Subtract c times the fixed mass from F, which preserves distances, so assume c=0. At every remaining mass s the leading weight x leaves total remainder O(s^α), because adjacent tails shrink geometrically once s is small. The score of the tail after this mark is O((s−x)^k); the mean value theorem gives |φ(s)−φ(x)|=O(s^(k−1+α)). Thus the read diameter before choosing the next mark is O(s^β), β=k−1+α. The possible x fill an interval of width O(s^α) near s, and the even reciprocal denominators give at most O(s^(α−2)) choices. Each child has diameter at most O(s^(αβ)). For any dimension exponent d greater than the displayed threshold, the sum of the d-th powers of the child scale bounds is at most a constant times s^((α−1)βd−(2−α)) times the parent scale bound s^(βd). This factor tends to zero uniformly at each deeper level. Refine the covers to obtain zero d-dimensional Hausdorff measure. Finite tails add at most a countable set.

No prime distribution result is needed for this upper bound; prime denominators form a subset of the even lattice. It neither imposes the optimizer score nor gives a matching dimension lower bound.
