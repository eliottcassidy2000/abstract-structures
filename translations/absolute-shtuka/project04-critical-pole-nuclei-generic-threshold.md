# Critical pole directions are generically fully secant-covered

In the finite coefficient-chart [critical q-pole secant formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2368240c9075dac72874f2256399bd3a05a1611d/sources/gauss-project04-critical-pole-secants-and-sharp-trace-threshold.md), take q distinct polar directions spanning a projective plane and j≥2 input-selected rows, each individually pole-faithful. With M_j=(q^(j+1)−1)/(q−1), the first possible trapping budget is M_j−q−s, where s counts points not on any secant to the poles. Here are an exact opposite extreme and a generic law. They concern the local chart, not global descent.

## Almost all pole planes attain the largest threshold

Write V=q²+q+1 and select a uniform q-subset P of PG(2,q). A marked point X lies off every secant precisely when it is not in P and the q poles occupy q distinct lines through X. Thus its favorable count is A=(q+1)q^q. Two specified distinct points X,Y are both off the secants in exactly B=q!(q²−q+1) configurations. Indeed, off XY the points form the q×q intersection grid of the non-XY lines through X and Y. If no pole lies on XY, the poles are a permutation matrix, giving q!. If there is one, it can be any of the q−1 internal points of XY. The remaining q−1 poles form a partial permutation obtained by omitting one row and one column, giving (q−1)q²(q−1)! additional configurations. This is the rank-three trace test turned into a literal permutation tiling, not merely a common number.

Let C=binom(V,q). For the uniform distribution conditioned on P spanning the plane, remove V(q+1) collinear subsets. In the count at X remove q²(q+1), representing lines not through X. In the count at X and Y remove (q²−q)(q+1), representing lines containing neither. Consequently
```
E[s]          = V (A−q²(q+1)) / (C−V(q+1))
E[binom(s,2)] = binom(V,2) (B−(q²−q)(q+1)) / (C−V(q+1)).
```
The second expression is o(E[s]); their ratio is asymptotic to sqrt(2π) q^(7/2) e^(−q)/2. The first two inclusion–exclusion terms then give
```
Pr(s>0) ~ E[s] ~ sqrt(2π/e) q^(7/2) e^(−q),
Pr(s=1 | s>0) -> 1.
```
For the first asymptotic use C ~ e^(1/2) q^(2q)/q! and Stirling's formula. A random rank-three pole set therefore has full threshold M_j−q, except on an exponentially small set of inputs.

## Exact best possible threshold

Every prime power q≥7 admits a rank-three pole set with s=0. For q≥9, the unconditioned expectation is at most V(q+1)q!/q^q, using C≥q^(2q)/q!. This is below 1 at q=9 and decreases: the ratio at q+1 is bounded by (1+1/q)^(3−q). A set with s=0 cannot be collinear. For q=7 or 8, explicit zero-center witnesses in coordinates are:
```
F7: 100 010 001 111 011 012 142
F8: 100 010 001 111 011 012 013 125
```
For F8 encode the three binary coefficients by the corresponding integer, with α³=α+1. Taking the union of the seven-point or eight-point set's secants fills the respective plane. The exact largest possible threshold for rank-three critical sets is therefore M_j−q over every field of order at least seven.

