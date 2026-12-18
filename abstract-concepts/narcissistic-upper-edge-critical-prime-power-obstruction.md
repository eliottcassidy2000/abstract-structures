# A near-extremal sieve lag must be almost squarefree in three linked integers

Use the [89/600 rigidity theorem](https://github.com/eliottcassidy2000/math/blob/77ce51e1ce3a3cd9e23d96cceb5e0dc7dc70a3ca/research/narcissistic-upper-sieve-edge-three-budget-89-over-600.md) for the log sieve deficit D(t). Suppose |t|≤T tends along a sequence attaining its lower constant, and put L=log T. Then there exist pairwise coprime *squarefree* products A,B,C of split primes ≤(10+o(1))L such that
```
|t| = A a,  t²+1 = B b,  t²+4 = C c,
log A = L−o(L),  log B = 2L−o(L),  log C = 2L−o(L),
max(log a,log b,log c)=o(L).
```
One may in fact take A,B,C to be the actual prime divisors in their respective rigid bands through 2L, from 2L to 6L, and from 6L to 10L. All repeated prime powers, nonsplit factors, and primes outside the named bands together cost only o(L) in each of the three integers. The resulting simultaneous smooth-divisor problem is stronger than asking for prime-factor coverage without accounting for multiplicity.

Indeed remove a fixed relative strip of width ε around every band edge and, at the bottom, around 0. Rigidity leaves only o(L) of misplaced log mass on each retained band. The prime number theorem in the split class shows the lost strip mass is O(εL). Let ε decrease sufficiently slowly along the sequence. This gives the claimed lower log sizes; the opposite inequalities are the integer height bounds. Then subtract the squarefree divisor's log from the integer's log to obtain the cofactor statement. Because A²a²=t², the neighboring integers give the small-cofactor equations
```
B b − A²a² = 1,     C c − B b = 3.
```
In particular, any theorem excluding these linked smooth-divisor profiles with subpower cofactors would show that no sequence attains 89/600. Conversely a sequence of integer lags having the prescribed band occupancy and whose contribution from omitted primes below εL is negligible (after normalization) would attain it, by letting ε decrease to zero. The small-prime condition matters: deletion of log-mass o(L) alone is not enough to bound the weighted deficit near the origin.

A separate immediate consequence is that a *proper prime-power* lag, or any lag for which log rad(|t|)≤α log T with fixed 0<α<1, cannot approach the same constant simply by its large height. Substituting αL for the first log budget in the [three-budget dual proof](https://github.com/eliottcassidy2000/abstract-structures/blob/f2666b4119235987931c1fbd06bb98fc057b76be/abstract-concepts/narcissistic-upper-edge-two-budget-lag-bound.md) yields the larger lower constant
```
(1/16)[2/α² + 3/(α+2)² + 1/(α+4)²].
```
Here the dual cutoffs are 2αL, 2(α+2)L and 2(α+4)L. A prime-power sequence meets this premise only if its exponent is at least two (then α=1/2 works); prime lags themselves have a different obstruction, since only one prime can receive the full rebate. These are sieve-forecast implications, not a claim that the simultaneous smooth-divisor profile is impossible.
