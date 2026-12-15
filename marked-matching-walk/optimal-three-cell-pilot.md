# The optimal ternary pilot read has no threshold switch

In the [binary pilot comparison](https://github.com/eliottcassidy2000/math/blob/1109bf7f3a1e729352ad40d40cd754729b753136/research/reconnection-optimal-binary-pilot-poisson-switch.md) the best one-bit read changes with the pilot fraction λ. Allow three report symbols instead of two, and write P for Poisson(λ), with 0<λ≤1. The variance-explained optimization has one unique partition, up to renaming symbols, for that entire range:
```
unseen | exactly once | twice or more.
```
Thus a third report symbol removes the switching threshold. The remaining mean-square loss is
```
L_2 = λ+λ²−λe^(−λ) − [λ(1−e^(−λ))]^2/[1−(1+λ)e^(−λ)].
```
In the pilot formula replace the binary explained variance g_h by λ−L_2. This concerns a partition fixed after the pilot.

**Proof.** As for the binary read, interval partitions suffice by nearest-centroid reassignment, and any optimum with distinct centers is a threshold partition (ties can be broken at the boundary). Write p_j=Pr(P=j), and m=E[P|P≥2]. By the factorial series, m increases with λ (its derivative is the conditional variance divided by λ), and m≤m(1)<5/2. Approximating its conditional centroid by the constant 2 gives the useful strict bound
```
L_2 ≤ sum_(j≥3)(j−2)^2 p_j ≤ p_2 S,
S = sum_(j≥3) 2(j−2)^2/j! = 4e−10 < 1.
```
The inequality at λ≤1 uses p_j/p_2=2λ^(j−2)/j!. A competing interval scheme whose first bin contains 0 and 1 costs at least p_0 p_1/(p_0+p_1)=p_1/(1+λ)≥p_2. So the first bin is {0}. If the middle bin contains 1,2,3, its loss is at least (p_1 p_2+4p_1 p_3+p_2 p_3)/(p_1+p_2+p_3). Dividing by p_2 gives (1+4λ/3+λ²/6)/(1+λ/2+λ²/6)>1. Thus the only remaining rival is 0 | 1,2 | ≥3.

Let m_3=E[P|P≥3]. The loss saved by removing the point 2 from the ≥2 tail is p_2 u_3/(p_2+u_3) (m_3−2)^2 = p_2(m−2)(m_3−2), where u_3=P(P≥3). Moving it to the singleton 1 costs p_2/(1+λ/2). Both conditional means increase with λ, by the same conditional-variance derivative. Hence (m−2)(m_3−2)≤(m(1)−2)(m_3(1)−2)<2/3, since m(1)=(e−1)/(e−2) and m_3(1)=(e−2)/(e−5/2). Therefore the gain is strictly less than 2p_2/3≤p_2/(1+λ/2), proving uniqueness among interval partitions. The winning centroids are 0,1,m, with strict boundaries on each occupied integer for λ>0; hence an arbitrary maximizing partition cannot differ from it.

The same tail estimate from the binary source permits thresholds diverging with q to be discarded if taking the large-pilot limit, since their explained variance contributions vanish; the three-center argument applies with the same occupancy moment control. The full-TV transfer for any fixed finite number of bins is the fixed-after-pilot likelihood computation, not a claim about online changing read protocols.
