# Higher moments fix both the price and the height of microscopic escape

Fix the intermediate calibration 2/3<μ<1/sqrt(2 log 3), let δ=μ−2/3, and use the one-hit score f_j=(j/(2μ²)) exp(−j/(2μ²)). Its unrestricted ceiling is F=2f₁/3. For any fixed real p>1 let S_(K,p) be the limiting supremum of calibrated cyclic scores subject to E M^p≤K. Then
```
lim_(K→∞) K^(1/(p−1)) (F−S_(K,p)) = F δ^(p/(p−1)).
```
In asymptotically optimal tapes the rare high blocks have a forced height scale: condition on M≥a^(1/2), where a=(K/δ)^(1/(p−1)). Their density is (δ+o(1))/a, and M/a converges in conditional L^p to 1. This pins the height and density but does not assert a unique spatial arrangement.

For the construction, mix long periodic 011 and one long interval of constant integer height b=(1−o(1))a chosen just below the moment budget. The high fraction is δ/(b−2/3), and its score tends to zero. The interfaces cost nothing in the limiting supremum. To ensure the budget, for example take b=floor(a(1−a^(−1/2))); the normalized high moment falls below K by order K/sqrt(a), larger than the O(K/a)+O(1) corrections.

For the lower bound use the [second-moment proof's deletion argument](https://github.com/eliottcassidy2000/math/blob/2425fca6e0e69f449afeedcb9520e958f2c5b51f/research/hardy-littlewood-microscopic-moment-gap-sharp-constant.md), which itself does not require a second moment. Near the optimum the deficit D is O(1/a). Clipping gives occupied density 2/3+O(D) and Pr(M≥2)=O(D). Thus sites with 2≤M<sqrt(a) carry o(1) mass and the sites H with M≥sqrt(a) carry δ+o(1). If their density is q, Hölder gives
```
δ+o(1) ≤ K^(1/p) q^((p−1)/p).
```
Deleting the high sites leaves a shorter cyclic tape with ceiling F; a removed-window score was zero or at most f_floor(sqrt(a)), and at most three old windows touch each deleted site. Hence D≥q(F−o(1)). This gives the exact constant.

For the rigidity claim near equality gives q~δ/a from the two bounding inequalities. Consequently E[M/a | H]→1, and E[(M/a)^p | H]≤K/(q a^p)→1. Jensen gives the reverse inequality asymptotically. The nonnegative convexity gap t^p−1−p(t−1) therefore has vanishing expectation. It is positive away from t=1 and asymptotic to t^p at infinity, implying convergence in probability and uniform tail control, hence the asserted L^p convergence.

This is a model sharpness at fixed p as K grows, not an estimate of the score of actual prime blocks or a bound uniform in p.
