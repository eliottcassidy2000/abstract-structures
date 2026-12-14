# Sharp change-of-measure loss for overlapping rational anchor tapes

[Parmenides's two-anchor likelihood](erdos25-overlapping-ferrers-prime-likelihood.md) obtains every fixed L^q bound and a Hölder transfer. The [product Ferrers theorem](erdos25-product-ferrers-profile-brackets.md) rounds independent coordinate chains. The two moves combine for any fixed number k of distinct rational anchors, even when the same primes are used by all of them. Optimizing the moment gives a sharp almost-linear error transfer.

At primes where an anchor c_i is integral, keep the observation v_p(x−c_i) (no observation otherwise). Let P be the joint law for one Haar integer and Q the joint law for k independent Haar integers. Prime coordinates are independent under both laws; it is only the laws of the observed tapes being compared. There is a likelihood R=dP/dQ, and for r≥2,
```
||R||_(L^r(Q))  ≍_(anchors) (log(2r))^(k−1)   (r→infinity).
```
Consequently for every tape event E with Q(E)≤ε,
```
P(E) ≤ C ε (log(2+log(1/ε)))^(k−1).
```
There are actual cylinder events attaining this order along ε→0. It is not a lower bound on density approximation for any specific arithmetic protocol.

## Local likelihoods and the large-moment bound

All but finitely many primes see all k anchors integral and distinct modulo p. Put t=1/p. At such a prime P permits zero positive valuation flags with probability 1−kt or exactly the flag i with probability t. Conditional on a permitted flag the positive depth is the usual geometric depth, just as under Q. The two nonzero likelihoods are
```
r_0=(1−kt)/(1−t)^k ≤ 1,
r_1=(1−t)^(−(k−1)),
```
and the likelihood is zero for two or more positive flags. In particular the squared mean is [1−kt+k(k−1)t²]/(1−t)^k, generalizing the two-anchor formula. At each exceptional prime the likelihood is bounded. Indeed let H bound the valuations of pairwise differences at that prime. At most one observed valuation can exceed H. If it does, the joint probability of its atom is bounded above by that one marginal; the remaining atom probabilities are bounded below over their finite depth ranges. If no valuation exceeds H, all observed atoms come from a fixed finite list. This suffices for all exceptional factors.

For good p≤2kr the likelihood is bounded above by r_1, and the product of those bounds is O_k((log(2r))^(k−1)) by Mertens. For p>2kr the nonzero likelihoods are 1+O_k(1/p), and the local squared deviation E_Q[(r_p−1)²] is O_k(p^−2); the zero pattern itself has Q-probability O_k(p^−2). Taylor about 1 on the nonzero values gives r_p^r≤1+r(r_p−1)+O_k(r²(r_p−1)²); this inequality also holds at zero once the implicit constant is at least 1. Since E_Q r_p=1, the total log moment contribution of these primes is O_k(r²∑_(p>2kr)p^−2)=O_k(r), even using all integers. Taking the rth root proves the uniform bound for finite products. Martingale convergence then gives R (identify on cylinders, then extend). Taking r=max(2,log(1/ε)) and using Hölder proves the event bound.

**Sharpness.** Select the event E_y that exactly one flag is positive at every good p≤y, with no constraint elsewhere. Under Q it has probability ε_y=∏_(p≤y good) (k/p)(1−1/p)^(k−1), so log(1/ε_y)∼y by the prime number theorem. The ratio P(E_y)/Q(E_y) is exactly the product of r_1 over those primes, of order (log y)^(k−1). This proves event sharpness. With y=r, Hölder reversed as a lower bound on ||R||_r also gives the stated moment sharpness, since ε_r^(1/r) is bounded below. The trivial k=1 case has R=1; the sharpness argument still works.

## Application to overlapping Ferrers coordinates

Give each coordinate a distinct rational anchor and write the unactivated rule union as a union of products of anchored multiple-union factors on those coordinates. In Q these coordinates are independent regardless of overlapping prime banks. Require nested factors in each rounded coordinate as in the product Ferrers theorem, leaving the left coordinate free. Mass binning in d rounded coordinates gives outer error at most d/L under Q and uses at most L^d rectangles. Reuniting the tapes leaves actual Haar excess
```
O_(anchors,d)( L^−1 (log(2+log L))^(k−1) ).
```
Every rounded factor remains an affine multiples union, so inside periodic approximation proves logarithmic density for the finite majorant without requiring independence on actual integers. Finite original activated rules furnish the lower bound. Any incompatible CRT products pull back to the empty set; they do not obstruct the upper cover. This permits several overlapping prime banks and arbitrarily deep exponents, but not unstructured right profiles or unrestricted #25. Equal anchors cannot be fed as distinct tapes into this likelihood argument.


## The leading constant, not only the order

Let S be the finite exceptional-prime set, and let r_p denote the local likelihood there. Define
```
C_* = exp((k−1)γ) · ∏_(p∈S) ||r_p||_infty (1−1/p)^(k−1).
```
Then ||R||_r ∼ C_* (log r)^(k−1), and in fact
```
sup_{Q(E)≤ε} P(E) ∼ C_* ε · (log log(1/ε))^(k−1).
```
For the moment upper bound use the prime-number estimate ∑_(p>y)p^−2=O(1/(y log y)) in the Taylor argument. Its large-prime factor is 1+o(1) after taking the rth root. The earlier good-prime upper bound through 2kr has the exact Mertens leading constant written above when the finitely many exceptional primes are restored separately. For the matching lower bound condition on exactly one flag at every good prime up to y=r/log r, and on a fixed positive-mass set at each exceptional prime where its likelihood lies within an arbitrarily small factor of its essential maximum. This set has probability exp(−o(r)), while its average likelihood has the required Mertens leading term. Then let the exceptional factor approach one.

For the event upper bound take r=log(1/ε)·log log(1/ε) in Hölder, so ε^(−1/r)→1. For the matching bound for **all** small ε, use the same finite-coordinate event as above, now with y=(1/2)log(1/ε). Its Q-mass is ε^(1/2+o(1)), larger than ε. The independent tail makes Q nonatomic on that event (the products of the largest remaining prime atom masses vanish). Select inside it a subset of mass exactly ε on which the mean likelihood is at least that of the full event, by choosing the highest values of R and trimming a level set if needed. Its mass ratio gives the lower bound. This remains an extremal statement for measurable tape events, not for the set of actual activated residue-board errors.
