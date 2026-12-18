# Two squarefree kernels sharpen the almost-all bound for actual affine prime endpoints

The [joint-share obstruction in the atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/6bc95c51d42fb193ca206b6a3a9c58bb14d6ae6b/abstract-concepts/gilbreath-critical-shell-affine-comb-limits.md) retains two named directions rather than trusting a marginal. That principle works in a different, arithmetic setting: the [actual endpoint splitting clock](https://github.com/eliottcassidy2000/math/blob/ec13a9afde23dd1966fe1c357059c5ebd0720cbd/research/fermat-gilbreath-affine-prime-endpoints-splitting-clock.md) has one shifted discriminant per phase. Keep two whose shifts differ.

Fix a positive affine tape with at least two distinct discriminant offsets, not varying with X. Let Y=(log X)^C, C>1, and count starting integers A in [X,2X] with prime endpoints through at least ceil(Y) complete blocks. Then the number of starts is at most
```
X^( min(1/C, 2/(C+2)) + o(1) ) for C>1.
```
(The minimum uses 1/C for C≤2 and 2/(C+2) for C≥2.) In particular **log^4 X blocks have at most X^(1/3+o(1)) exceptional starts**, and for any ε>0 a sufficiently large fixed C gives O(X^ε) exceptions. This is not a worst-case bound. It conditionally requires no primality conjecture, and is stronger than the one-phase elementary moment exponent C/(2C−1). In this note “prime endpoints” does not ask that they be consecutive.

## One kernel: amplifying a string of nonresidue symbols

For each named phase, the peer's quadratic formula gives Δ_r(A)=b_r−16hA, with b_r fixed. If the endpoints are prime for Y blocks, then (Δ_r(A)/p)=−1 at every odd prime p in (Y/2,Y] outside 2h: a zero or a square would give a block address modulo p with a composite endpoint greater than p. For large X write −Δ_r(A)=d w² with d>0 squarefree. The wheel condition makes all the p coprime to w. For each fixed parity choice d=u or 2u, with u odd squarefree, it prescribes the same fixed list of signs for (u/p) across all qualifying u.

For odd kernels u∈[D,2D], set k=floor(log D/log Y); let J be the number of wheel primes. For k≥1, take all R=binom(J,k) squarefree products n of k distinct wheel primes, with coefficients a_n equal to the required sign on n. Each qualifying u gives sum a_n(u/n)=R. The n are odd, squarefree and n≤D; applying [Heath-Brown's quadratic large sieve, Theorem 1](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/72/3/108575/a-mean-value-estimate-for-real-character-sums) bounds the number of qualifying u by O_δ(D^(1+δ)/R), for any δ>0. Use its adjoint form, or quadratic reciprocity after splitting u and n mod 4. No independent symbol assumption is made. The prime number theorem gives J on the scale Y/log Y; since k≤O(log X/log log X),
```
log R ≥ k(log J−log k) ≥ (1−1/C) log D − o(log X)
```
uniformly over 1≤D≪X. The floor loses only O(log Y); for k=0 use the trivial bound D≤Y. Thus the number of qualifying squarefree kernels on a dyadic band is at most D^(1/C)X^o(1), including the even choice by the same argument on its odd part. A single kernel d on that band has O(sqrt(X/D)) possible w, each determining at most one A. In particular the squarefree-discriminant starts on their own have count X^(1/C+o(1)).

## Two kernels: reconstruct the start in bounded multiplicity

Write −Δ_1(A)=N, −Δ_2(A)=N+s with s fixed nonzero. For fixed squarefree parts d,e, solutions give N=d u² and N+s=e v². On any subinterval of the A-range of sufficiently small fixed relative width (depending on the tape), there is at most one such positive solution. Indeed two candidates N,N' give the integer determinant
```
|u v'−u' v| = |s(N−N')| /
  [sqrt(de) (sqrt(N(N'+s)) + sqrt(N'(N+s)))].
```
The denominator is of order sqrt(de) X, since both phases are comparable to X. Partition [X,2X] into O_tape(1) fixed equal pieces so the determinant is less than 1 on each. Then the vectors are proportional; e v²−d u²=s≠0 fixes the positive scale and hence the start. No Pell uniformity assumption is needed. Identical discriminants would not suffice.

Now place both kernels in dyadic bands, with D the larger band scale. Counting their pairs gives O(D^(2/C) X^o(1)); on the other hand the larger kernel alone, with its square-factor multiplicity, gives O(X^(1/2) D^(1/C−1/2) X^o(1)). For C≤2, the second bound is at most X^(1/C+o(1)). For C>2, balance the increasing and decreasing bounds at D=X^(C/(C+2)), obtaining X^(2/(C+2)+o(1)). The O(log² X) band pairs are absorbed. This retains actual start information lost by merely counting allowable wheel phases; it does not exclude the surviving exceptional starts or prove Gilbreath.
