# Exponential moment budgets force the escaping height to be logarithmic

Fix 2/3<μ<1/sqrt(2 log 3), put δ=μ−2/3, and write F=2f₁/3 for the unconstrained one-hit ceiling. For fixed τ>0 let S_K be the limiting optimal calibrated score over cyclic integer tapes with E exp(τM)≤K. Then
```
lim_(K→∞) (log K)(F−S_K) = τFδ.
```
For asymptotically optimal tapes, set a=(log K)/τ and mark H={M≥sqrt(a)}. Then Pr(H)~δ/a, E[M 1_H]→δ, and M/a→1 in conditional L^p on H for every fixed p≥1. This is a statement about the tape optimization, not an exponential-moment estimate for primes.

## Upper construction for the optimal deficit

Join long regions of 011 and constant integer b=floor(a), with the latter of limiting density δ/(b−2/3). The mean tends to μ. The high region contributes at most Kδ/(b−2/3) to the exponential moment, so its full moment with the bounded low region is eventually below K. The score tends to (1−δ/(b−2/3))F+δ f_(2b²)/(b−2/3). The two interfaces disappear when the tape length tends to infinity.

## Lower bound and height rigidity

Write D=F−score, and consider D=O(1/a), as justified by the construction. The [clipping estimate](https://github.com/eliottcassidy2000/abstract-structures/blob/2ac7f22b73dfb5b0f65c3ed45f0eff7768e2af85/abstract-concepts/hardy-littlewood-microscopic-mean-escape-and-moment-gap.md) gives occupied density 2/3+O(D) and Pr(M≥2)=O(D). The mass at 2≤M<sqrt(a) is o(1), so the high set carries δ+o(1). With q=Pr(H), deletion of the high set as in the [sharp moment proof](https://github.com/eliottcassidy2000/math/blob/2425fca6e0e69f449afeedcb9520e958f2c5b51f/research/hardy-littlewood-microscopic-moment-gap-sharp-constant.md) gives D≥q(F−o(1)). Jensen conditional on H gives
```
K ≥ q exp(τ(δ+o(1))/q)
and thus τ(δ+o(1)) ≤ q log(K/q).
```
As q=O(1/a), q log(1/q)=o(1), yielding liminf aq≥δ and the sharp constant. For near equality aq→δ, so E[M/a|H]→1. For t≥1+ε and large K, conditional Markov gives
```
Pr(M/a>t | H) ≤ K^(1−t)/q.
```
Its integral against p t^(p−1) on [1+ε,∞) tends to zero. Therefore the upper tail vanishes in conditional L^p above 1+ε. The lower tail must vanish in probability because the conditional mean tends to one, and it is bounded. Sending ε to zero yields conditional L^p convergence. The order of limits is calibrated tape length first, then K.

The mechanism is the same two-stage process as the [higher-power moment law](https://github.com/eliottcassidy2000/abstract-structures/blob/76194a05f7fd5800f1ea7c5d5bfadeecb4672204/abstract-concepts/hardy-littlewood-microscopic-higher-moment-spike-law.md): the local inverse forces surplus onto rare sites, while the growth of the moment cost determines their admissible height. Here that price is logarithmic rather than a power of K.
