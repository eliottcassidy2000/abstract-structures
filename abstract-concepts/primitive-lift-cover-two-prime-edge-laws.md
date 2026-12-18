# A covered primitive chart has two different prime edges

Work in the independent-prime offset model, with N surviving cells after primes ≤L and fixed dimension m≥2. Take the dyadic modulus to infinity first. Use [Cauchy's relative injection comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/484a069b4238e989d4d14408fb7363c3de44ac50/sources/primitive-lift-cover-multiplicity-and-spare-prime-law.md): conditional on a cover there is a unique witnessing injection with probability 1−o(1), and the planted law differs in total variation by o(1). Its selected primes J are independent Bernoulli draws with q_p=(1+(p/W)^m)^(-1), p>L, conditioned on |J|=N. Here W is fixed by Σq_p=N and W∼N log N/c_m, c_m=π/[m sin(π/m)].

Define prime edge scales A,B by
```
 (m−1) A^(m−1) log A = W^m,
 B^(m+1) = (m+1) W^m log B,
```
taking the large solution for B. If U=max J and V=min{p>L:p notin J}, then for x,y>0,
```
 P(U≤Ax, V>By | cover) → exp(−x^(1−m)−y^(m+1)).
```
Thus the largest used prime has a Fréchet limit and the first missed prime has a Weibull limit, independently. For pairs the maximum has tail distribution exp(−1/x), even though a random witness lies on the much smaller scale W.

## Proof

We have A/W→∞ and B/W→0. Also L=o(B), since N∼δ_m L^m and m/(m+1)>1/m for m≥2. Prime-number summation gives
```
 Σ_(p>Ax) q_p → x^(1−m),           max_(p>Ax) q_p→0,
 Σ_(L<p≤By) (1−q_p) → y^(m+1),     max_(L<p≤By) (1−q_p)→0.
```
The two edge intervals are disjoint eventually, so their independent unconditioned zero-count probabilities multiply and give the displayed expression. For the upper edge this uses q_p∼(W/p)^m and Σ_(p>A)p^-m∼A^(1−m)/[(m−1)log A]. For the lower edge use 1−q_p∼(p/W)^m and Σ_(p≤B)p^m∼B^(m+1)/[(m+1)log B]. The omitted primes ≤L contribute o(1).

To condition on the total count N, prescribe every Bernoulli variable on both edges: all upper draws fail, all lower draws succeed. Relative to their combined mean this fixes their count with an O(1) displacement, and their combined variance is O(1). The untouched center keeps variance Θ(N). The local central limit comparison used in the relative injection result applies directly: the centered characteristic product on |t|≤V^(-2/5) is exp(−Vt²/2+O(V|t|³)), an O(1) shift contributes 1+o(1) near zero, and off that range the modulus is exponentially small in V^(1/5). Consequently the probability the center lands at its required count is asymptotic to the unconditional probability of total N; conditioning does not change the limit. The same argument with just one edge verifies the individual margins. Transfer back from the planted measure via the o(1) probability of extra hits.

The inverse temperatures of the two ends differ: small primes are almost mandatory rather than rare, whereas extremely large primes are almost never used. Treating the entire saddle as a cutoff loses both effects. These are witness-prime statistics under a random marked obstruction, not deterministic height bounds for arithmetic sections.
