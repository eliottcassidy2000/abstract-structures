# Optimal quadratic triangle predictor for random Hamilton path counts

For a random labeled tournament set R=H/(n!/2^(n−1)), W=4C₃−binom(n,3), and a=2/(n)_2. Use the [even path-block Fourier expansion](https://github.com/eliottcassidy2000/math/blob/e027a2e812c4389131a2621418b3c72f584fd23a/research/random_tournament_hamilton_paths_triangle_fourier_expansion_20261213.md). A physical topology does not determine H, but here one can price how well a degree-two polynomial in the triangle count predicts it.

The exact centered quadratic coordinate orthogonal to W is
```
Q = W² − E W² + 2(n−4) W.
```
The least-squares predictor among all real polynomials in W of degree ≤2 is 1+aW+βQ, with β=Cov(R,Q)/Var(Q)=2/(n)_4+O(n^−5). Its error satisfies
```
lim n³ E[(R−1−aW−βQ)²] = 52/3.
```
This is an optimum over quadratic predictors, not a lower bound for arbitrary functions of the triangle count.

**Orthogonalization.** Each signed wedge is a Fourier support in W with coefficient ±1. In W² its two-edge coefficient can arise only from wedges sharing an edge. For a target wedge with center v and two incident edges, the cancelled edge can be one of the n−3 other edges at v (opposite sign to the target) or the single edge completing its triangle (same sign). Both orders of the pair contribute, so the wedge projection is −2(n−4)W exactly. The remaining two-edge supports are disjoint edges, have bounded coefficients, and contribute O(n⁴) squared norm to Q. The constant term was removed by centering.

**Coefficient fit and remainder.** Vertex-disjoint pairs of wedges have coefficient ±2 in Q and ±4/(n)_4 in R with the same sign. They have on the order of n⁶ supports. All other supports of Q have squared norm O(n⁵), and the only additional degree-four intersection with R is the individual four-edge path, contributing O(n) to the covariance. These estimates give the stated β. After subtracting βQ the disjoint-pair residual contributes O(n^−4) squared norm.

The remaining leading degree-four supports are four-edge trees on five vertices. A four-edge path or a fork with degrees 3,2,1,1,1 decomposes into two wedges in one way; a four-leaf star decomposes in three equally signed ways. There are respectively (n)_5/2, (n)_5/2, and (n)_5/24 supports. In R only the path occurs, with coefficient ±2/(n)_4. In Q the absolute coefficients are 2,2,6 respectively, with sign matching R for the path. Thus the three limiting squared-error contributions are 2,8,6. Four-edge supports on fewer vertices contribute O(n^−4). At Fourier degree six, the three disjoint wedges contribute a further 4/3 in the same normalization, because there are (n)_9/(2³·3!) supports with coefficient magnitude 2³/(n)_6. All other degree-six terms and all higher terms are O(n^−4) in squared norm by the block count and geometric tail in the primary note. Summing gives 52/3.

As another direct consequence of summing the Fourier norms, Var(R)=2/n−14/(3n³)+O(n^−4); the 1/n² coefficients of the wedge and two-wedge terms cancel. The wedge projection accounts for fraction 1−1/n+4/(3n²)+O(n^−3) of the variance. Direct Fourier support enumeration at n=5,8,12 checked the wedge projection and the three tree coefficients above.
