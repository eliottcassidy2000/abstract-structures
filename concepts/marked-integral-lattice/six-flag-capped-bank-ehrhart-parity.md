# The sixth flag introduces a constant Ehrhart parity correction

**Exact for the capped regular pair-bank model.** The [five-flag Petersen optimum](https://github.com/eliottcassidy2000/math/blob/94977e9d31f6e83cbf381dbe0858796c7b9b5c7c/research/littlewood-petersen-even-optimal-bank-ehrhart.md) gives the regular cap slice. Here we extend that slice, not the classification of optimal observers, to six flags.

Write P_n={x in [0,1]^(E(K_n)): Ax=2·1}, A the unsigned incidence matrix. Let N_6(m) count the integer points of mP_6 (degree 2m, maximum edge multiplicity m). Then
```
N_6(m) = F(m) + (15/256)(−1)^m
```
for a polynomial F of degree nine. Thus the parity is genuine, but occurs *only in the constant term*. In particular N_6(0), N_6(1), N_6(2), N_6(3) are 1, 70, 1690, 18590.

## The 60 fractional corners

At a vertex the free edges have independent unsigned-incidence columns. Each free component is a tree or an odd unicycle, and peeling integral leaves shows that a genuinely fractional component must be an odd cycle of half-weight edges (the leaves themselves cannot be free). The total integral degree sum is even, so the number of fractional odd cycles is even. At six vertices this forces two disjoint triangles, with all six internal edges equal to 1/2. The cross edges must then be a perfect matching of weight one, with the other cross edges zero. Conversely the corresponding six-column triangle block is invertible and each such point is a vertex. There are 10 unordered triangle splits and six cross matchings, hence exactly 60 nonintegral vertices. There are also 70 integral vertices: 60 six-cycles and ten pairs of triangles. For any n≥6 a spanning path between two core triangle endpoints through all extra vertices, plus a matching on the other four core vertices, gives a fractional point by the same free-column test. For n=3,4,5 there is no room for a pair of disjoint odd cycles.

## Why the oscillation is exactly 60/1024

At a fractional corner the nine cross coordinates are independent tangent slacks u_e≥0: reverse the slack sign on the chosen matching. Varying them determines the six internal coordinates by the two invertible triangle incidence matrices. In the dilate m, all cross coordinates are integral iff the slacks are integral. The internal triangle coordinates are integral iff their residual degree sum is even, i.e. iff the total cross multiplicity is even. Starting from 3m cross units at the corner, changing the nine slacks therefore demands Σu_e≡m mod 2.

Apply Brion’s tangent-cone formula (see [Beck–Robins, *Computing the Continuous Discretely*, Chapter 9](https://matthbeck.github.io/papers/ccd.html)) and specialize along a generic linear functional ℓ with formal parameter t. If v is this corner and λ_e is the value of ℓ on the vector for one unit of slack, its cone contribution is
```
exp(t m ℓ(v))/2 · [ Π_e (1−exp(t λ_e))^(-1)
                    + (−1)^m Π_e (1+exp(t λ_e))^(-1) ].
```
This is just the even/odd filter of the nine geometric series. The first summand has constant Laurent term polynomial in m. The second is regular at t=0 and contributes (−1)^m/2^10, with no dependence on corner or direction. Each integral corner is an integral translate of a fixed rational cone, so its constant Laurent term is polynomial in m. The 60 fractional corners contribute with identical signs. This gives the claimed coefficient, without inferring it from a fitted quasipolynomial.

## Reproducible enumeration

The numerator over (1−z²)^10, in ascending powers, is
```
1, 70, 1680, 17890, 108205, 423015, 1149160, 2263930, 3316155, 3657895, 3047512, 1905630, 879415, 290365, 65040, 8998, 640, 15.
```
It is divisible exactly by (1+z)^9 and the quotient at −1 is 60. To replay, fix and remove one vertex at a time. Assign its entire prescribed degree across its incident edges without exceeding the cap or exceeding the remaining degrees. Sort residual degrees only to memoize, not to identify distinct assignments. The 20 values m=0,...,19 suffice, since the denominator divides (1−z²)^10 by the half-integral vertex calculation and each residue polynomial has degree at most nine ([rational Ehrhart theorem](https://arxiv.org/abs/2110.10204)).
```js
function count(m,n=6){ const memo=new Map(); function go(d){while(d[0]===0)d.shift();const len=d.length;if(len===0)return 1n;if(len===1||d[len-1]>m*(len-1))return 0n;if(len===2)return BigInt(d[0]===d[1]&&d[0]<=m);if(len===3){const [a,b,c]=d;return BigInt((a+b+c)%2===0&&a+b>=c&&b+c-a<=2*m);}const key=d.join();if(memo.has(key))return memo.get(key);const t=d.pop();const lo=d.map(x=>Math.max(0,x-(len-2)*m)),hi=d.map(x=>Math.min(m,x));const a=lo.slice(),l=[0],h=[0];for(let j=0;j<d.length;j++){l.push(l[j]+lo[j]);h.push(h[j]+hi[j]);}let z=0n;function rec(j,left){if(j<0){z+=go(d.map((v,i)=>v-a[i]).sort((v,w)=>v-w));return}for(let x=Math.max(lo[j],left-h[j]);x<=Math.min(hi[j],left-l[j]);x++){a[j]=x;rec(j-1,left-x);}}rec(d.length-1,t);memo.set(key,z);return z;}return go(Array(n).fill(2*m));}
const seq = Array.from({length:20}, (_,m)=>count(m));
function C(n,k){ let r=1n;for(let i=0;i<k;i++)r=r*BigInt(n-i)/BigInt(i+1);return r; }
console.log(seq.map((_,j)=>String(seq.slice(0,1+(j>>1)).reduce((r,_,k)=>r+(k%2?-1n:1n)*C(10,k)*seq[j-2*k],0n))));
```

**Archive bridges.** [Path-homology rank architecture](https://github.com/eliottcassidy2000/math/blob/bf4db1d32f34212a76a913a8663d732b7fa722f8/01-canon/theorems/THM-110-beta3-leq-1-proof-architecture.md) suggests localizing failure to minimal dependent supports, here a pair of disjoint odd circuits instead of a full bank; the cited homology target remains conjectural. [Octonionic S6 and Bott scope distinctions](https://github.com/eliottcassidy2000/math/blob/159d3c713c23fae2ddfdb026f43ed7cd8570eebb/07-reflections/octonions-at-the-center-s6-bott-lyapunov-and-class-rank-frontiers-root-20260824.md) suggest treating the first obstructed size as a structural threshold, not identifying the two period mechanisms. [Collatz carry friezes](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md) give a useful comparison: a coarse aggregate can forget the residue that controls realizability; here the degree total drops the parity retained by the nine cross coordinates.
