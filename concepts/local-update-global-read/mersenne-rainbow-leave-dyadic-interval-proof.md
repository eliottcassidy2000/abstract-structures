# Every rainbow leave on an odd Mersenne clock: the interval proof

**Proved for every odd m ≥ 3.** On Z/N, N=2^m−1, use unordered edge distances 1,2,…,2^(m−1) (powers of two only). Pack three-term progressions whose steps are those powers. Every ordered rainbow cycle at every translation is the leave of exactly one packing, with k=(N−1)/3 progressions per layer. Combined with the [necessity theorem](https://github.com/eliottcassidy2000/math/blob/35ab4f6e7c76df7ca759d60c6a145d66570bbb67/research/tournament-mersenne-all-optimal-progression-leaves-rainbow.md), this counts all maximum packings as N(m−1)! per fixed unit-distance clock. No claim about general tournament cycle decompositions.

## Why the inverse is binary

Use the [small-clock exact inverse](https://github.com/eliottcassidy2000/math/blob/35ab4f6e7c76df7ca759d60c6a145d66570bbb67/research/tournament-mersenne-rainbow-leave-placement-exact-small-clocks.md): E_i=(I+T^(2^i))F_i+T^(2^(i−1))F_(i−1), with layer indices cyclic and (TF)(s)=F(s+1). E_i=1−δ_(h_i), where h_i is the start of the leave edge of step 2^i. Rotate the cycle order so the step-one edge starts at 0 and goes first.

Eliminate backwards to (2I+J)F_0=R, where J sums all coordinates. More explicitly,
```
R = Σ_{i=1}^m (−1)^(i−1) T^(1−2^i) ∏_{j=1}^{i−1}(I+T^(2^j)) E_(i mod m).
```
Indeed the shifts in the first i factors sum to 1−2^i, and the closing term has all m factors with negative sign; their product is I+J since the binary subset sums run from 0 to N. The closing shift is zero mod N. Summing the original equations gives the unique layer totals k: they solve 2k_i+k_(i−1)=N−1. The homogeneous cycle forces zero (iterate multiplication by −2). Thus F_0=(R−k)/2. Back substitution gives the unique real solution because 2I+J is nonsingular.

The constant part of R is Σ_{i=1}^m(−1)^(i−1)2^(i−1)=(2^m+1)/3=k+1. The i-th hole contributes the negative of that term's sign on the following interval:
```
s = h_(i mod m)+1, h_(i mod m)+3, …, h_(i mod m)+2^i−1  (mod N).
```
This follows by expanding the product: its shifts run through the even integers from 0 to 2^i−2 once each.

**The intervals partition the clock.** In the coordinate x=s/2 mod N, write h_i=1+2L_i for i≠0, where L_i is the total of the earlier halved steps after the step-one edge. The corresponding interval starts at L_i+1 and has length 2^(i−1). In cycle order these tile 1 through (N−1)/2 exactly. The closing interval i=m starts at (N+1)/2 and has length (N+1)/2, wrapping its last point to 0. So each coordinate sees exactly one hole term. If its interval has index i, then F_0=(1−(−1)^(i−1))/2. It is binary: select exactly the even-indexed bands.

Normalize any other layer to step one by multiplying by its inverse modulo N and translating its marked hole to zero. The powers of two rotate since 2^m=1, and the transformed leave is still a positive rainbow cycle. The same argument makes that layer binary. The original equations now give exactly the target edge incidences as sums of zeros and ones, so there is no repeated edge. A normalized cycle with step one first is determined by the permutation of the m−1 remaining steps, and translation restores the unique step-one start. This proves the count.

## Archive transfers and boundaries

- [Faithful chord necklaces](https://github.com/eliottcassidy2000/math/blob/109d8615a4791e8c6d23baf650754de7f11e7e57/05-knowledge/results/session103_words_necklaces_20261029/necklaces/FAITHFUL_CHORD_NECKLACES.md): normalize at an intrinsic mark, then rotate the cyclic order rather than sorting labels. Here the mark is the unique edge of step one.
- [Ternary cluster chart](https://github.com/eliottcassidy2000/math/blob/8b4f56704a936bd73bcd2e4dd000bf2362605438/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md): reorder coordinates to expose an exact address (valuation there, interval membership here), rather than approximating a dominant term.
- [Frieze pivot precision](https://github.com/eliottcassidy2000/math/blob/869f2eb84f7be4291644a0b4a6bf7bbdbdd78978/research/frieze-nonunit-pivot-exact-precision-loss.md): its lost gauge data is a contrast. The full recurrence and disjoint bands here retain the entire packing, not just its layer totals.

## Independent replay

The following checker used 32 shuffled orders at every odd m=3,…,15 (224 total): all raw pair incidences agreed. This is a check of the proof, not a cutoff.

```js
function check(m,ord){let N=2**m-1;let h=Array(m),x=0;for(const i of ord){h[i]=x;x+=2**i;} const F=Array.from({length:m},(_,r)=>{const j=ord.indexOf(r), rot=ord.slice(j+1).concat(ord.slice(0,j)), d=2**r, A=new Uint8Array(N);let y=h[r]+2*d;for(const i of [...rot,r]){let ell=(i-r+m)%m || m;for(let k=0;k<2**(ell-1);k++){A[y%N]=1-ell%2;y+=2*d;}}return A;});for(let r=0;r<m;r++){let d=2**r,p=(r+m-1)%m;for(let s=0;s<N;s++)if(F[r][s]+F[r][(s+d)%N]+F[p][(s+2**p)%N]!==Number(s!==h[r]))return false;}return true;}
```
