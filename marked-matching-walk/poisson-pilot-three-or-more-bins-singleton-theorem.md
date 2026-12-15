# Three or more pilot bins have no occupancy-threshold phase change

The [binary pilot law](https://github.com/eliottcassidy2000/abstract-structures/blob/5bd8f3cd598c3b7c140ea56a9a7ef3167510930b/marked-matching-walk/optimal-binary-pilot-count-threshold.md) switches from one hit to two hits at a pilot fraction about .774. With **any fixed r≥3** bins, the corresponding optimum has no switch in 0<α≤1:
```
{0}, {1}, ..., {r−2}, {r−1,r,...}.
```
In particular the optimal ternary report is “unseen / seen once / seen at least twice.” This is not merely a three-bin search: the same singleton prefix is forced at every number of bins.

## Exact quantization argument

For X~Pois(α), the variance of its conditional mean under a frozen occupancy report is the signal to retain, and α minus that variance is the within-bin sum of squared errors. Optimal bins can be taken to be intervals: with fixed centroids assign to the closest centroid, and then recompute their means. Splitting a tied atom does not improve the optimum because the retained squared conditional means are sums of convex perspectives. It suffices to prove the unique optimal interval splits.

Let p_j=e^(−α)α^j/j!. If one bin joins j and j+1 its distortion is at least
```
M_j = p_j p_(j+1)/(p_j+p_(j+1)) = p_j α/(j+1+α).
```
Pooling the whole tail above j has distortion D_(j+1)=sum_(k≥j+1) p_k(k−E[X|X≥j+1])². We show D_(j+1)<M_j for every j≥0 (for j=0, the comparison needed below is D_2<M_0 rather than D_1<M_0).

* j=0: use center 2 on the tail ≥2. The ratio of this upper bound to M_0 is increasing in α, by nonnegative coefficients after division by p_0 α/(1+α). At α=1 it is 2(2e−5)<1.
* j=1: use center 12/5 on the tail ≥2. Again the ratio increases in α, since it is (2+α) times a power series with nonnegative coefficients after dividing by p_0 α². At α=1 it is 3(74e−193)/25<1.
* j≥2: use center j+1. Dividing by M_j, the bound is at most (1+α/(j+1)) sum_(m≥1) m²(α/(j+2))^m, since p_(j+1+m)/p_j ≤ α/(j+1)·(α/(j+2))^m. It decreases in j and increases in α. At j=2 and α=1 it is (4/3)·(20/27)=80/81<1.

Now take any rival interval r-partition whose first non-singleton starts at j≤r−2. Its error is at least M_j. The proposed singleton-prefix partition has error D_(r−1), which is decreasing in the tail's lower endpoint (restrict any old center and then reoptimize). For j=0 one has r−1≥2 and for j≥1 one has r−1≥j+1, so in all cases D_(r−1)<M_j. If no such first merge occurs, only the prescribed tail remains possible. This proves the result.

## Urn signal

With an α fraction of exact pilot draws and total initial urn mass A with A/q^(3/2)→a>0, the optimal frozen r-bin tail has Gaussian log-likelihood variance
```
v = [α²/2 + (1−α)(α−D_(r−1))] / a².
```
The fixed-bin extension uses exactly the conditional independent-tail argument of the [pilot TV proof](https://github.com/eliottcassidy2000/math/blob/f98cdc0d448d337053f85d1357921562c909a732/research/pilot-adaptive-port-bin-true-tv-at-critical-scale.md): after the pilot, the r-color urn is O(q/A) in TV from iid at its initial shifted proportions. The log-likelihood variance of that iid shift is the retained between-bin Poisson variance, and adds to the independent limiting pilot term. The usual Gaussian TV is 2Φ(√v/2)−1. This concerns fixed r and a single partition used throughout the tail. It is not an optimum over fully adaptive report protocols.

At α=1/2, ternary reports retain 73.2343% of full-word information, versus 63.5374% for the optimal binary read and 75% for retaining all pilot-count values. That makes the third symbol more useful than every further symbol combined in this example.
