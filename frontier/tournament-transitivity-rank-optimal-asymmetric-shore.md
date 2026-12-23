# The hardest two-shore transitivity cut is asymptotically 31.315%–68.685%

The [exact Eulerian rank formula](https://github.com/eliottcassidy2000/math/commit/84d0388bdf32231650326850c3e0f989dd73a754) for the marked two-observer tournament-transitivity matrix gives rank R(a,b)=a!b! Pr(D_a≤b), for a≥b and D_a the descent count of a uniform a-permutation. For n=a+b and any rank-maximizing choice b_n, we obtain
```
b_n/n → 0.313148738998...
max_b R(n−b,b) = n! exp(−0.629623423533... n + o(n)).
```
The constants below are defined by a unique analytic root, not fitted to the finite ranks.

The Eulerian cumulative formula equals Pr(U₁+⋯+U_a<b+1) for independent uniform [0,1] variables, by inclusion-exclusion on a simplex in the cube. Put c=b/n, x=c/(1−c), H(c)=−c log c−(1−c)log(1−c), and M(θ)=(exp θ−1)/θ. For c<1/3 the exponential-tilt large-deviation estimate gives
```
−(1/n) log(R/n!) → H(c)+(1−c) I(x),
I(x)=θx−log M(θ),    (log M)'(θ)=x, θ<0.
```
The tilt upper bound is Markov's inequality; for the lower bound tilt to any mean just below x and retain a fixed narrow interval about that mean using the law of large numbers, then send the width and mean difference to zero. This also proves the limit along any sequence c_n→c in the interior by sandwiching. For 1/3≤c≤1/2 the rate is H(c) alone; at 1/3 the left rate tends continuously to zero. If c_n→0 the rate diverges, by R≤b!(b+1)^a from the unrestricted simplex bound and Stirling. Therefore compactness reduces maximizing sequences to minimizing the displayed rate.

Its derivative on c<1/3 is −log x+log M(θ)+θ. This expression is strictly increasing with θ: x' is the tilted variance, bounded by x(1−x), so the derivative is 1+x−x'/x≥2x>0. Its limits at θ→−∞ and θ→0 are −∞ and log 2. There is exactly one minimum, and the entropy rate increases on the remaining interval [1/3,1/2]. Solving x=exp(θ)M(θ) gives θ=−0.531453573315..., x=0.455919289631..., and the values stated above. Thus the n=8 asymmetry is a genuine large-n effect, rather than a finite fluctuation, and the result remains field-independent through the original rank formula.

Archive joins: [Eulerian shear duality](https://github.com/eliottcassidy2000/math/commit/9d544eb5823da77ebd0d189e7648d06a071ae169) retains the descent coordinate; [hidden tiling order](https://github.com/eliottcassidy2000/math/commit/3156c0065c1f858c4b33399f4888b71917547644) motivates the precise two-view cut rather than unlabeled rank; [signed descent correction](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45) is another instance where retaining the named descent layer matters. This concerns the maximum rank over this specific transitivity family, not a general circuit lower bound.
