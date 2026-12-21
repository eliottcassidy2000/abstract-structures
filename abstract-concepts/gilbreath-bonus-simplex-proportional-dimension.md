# In growing dimension the last bonus split is exactly balanced

This extends the [fixed-dimensional bonus-simplex transition](https://github.com/eliottcassidy2000/abstract-structures/blob/91bc8493d8dedb86c28204806217c8b928137abe/abstract-concepts/gilbreath-bonus-simplex-width-transition.md). Write T(n)=binom(n+d,d), let L be the total width, and put b=floor(L/2). For the bonus model T(L−v)(T(v)+c), the last positive split tying the concentrated split maximizes

$

 C(v)=\frac{T(L-v)T(v)-T(L)}{T(L)-T(L-v)},\qquad 1\le v\le b.

$

If d/L tends to a fixed positive rho, the unique maximizing positive width is **exactly b** for all sufficiently large L, not merely asymptotic to L/2. Moreover the critical bonus C(b) is asymptotic to T(b)T(L−b)/T(L). Its exponential rate per unit L is

$

 2f_\rho(1/2)-f_\rho(1),\quad
 f_\rho(x)=(x+\rho)\log(x+\rho)-x\log x-\rho\log\rho.

$

## Proof

Set P(v)=T(L−v)T(v), M=T(L), r(v)=T(L−v)/M. The balancing ratio is

$

 \frac{P(v+1)}{P(v)}-1=
 \frac{d(L-2v-1)}{(v+1)(L-v+d)} .

$

For 0 ≤ v < b this is uniformly at least A/L, with A>0 when d/L stays in a compact positive interval. In addition, r(v) ≤ (L/(L+d))^v ≤ q^v for a constant q<1, by multiplying the consecutive ratios T(n−1)/T(n).

Choose a=ceil(B log L) with B large enough that q^a≤L^-3. On a≤v<b, either P(v)≤M (so the candidate cannot beat the eventual positive value at b), or multiplying by 1+A/L increases P(v)−M by at least the same relative factor. Meanwhile the denominator M(1−r(v)) can increase by a factor no more than 1/(1−L^-3). Thus C(v) increases strictly for all competing candidates in this range.

On 1≤v<a we have 1−r(v)≥1−q and P(v)≤P(a). Consequently C(v)≤P(a)/(M(1−q)). But P(a)/P(b) is exponentially small: the displayed ratio is bounded below by 1+epsilon on [L/4,L/3], a positive proportion of steps between a and b. The same interval shows M/P(b)=P(0)/P(b) is exponentially small. Therefore no v<a wins, and C(b)~P(b)/M. Stirling's formula gives the displayed exponential rate for d/L→rho. This concerns the abstract simplex bonus model, not a new prime observation theorem.