At the opposite extreme, q−1 poles on a line and one outside it give s=2(q−1): the secant union is the line together with the q−1 distinct lines joining the off-line point to the poles. This is maximal for prime q and for odd squares of primes, by the nuclei bound of [Gács–Sziklai–Szőnyi](https://link.springer.com/article/10.1023/A%3A1008236202741) (Corollary 3.5 and Theorem 3.8). That gives the exact smallest possible trace threshold M_j−3q+2 in those cases. A different explicit family comes from deleting one point of an odd conic for q≥5, giving s=1: every off-conic point lies on at least (q−1)/2 conic secants, of which deletion removes at most one. In characteristic two, deleting two points of a hyperoval for q≥4 gives s=2: off the hyperoval each point has (q+2)/2 secants, of which at most two are removed. These are real projective configurations, not extrapolations from a small census.

The moment count draws on the [two-sided primitive-ideal ledger](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6e352537596b09bcacb84e4c86ca611cac8c731f/sources/project04-two-traces-recover-both-clearing-ideals.md), the [fixed marked Smith chart](https://github.com/eliottcassidy2000/abstract-structures/blob/eb81a171f4e1b49de55b366b112c59f5463b3092/translations/absolute-shtuka/project04-ground-denominator-smith-profile.md), and the [physical-address Gilbreath wheel test](https://github.com/eliottcassidy2000/math/blob/04cbc284f28a78fe8f00fede9391d5395c8017be/research/gilbreath-3617-pin-prefix-holes-excludes-31-through-33.md): the shared lesson is to count compatible pairs of named addresses before discarding their geometry.

## Exact spectra over F7, F8 and F9

For two individually pole-faithful rows the only possible first obstruction counts in rank three are:
```
F7: 38, 42, 43, 44, 46, 47, 48, 49, 50
F8: 51, 57, 59, 60, 61, 62, 63, 64, 65
F9: 66, 73, 75, 76, 77, 78, 79, 80, 81, 82
```
For j>2 add M_j−M_2 to each entry. A projective frame can always be moved to 100, 010, 001, 111. Every rank-three set without a frame has q−1 collinear points: choose a triangle, and note that interior points on two different sides, together with the two opposite endpoints, would already give a frame. Thus the census checks all sets containing this fixed frame and adds the known no-frame case. The frame-containing counts below are raw counts, not orbit counts. Over F9 use α²=−1.

```js
function census(q){
const add=(a,b)=>q===8?a^b:q===9?((a%3+b%3)%3)+3*((Math.floor(a/3)+Math.floor(b/3))%3):(a+b)%q;
function mul(a,b){if(q===9){const x=a%3,y=Math.floor(a/3),s=b%3,t=Math.floor(b/3);return (3+x*s-y*t%3)%3+3*((x*t+y*s)%3);}if(q!==8)return a*b%q;let z=0;for(;b;b>>=1){if(b&1)z^=a;a<<=1;if(a&8)a^=11;}return z;}
const inv=a=>Array.from({length:q-1},(_,i)=>i+1).find(b=>mul(a,b)===1);
function norm(v){const a=v.find(Boolean);return a?v.map(x=>mul(inv(a),x)).join(''):null;}
const P=[...new Set(Array.from({length:q**3-1},(_,i)=>norm([Math.floor((i+1)/q**2)%q,Math.floor((i+1)/q)%q,(i+1)%q])))];
const vec=P.map(x=>[...x].map(Number)), ids=new Map(P.map((p,i)=>[p,i]));
const nt=Math.ceil(P.length/32), lines=vec.map((u,i)=>vec.map((v,j)=>{
 const s=new Uint32Array(nt);const put=i=>{s[i>>>5]|=1<<(i&31)};
 put(i);put(j);
 if(i!==j)for(let a=1;a<q;a++)put(ids.get(norm(u.map((x,k)=>add(x,mul(a,v[k]))))));
 return s;}));
const wt=n=>{n-=n>>>1&0x55555555;n=(n&0x33333333)+(n>>>2&0x33333333);return ((n+(n>>>4)&0x0f0f0f0f)*0x01010101)>>>24;};
let F=["100","010","001","111"].map(x=>ids.get(x)), use=new Uint32Array(nt);
for(const i of F)for(const j of F)for(let w=0;w<nt;w++)use[w]|=lines[i][j][w];
const pool=P.map((_,i)=>i).filter(i=>!F.includes(i)), depth=Array.from({length:q-3},()=>new Uint32Array(nt));
const counts=new Array(P.length+1).fill(0), ex={};
function visit(i,d,S){
 if(d===q){let w=P.length;for(const m of S)w-=wt(m);counts[w]++;ex[w]??=F.map(i=>P[i]);return;}
 for(let j=i;j<=pool.length-(q-d);j++){
  const x=pool[j],T=depth[d-3];T.set(S);
  for(const y of F){const a=lines[x][y];for(let k=0;k<nt;k++)T[k]|=a[k];}
  F.push(x);visit(j+1,d+1,T);F.pop();
 }
}
visit(0,4,use);return {counts:counts.map((n,i)=>[i,n]).filter(x=>x[1]),ex};
}
const got=[7,8,9].map(q=>[q,census(q).counts]);
const expected=[[7,[[0,8292],[1,7128],[2,5362],[3,1704],[4,633],[6,216],[7,80],[8,11]]],[8,[[0,445344],[1,284040],[2,93534],[3,27168],[4,11553],[5,1872],[6,852],[8,138]]],[9,[[0,25290837],[1,9043632],[2,2126907],[3,396648],[4,75474],[5,9702],[6,5307],[7,720],[9,630]]]];
if(JSON.stringify(got)!==JSON.stringify(expected))throw Error("spectrum");
console.log(got);
```

## A named secant: the threshold is still typical with three poles off the line

Fix a line and condition on exactly q−n of the critical q poles lying on it, with 1≤n≤q−2. Every exterior center is off that line. For a fixed off-line center, its q+1 spokes are in bijection with the q+1 points of the line. The q−n named poles use their spokes. To realize an exterior center the n off-line poles choose n out of the n+1 unused spokes and one of q−1 points other than the center and the line point on each chosen spoke. Conditional even on the exact on-line addresses, therefore,
```
E[s | n poles off the named line] = q² (n+1)(q−1)^n / binom(q²,n).
```
This expression decreases in n up to n=q−2, since successive ratios are (n+2)(q−1)/(q²−n). The mean at n=1 is exactly 2q−2; at n=2 it is 6(q−1)/(q+1), consistent with the [two-line address calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4fa3df4513b222d210c5fb8a6a17997556fe858c/sources/project04-critical-two-line-poles-affine-deletion-deck.md). For all 3≤n≤q−2, the chance of any exterior center is at most the n=3 mean, 24(q−1)³/((q²−1)(q²−2)) ~ 24/q. Thus a named line, even one containing q−3 fixed poles, does not typically lower the trap threshold unless only one or two poles lie outside it. This is uniform in the actual fixed pole addresses. When the on-line count q−n≥2 stays fixed as q grows, the mean has the same leading asymptotic as in the unconditioned calculation; for n=3 the estimate given here is an upper bound on probability, not a matching asymptotic.
