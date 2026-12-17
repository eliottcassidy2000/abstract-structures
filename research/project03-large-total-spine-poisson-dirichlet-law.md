# A large total marked-spine frontier splits into Poisson–Dirichlet proportions

Fix a limiting mark depth t in (0,1]. Let S be the total side load of the [limiting marked-spine process](https://github.com/eliottcassidy2000/abstract-structures/blob/b4a9ae6e91983c4e310438ba11e16c2ab0bcb/research/project03-marked-frontier-immigration-and-independent-gaussian.md) up to t. Write λ=π². Then
```
Pr(S>x) ~ 16 sin²(πt/2) · x exp(−λx).
```
Conditional on S>x with x→∞, the successive size-biased fractions of the remaining load converge to **independent Beta(1,2)** variables. Thus the ranked jump fractions converge to **Poisson–Dirichlet PD(0,2)** in the [GEM/PD convention of Pitman](https://www.dpye.iimas.unam.mx/ramses/reservado/Pitman.pdf#page=63). A large total is not the one-large-side-jump event: [that event](https://github.com/eliottcassidy2000/abstract-structures/blob/0ab2e99f2c53f181e311eca3c5449566b39b5ea5/research/project03-marked-frontier-largest-side-jump.md) has probability asymptotic to 2e^(−λx)/(λx), smaller by order x². The statements take the marked-spine scaling limit first and then let x grow.

## The first spectral mode gives the total tail

Integrating the spatial jump intensity over positions 0≤r≤t gives the jump-size density
```
ν_t(y)= (2/y) Σ_(j≥0) [exp(−λ_j y)−exp(−μ_j y)],
λ_j=π²(2j+1)²,   μ_j=λ_j/(1−t)².
```
Here exp(−μ_j y)=0 at t=1. The substitution is w=(1−r)^−2. In particular `y ν_t(y) ~ 2 exp(−λ y)`. Split the independent Poisson jumps into the j=0 contribution G and all others W. The first has Laplace transform `[(1+u/μ_0)/(1+u/λ)]²`. Put z=λ/μ_0. One copy of the ratio is a mixture of zero (weight z) and an exponential variable of rate λ (weight 1−z). Thus G is Erlang shape two with weight (1−z)², shape one with weight 2z(1−z), and zero with weight z². For W there is a finite exponential moment at every η<9λ: the finitely many low modes are harmless and the mean contribution of all high modes is summable by Σ λ_j^−1. Independence and the exact gamma tail give
```
Pr(G+W>x) ~ λ(1−z)² E[e^(λW)] · x exp(−λx).
```
For example, separate W>x/2 and W≤x/2, use its finite exponential moment at some η>2λ for the large part and dominated convergence for the small part. The amplitude equals 16 sin²(πt/2): multiply the known Laplace transform `[cosh((1−t)√u/2)/cosh(√u/2)]²` by (u+λ)² and approach u=−λ from above. Its limit is (16λ sin²(πt/2)); dividing by λ gives the survival amplitude.

## Size-biased discovery of the large pieces

Choose jumps in succession with probability proportional to their remaining sizes. On S>x the overshoot S−x is tight by the tail formula; in fact it converges to Exp(λ). Work on a compact subset of `a_i>0, A_j<1`, where a_i is the ith chosen jump divided by x and A_i=sum_(l≤i)a_l. The size-biased weight for an ordered list of physical jump sizes y_i is `product_i y_i/(S−sum_(l<i)y_l)`. The Poisson insertion formula leaves the remaining process with its original law. After dividing by Pr(S>x), replacing each denominator by `x(1−A_(i−1))` incurs o(1) on this compact set by the overshoot bound; first restrict to overshoot at most M. In the insertion integral this replaces the remaining tail at x(1−A_j) by its difference over a length-M interval, multiplying its leading term by 1−e^(−λM). The excluded probability in the exact size-biased sample tends to e^(−λM), so M can then tend to infinity.

Substitute y_i=x a_i in that insertion formula. The product y_i·ν_t(y_i) has leading term `2^j exp(−λ x A_j)`. The remaining total pays the tail ratio `(1−A_j) exp(λ x A_j)`. Therefore the joint density of the first j proportional sizes converges on compact interiors to
```
2^j (1−A_j) / product_(i=0)^(j−1) (1−A_i),   A_0=0.
```
Changing variables to fractions of the **remaining** load, `b_i=a_i/(1−A_(i−1))`, cancels the denominator with the Jacobian and gives `product_i 2(1−b_i)`. This integrates to one, so no mass is lost at the boundaries. Using S rather than x in the fractions has no effect. Finally the remaining fraction after j picks has limiting mean (2/3)^j; this controls the tail of the sequence and allows decreasing rearrangement. That is the asserted ranked limit.

Thus the [root-local extreme](https://github.com/eliottcassidy2000/abstract-structures/blob/0ab2e99f2c53f181e311eca3c5449566b39b5ea5/research/project03-marked-frontier-largest-side-jump.md) and the large-total load describe different marks. The latter keeps many compatible jumps with the same leading spectral rate. The [joint Gaussian factorization](https://github.com/eliottcassidy2000/abstract-structures/blob/87607150031f19ff54be843f3984ad6027b06fd1/research/project03-joint-rare-frontier-and-gaussian-internal-probe-law.md) motivates separating these marks from the internal count, while the [weighted endpoint local law](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md) illustrates why the mark must be transported before normalizing. No claim is made for simultaneous finite-depth and extreme-threshold limits, or for an actual arithmetic rotation.
