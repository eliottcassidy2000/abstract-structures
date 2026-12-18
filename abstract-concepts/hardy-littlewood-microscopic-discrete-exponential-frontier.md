# The exponential escape frontier has a lattice phase

Fix the intermediate microscopic calibration b=2/3<μ<1/sqrt(2 log 3), with δ=μ−b and unconstrained one-hit ceiling F=2f₁/3. Fix τ>0 and let S_K be the limiting supremum at mean μ and exponential moment E exp(τM)≤K. Put B=1+b(exp(τ)−1), the exponential moment on the periodic 011 background. Write L(h) for linear interpolation of exp(τj) at integer j. For large K solve
```
K = B + δ (L(h)−B)/(h−b),   P = δ/(h−b).
```
The solution h is unique for large K: L is convex, strictly changing slope at the integers, and the secant slopes from (b,B) are strictly increasing above 1. In fact
```
0 ≤ FP − (F−S_K) = O(K^(−c))
```
for some c>0 depending on μ and τ. Thus the phase is not just a correction in the auxiliary height: it determines the optimum to all logarithmic orders. This refines the [leading exponential law](https://github.com/eliottcassidy2000/abstract-structures/blob/81fe27afd9ffc8e17133ac7d3abf7e595b4a0f6f/abstract-concepts/hardy-littlewood-microscopic-exponential-tail-escape.md).

Use the three long regions 011, floor(h) and ceil(h), with high density P and high mean h. Their moment is K by construction and their limiting score is at least (1−P)F. As usual, approximate proportions using moment slack first. For the reverse bound adapt the [residual-deficit integer chord](https://github.com/eliottcassidy2000/math/blob/ce6e7ce4baa97c2d0d7ce553b73d28fa1ebfa010/research/hardy-littlewood-microscopic-discrete-second-moment-frontier.md). Delete counts at least A=floor(εh), for small fixed ε, let q be their density and d the compressed tape's own deficit normalized by original length. Then D≥Fq+d−3qf_A. The low mean e₁ is at most b(1−q)+CAd by clipping. Its exponential moment e_E is at least B(1−q)−Cd, since exp(τM)≥1+(exp(τ)−1)1_(M>0), and occupancy differs from b by O(d) in the compressed tape (using original-length normalization).

Set a=floor(h), α=exp(τ(a+1))−exp(τa), and β=exp(τa)−αa. At every integer count the exponential lies above the affine line αM+β. Applying it only to high sites yields
```
K ≥ B+αδ−Qq−C(1+αA)d,   Q=α(a−b)−exp(τa)+B.
```
The three-region construction attains the chord equality, so K=B+αδ−QP. Since Q/(αh)→1, choose ε so the residual term costs at most d/2 after multiplying by F/Q. Then D≥FP−3f_A. Because h~log(K)/τ, this error is O(K^(−c)) for some c>0.

For the explicit phase put θ={h} and g(θ)=(1−θ)exp(−τθ)+θ exp(τ(1−θ)). The interpolation is L(h)=exp(τh)g(θ). Taking logarithms of the budget, with log(h−b)=log log K−log τ+o(1), gives
```
τ(h−b) = log K + log log K − log(τδ) − τb − log g(θ) + o(1).
```
Accordingly the first lattice correction to the deficit, relative to the continuous version of the interpolation, is +Fτδ log g(θ)/(log K)^2+o((log K)^−2). The fractional phase vanishes at an integer height and is positive strictly between integers. This is a statement about the tape model only; it assumes no exponential-moment estimate for actual prime blocks.
