# The sharp nested gap power law holds for every real r>1

The [real-power extension](https://github.com/eliottcassidy2000/math/blob/c2ebe4667708fe7c8728174a3cf07cd1bdfbe2b5/research/gilbreath-nested-deadlines-real-powers-and-phase-rigidity.md) left 1<r<2 open. The same universal constant holds for every r>1, by a binary split inequality proved below. This reaches the near-entropy endpoint without a separate argument for small exponents.

## A secant comparison gives the exact split inequality

Put q=1−p, k=r−1>0, g=1−p^r−q^r, and H=−p log p−q log q. By symmetry take 0<p<1/2. Write x=−log q and y=−log p, so 0<x<y. The average of the strictly decreasing function k exp(−k t) on each of [0,x] and [0,y] is strictly greater than its average on [x,y]. The latter is (q^k−p^k)/log(q/p). Multiply the two inequalities by qx and py and add. The result is
```
g > (q^k−p^k) H / log(q/p).
```
Since g′=r(q^k−p^k) and H′=log(q/p), this says (log(g/H^r))′<0 on (0,1/2). Its unique minimum, including the symmetric half, is consequently at 1/2. In particular
```
1−p^r−(1−p)^r >= (1−2^(1−r)) [H(p)/log 2]^r.
```

## Nested schedule consequence

With n gaps totaling 1 let S_n=sum gap^r and let e_n be the entropy gain of the next split. A split of length a at ratio p has e_n=aH(p) and decreases S_n by a^r g(p). Write c_r=(1−2^(1−r))/(log 2)^r. Then S_n−S_(n+1)≥c_r e_n^r. If limsup n^(r−1)S_n=A<infinity, the entropy of the n-bin partition is between log n−O(1) and log n, by the Shannon ≥ Rényi inequality (or Jensen for the size-biased gap). Therefore sum_(n<N)e_n=log N−O(1).

Hölder with weights n gives
```
(sum_(n<N)e_n)^r <= [sum_(n<N) n^(r−1)e_n^r] (sum_(n<N) 1/n)^(r−1).
```
Summation by parts using S_n≤(A+epsilon)n^(1−r) eventually gives limsup of sum n^(r−1)(S_n−S_(n+1))/log N at most (r−1)A. These force
```
A >= (1−2^(1−r))/[(r−1)(log 2)^r].
```
The [size-biased overshoot construction](https://github.com/eliottcassidy2000/abstract-structures/blob/75891e775584f07bf4e78a17b30a3088cc6c0d5d/abstract-concepts/gilbreath-nested-deadlines-attain-universal-infimum.md) has bounded overshoot and a uniform limiting overshoot on [0,log 2] at every budget. The moment computation in the [simultaneous power result](https://github.com/eliottcassidy2000/math/blob/6719de9db5c3ad27153bc9839e25f487cd116db3/research/gilbreath-nested-deadlines-simultaneous-power-optima.md) therefore applies unchanged to real r>1: the two bounded observables e^U and e^(-(r−1)U) give precisely this constant. This sharp result is about nested log gaps in the synthetic deadline model, not gaps between primes.
