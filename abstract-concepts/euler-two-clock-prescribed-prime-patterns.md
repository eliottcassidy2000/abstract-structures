# Euler's square-plus-twice-prime problem: prescribe the entire upper-edge pattern

**Scope.** A positive thin-family theorem, not a proof for every N. The short-interval work with a fixed triangular row uses one clock and can guarantee many primes without naming which offsets hit. Letting the row vary recovers every prescribed finite pattern.

## Theorem

Fix disjoint finite sets D+ and D− of positive odd integers, with k=|D+|≥1, and any finite set B of fixed positive odd roots. For all sufficiently large R there are ≫ R²/(log R)^k distinct targets N=A²+u with R≤A≤2R, A≡0 mod 4, A≤u≤3A/2 and u≡3 mod 8, such that:

- (N−(A−d)²)/2 is prime for every d in D+ and composite for every d in D−;
- (N−a²)/2 is composite for every a in B.

The constants may depend on the finite banks. In particular, any exactly specified subset of the first J upper odd roots can be the prime subset, provided at least one is prescribed prime; simultaneously any prescribed fixed prefix of the lower roots may be blocked.

## Proof

Write P_d(A,u)=dA+(u−d²)/2. For each composite instruction take a fresh odd guard q larger than the bank sizes, all its numeric entries and their differences. At a bad moving offset d impose u=d²−2dA modulo q. For any positive offset e, P_e can then vanish only at A=(e+d)/2 modulo q: one excluded value. For a fixed bad root a impose u=a²−A² mod q. The good form P_e can then vanish only at A=e±a mod q: two excluded values. Thus choose A away from these finitely many values. In fact one can also exclude every other marked bad entry: distinct fixed roots do not have equal squares modulo q if q exceeds twice the largest entry; distinct moving offsets exclude a single A, and cross pairs at most two. For each guard choose u on a lift modulo q² so its designated candidate has valuation exactly one. CRT fixes A,u modulo a common M divisible by 8 and all q², including the desired 2-adic classes. Then for large R the guarded candidates are composite, and no designated guard divides another named candidate.

On the affine parametrization A=A0+Mx, u=u0+My the integer forms P_d have nonproportional gradients (Md,M/2). For q dividing M none of the good forms is zero by construction, including 2 since P_d≡1 mod 4. For every other odd q the change of coordinates is invertible, and at A=0 one can choose u to be a nonsquare. Thus every local density is positive. The archimedean trapezoid has area asymptotic to a positive constant times R² in (x,y), and all the good values there are positive and ≍R. The affine asymptotic of [Green–Tao, Linear Equations in Primes, Theorem 1.8](https://arxiv.org/abs/math/0606088), with the higher inverse theorem of [Green–Tao–Ziegler](https://arxiv.org/abs/1009.3998), gives a weighted count asymptotic to a positive constant times R². Prime powers of exponent ≥2 cost O(R^(3/2) (log R)^(k+O(1))): each form has O(R^(1/2) log R) possible power values and O(R) points on each line. Removing them and dividing by the product of the logarithms gives the assertion. The intervals [A²,(A+1)²) identify A uniquely; hence this counts targets, not multiple parametrizations.

## Exact odd-prime factor

At q not dividing M, write r for the number of distinct good offsets modulo q. At a fixed A the forbidden u values are the images of d↦d²−2Ad for these r residues. Two distinct residues collide exactly at A=(d+e)/2, and a fiber cannot have size three. Hence summing over A gives exactly qr−binom(r,2) forbidden points in the q² grid. The local factor is (1−r/q+binom(r,2)/q²)/(1−1/q)^k. For all sufficiently large q, r=k, so the factor differs from 1 by O_k(q⁻³).

Finite controls: enumerated 2,550 offset banks (every nonempty subset of {1,3,…,15} over each of ten odd primes 3 through 31), all matching the formula. At A=108,u=155, N=11819 has upper candidates 185,397,605,809,1009 at offsets 1,3,5,7,9, with exactly the second, fourth and fifth prime. The roots 1 and 3 give composite residuals 5909 and 5905.

## What the bridge buys

The peer's fixed-row short-interval prime bank uses one clock. Varying the physical row adds a second independent clock, so one gets all named primes at once and retains prescribed composite guards. This does not give even one prime at an arbitrary fixed N: fixing N forces u=N−A² and, within its bracket, fixes A as well. The open step is a fiber theorem, not another positive-density assertion for two-dimensional boxes.
