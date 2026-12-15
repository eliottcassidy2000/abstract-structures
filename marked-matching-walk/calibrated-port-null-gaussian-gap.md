# Calibrating the missing port restores a universal reconnection gap

The [unequal-block critical law](https://github.com/eliottcassidy2000/math/blob/53c470a64fad861eb1fa5226153534c1c73cd1f4/research/reconnection-critical-gaussian-tv-unequal-blocks.md) compares the physical-history law H to the reinforced law R. Their gap grows with block heterogeneity. Introduce a third, *independent* sampler J: use the actual Pólya initial port proportions, but do not reinforce. The heterogeneity penalty then disappears from the TV gap between J and R. More strongly, the two sources of discrepancy are asymptotically independent normal scores under H.

Use that report's assumptions and names: k=q−2, p_i=s_i/n, β=3n, with mean size over √q tending to c and reciprocal-size moment tending to η. H uses probabilities p_i. J uses p'_i=(βp_i−1)/(β−q), while R uses those same initial proportions in a Pólya draw of total initial weight β−q. On whole Prüfer words (equivalently whole block trees), the three pairwise limits are
```
TV(H,J) → 2Φ(√(η−1)/(6c))−1,
TV(J,R) → 2Φ(1/(6√2 c))−1,
TV(H,R) → 2Φ(√(η−1/2)/(6c))−1.
```
Thus heterogeneity only changes the discrepancy introduced by using the wrong initial port proportions. It does not change the distinguishability of the actual reinforcement from its calibrated independent null.

## Joint score proof

Under H set A=−∑_(t≤k)(1/p_(X_t)−q), the single-label correction, and B=∑_(t<u)(1_{X_t=X_u}/p_(X_t)−1), the centered pair count. The existing critical proof gives (A+B)/β for the linear term of log(dR/dH). The scores have covariance zero exactly, by conditional centering of the pair kernel. Their respective variances divided by β² tend to σ_A²=(η−1)/(9c²) and σ_B²=1/(18c²).

In fact (A,B)/β has a joint centered Gaussian limit with that diagonal covariance. For any fixed linear combination the sequential increments are the corresponding combination of −(1/p_X−q) and N_X/p_X−t, where N_X is the previous occupancy and t the number of previous draws. The unconditional fourth moments are O(q⁴). Replacing one past draw changes each later conditional second-moment term in L² norm by O(q): expand the squared affine weighted occupancy in its two affected coordinates, and use uniformly bounded moments of counts at those chosen coordinates, since p_i is of order 1/q. The summed conditional variance consequently has variance O(q⁵) by the same replacement bound as in the cited proof. The martingale CLT and Cramér–Wold give the claim (zero-variance combinations follow by the ordinary second-moment bound).

Direct Taylor expansion of the iid ratio for J gives log(dJ/dH)=A/β−σ_A²/2+o_P(1): the quadratic mean is k(∑1/p_i−q²)/β², its centered deviation is o_P(1) by bounded iid moments, and the total cubic remainder is O(q^(−1/2)). By the source expansion, log(dR/dH)=(A+B)/β−(σ_A²+σ_B²)/2+o_P(1). Accordingly the joint limiting densities relative to H are U and U·V, where U and V are independent mean-one lognormals, with log variances σ_A² and σ_B². Both actual likelihood ratios are uniformly integrable because they have mean one and converge in distribution to mean-one variables. For the middle gap, use the half-L¹ formula: it tends to (1/2) E[U|1−V|]=(1/2)E|1−V|. The other two follow the same way. The Gaussian integral is 2Φ(σ/2)−1.

This separates two implementable reads: correcting the baseline port weights, and testing repeated use beyond that calibrated baseline. It does not presume that conditioning on critical near-equal sizes is typical or that the model applies to actual primes.
