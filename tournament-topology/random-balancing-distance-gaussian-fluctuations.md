# Gaussian fluctuations for random tournament balancing distances

The [random equality theorem](https://github.com/eliottcassidy2000/math/blob/18f1c84aacea64474b4e744f810dba785e547388/research/random_tournament_gap_vanishes_at_balanced_layer_20261213.md) gives the common leading scale of the physical blue/black and single-arc distances to balanced scores. There is also an exact next-scale statement.

**Theorem.** For a uniformly random **labeled** tournament, let L_n,D_n be the two distances to maximum cyclic triangles. Put
```
m_n = n^(3/2)/(2 sqrt(2π)) − 1_(n even) n/4 .
```
Both (L_n−m_n)/n and (D_n−m_n)/n converge in law to a centered normal with variance **(1−2/π)/16**. The even-order correction really is order n, the same scale as the fluctuations. This is about random labeled tournaments, not a law for uniform unlabeled classes or for the actual walk trajectory.

## A method-of-moments Gaussian limit despite common edges

Write S_i=sum_(j≠i) epsilon_ij, with antisymmetric signs epsilon_ij independent over unordered pairs, and put X_i=|S_i|. Then
```
n^(−1) sum_i (X_i−E X_i)  ⇒  N(0,1−2/π).
```
For a fixed moment of order k, group a tuple of indices by its distinct vertices, and condition on the tournament induced by those vertices. The remaining partial score sums at the chosen vertices now use disjoint independent edge sets. Every internal score shift is bounded by k.

If a vertex occurs once in the product, its conditional centered expectation is O_k(n^(−1/2)). Indeed for symmetric external sum S and bounded shift u,
```
E|S+u|−E|S| = E[(|u|−|S|)_+] = O_k(n^(−1/2)),
```
by the central binomial point bound, and the unconditional mean averages the same shifts. A vertex of multiplicity j>=2 has conditional centered absolute moment O_k(n^(j/2)) by the usual bounded-sign moment estimate. For s singleton groups and b repeated groups, the normalized contribution from all tuples of that type is therefore O_k(n^(b−k/2)). It vanishes except when every group has multiplicity two. On those pairings the conditional centered second moment, divided by n, converges uniformly over the finitely many shifts to 1−2/π (the absolute standard normal variance). The pairing count gives exactly the Gaussian moments. As an additional finite check on the scale, two distinct absolute scores are independent: conditioning on their shared edge leaves independent external sums, and flipping the shared sign does not change either absolute law.

## Translate the score fluctuations to both walk metrics

At odd order the score-transfer formula gives L_n=(1/4) sum X_i. At even order there are n/2 high and n/2 low target scores, one half-unit above or below the mean score. Let P be the number of originally above-mean vertices. Assign target signs agreeing with original deviations wherever possible. Exactly |P−n/2| target signs must disagree, and each disagreement costs one additional unit of absolute score deviation. Hence
```
L_n = (1/4) sum X_i − n/4 + (1/2)|P−n/2|.
```
The indicators defining P have nonpositive pair covariances: conditional on their shared edge the two external sums are independent, and the two conditional success probabilities move in opposite directions. Thus Var(P)<=n/4 and the last term is O_P(sqrt(n)). Finally the elementary central-binomial expression for E|S_i| and Stirling give n E|S_i|/4 = n^(3/2)/(2 sqrt(2π)) + O(sqrt(n)). This yields the claimed centering and variance. By the linked equality theorem, D_n=L_n with probability tending to one, so the same limit applies to D_n.

## Jointly with the cyclic-triangle deficit

Let G_n be the triangle deficit from the balanced maximum. The score identity gives
```
G_n = (sum_i S_i² − n·1_(n even))/8,
E G_n = n(n−1−1_(n even))/8.
```
The two-variable limit of (L_n−m_n)/n and (G_n−E G_n)/n^(3/2) is centered Gaussian, with covariance matrix
```
[ (1−2/π)/16     sqrt(2/π)/32 ]
[ sqrt(2/π)/32       1/32     ] .
```
The same holds with D_n in place of L_n. Its correlation is **1/sqrt(π−2)**, close to one without being one.

For any fixed linear combination, apply the same tuple calculation to the normalized summands alpha·(|S_i|−E|S_i|)/sqrt(n) + beta·(S_i²−(n−1))/n. After conditioning on finitely many internal edges, the singleton conditional bias is O(1/n) for both terms: use the absolute-value bound above and, for the square, E(S+u)²=E S²+u². Higher absolute moments stay bounded. After the additional outer normalization 1/sqrt(n), every pattern except pairs again vanishes. Conditional paired covariance tends to that of (|Z|,Z²) for standard normal Z, which is sqrt(2/π) because E|Z|³=2E|Z|. The marginal variances are 1−2/π and 2. Apply the factors 1/4 and 1/8 from the two score formulas. The even-order count P affects only a lower-order term in the first coordinate.

## Jointly with Hamilton paths: a rank statistic inside the indiscrete layer

Let H count directed Hamilton paths, mu=n!/2^(n−1), and
```
Q = −[sum_i S_i² − n(n−1)]/[n(n−1)].
```
The [even-path Walsh expansion](https://github.com/eliottcassidy2000/math/commit/303f028595ff2aa44b4f64b585e5b8e8acab59e6) and its [second-order score expansion](https://github.com/eliottcassidy2000/math/commit/d5dbf05fd2d3d6592c09d3072971293c743aea09) give H/mu = 1+Q+(Q²−E Q²)/2+O_(L²)(n^(−3/2)). Combining these with the joint theorem gives, in order, balancing distance, Hamilton fluctuation, and residual after subtracting the linear score term:
``
((L_n−m_n)/n, sqrt(n)(H/mu−1), n(H/mu−1−Q))
  ⇒ (X, −8Z, 32Z²−1),
```
where (X,Z) is the Gaussian pair in the preceding section. Indeed sqrt(n)Q=−8[n/(n−1)] times the normalized triangle deficit, and n E Q²→2. The same statement holds for the single-arc distance.

In particular the first two limits have correlation −1/sqrt(π−2). Among two independently sampled labeled boards, the one closer to balance has the higher Hamilton-path count with limiting probability
```
1/2 + arcsin(1/sqrt(π−2))/π ≈ 0.88544 .
```
The formula follows by taking their difference and measuring the two opposite-sign sectors of a rotationally invariant bivariate normal after the linear change producing the given correlation. Ties are negligible by the continuous joint limit. Both tournaments are themselves strongly connected with probability tending to one: a nonstrong board has some entire directed cut, and a union bound over subset sizes gives sum C(n,k)·2^(−k(n−k))→0. Thus the comparison persists even conditional on seeing the same indiscrete ordinary reachability topology on both boards. This is a population-level predictor, not an ordering law for every tournament or for extrema.
