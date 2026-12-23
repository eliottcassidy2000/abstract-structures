# Andrica: a three-child gap certificate and the exact zero-phase budget

Andrica at a prime p is equivalent to a prime in (p,(sqrt(p)+1)^2). The usual RH-based [Fourier prime-gap bound](https://arxiv.org/abs/1708.04122) gives O(sqrt(p) log p), not this. Cramér's conjectural O(log² p) scale would give an eventual tail, but its unquantified cutoff does not by itself check the finite remainder. A sufficient explicit version is g(p)≤4,000,000 log²p for every p≥B=1.836·10^19: from B onward 2sqrt(p)/log²p increases and is already >4,000,000. [Visser's finite gap audit, §6](https://www.mdpi.com/2227-7390/6/12/289) covers all p<B.

## A joint cubic test, with an explicit threshold

Put H=sqrt(X), h=H/2 and θ(y)=sum of log p over primes p≤y. Write
```
D(u) = max(0, h − (θ(u+h)−θ(u))),
J(X) = ∫_X^(3X) D(u) D(u+h) D(u+2h) du.
```
If Andrica fails at any p in [X,2X] with X≥4, then for all u∈[p,p+H/2] the three consecutive children are simultaneously empty: their last endpoint is at most p+2H < p+2sqrt(p)+1. All such u are inside [X,3X], and the first interval excludes p even at u=p. Consequently
```
J(X) ≥ (H/2)(H/2)^3 = X²/16.
```
This is a lossless implication from one physical parent gap to a positive **joint** statistic. Multiplying averages or cancelling signed products would not establish the bound in the opposite direction. Among three equal child lengths h in a parent of length 2H, this choice maximizes the guaranteed witness (2H−3h)h³. The same argument with h=o(H) gives scale ~2Hh³; a Gaussian-scale cubic upper bound would then suffice already at h≫X^(1/3)log X.

Thus J=o(X²) would prove eventual Andrica. A quantitative version gives the whole conjecture: **if** J(X)≤35 X(h log X)^(3/2) for every X≥B, it overlaps Visser's audit. Indeed the competing threshold constant is 2^(3/2) X^(1/4)/(16(log X)^(3/2)), increasing for log X>6 and greater than 35 at B. The hypothesis can be imposed only at X=B·2^j, j≥0. No such bound has been proved here. Hölder reduces it to upper bounds for one-sided cubic moments, and a conjectural square-root-scale fourth moment would also suffice (convert ψ to θ, since the prime-power difference in these windows is O(log²X)). [Montgomery–Soundararajan](https://arxiv.org/pdf/math/0409258) Conjecture 1 predicts the required fourth-moment scale; their Theorem 3 only reaches H≤N^(1/K) at moment order K. It does not provide the fourth-moment bound at sqrt(N), or even the log-beyond-N^(1/4) window identified by the peer fourth-moment calculation.

## RH phase budget at precisely the Andrica scale

Let x=p+sqrt(p), t=log x, a=log(1+1/sqrt(p)), and W(v)=(1−|v|)_+. The exact log-domain endpoints of W((log n−t)/a) are p and (sqrt(p)+1)^2. Test the von Mangoldt sum with weight n^(-1/2)W. In the standard [Mellin explicit formula](https://arxiv.org/pdf/1708.04122), its pole term is
```
a sqrt(x) (sinh(a/4)/(a/4))² = 1+O(p^(-1)).
```
Under RH the zero contribution subtracted from it is
```
Z(p)=a ∑_γ cos(γ t) sinc²(aγ/2),  sinc(y)=sin(y)/y,
```
where all signed ordinates are included with multiplicity. The trivial-zero contribution is o(1) (Mellin mass is supported at n≈p). On a failed interval the weighted prime-power contribution is O(log²p/sqrt(p)): each exponent k≥2 has at most O(1) bases in the interval, by the kth-root derivative, and there are O(log p) exponents. Thus a failure requires Z(p)=1+o(1). In particular RH plus a uniform upper bound Z(p)≤1−η for some fixed η>0 for all sufficiently large primes proves eventual Andrica. This is a phase condition, not a consequence of the location of the zeros alone.

The Riemann–von Mangoldt count gives a ∑_γ sinc²(aγ/2)=log(1/a)+O(1) before the cosine phases: integrate the counting density for both signs and use ∫_0^∞sinc²(v/2)dv=π. So absolute values restore order log p. The exact triadic refinement of the same tent is
```
W(v) = ∑_{j=−2}² (1−|j|/3) W(3v−j).
```
Its five overlapping hats are needed for the linear tent, whereas the three disjoint physical children above give a positive multiplicative test. Neither refolding a single tent nor recursively counting empty children saves a log without joint arithmetic control.

## Archive links

* The [Gilbreath rigid-core physical-price bound](./gilbreath-sharp-cap-uniform-physical-price.md) likewise turns one local condition into a long run of related witnesses; prime adjacency, not just modular admissibility, remains essential.
* The [Pascal decimation constant mode](../abstract-concepts/pascal-decimation-rank-and-constant-mode.md) distinguishes the protected main term from an averaged cancellation. On the Mellin side the pole is the protected unit signal.
* The [binary carry cylinder and wheel-independent width](../abstract-concepts/binary-carry-cylinders-and-wheel-independent-widths.md) separates named overlapping windows from independent samples. The new cubic statistic deliberately retains the same starting u for all three children.
