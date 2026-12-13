# The promoted seam budget is sparse on the actual primes

Input: the [bounded-depth public seam budget](https://github.com/eliottcassidy2000/math/commit/2968d20e6cae9f06d0a53d75f40b6e6676cbfe07) and the [prime-tuple upper-bound sieve](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/). We charge shared promotions only, not single-owner private pins. Treat every cone as a different owner if desired; allowing fewer owners only lowers the cost.

At exactly depth two, publicly read mod 6 and each orange cone's exact maximum cap, and use only cones capped at seven. The optimal total number of shared pins among cones starting at primes ≤X is O(X/(log X)^6), unconditionally. It may diverge, but it is a vanishing fraction of the prime-index tape.

Form the overlap components of the nontrivial cones, namely those whose minimal menu does not contain the empty set. Unselected cones consume no pin. An isolated cone uses its private pins and never needs a promotion. A component of two consecutive starts also never needs a promotion: the finite check below gives disjoint menus for each actual adjacent pair, using that the combined four-gap pattern is admissible modulo 3 and 5 above prime 5.

In every other component, mark each cone by choosing a pair of consecutive starts separated by two that contains it, or three consecutive members of the component that contain it. This is always possible: a two-member component not handled above has separation two; in a larger component every member belongs to some consecutive triple. Here “members” are sorted by start, and consecutive members of an overlap component have start difference at most two. Each marked window covers between five and seven consecutive gaps, all bounded by seven, so its first six primes have one of finitely many fixed patterns of bounded diameter. Each such window marks at most three cones. The fixed-tuple sieve therefore bounds the number of remaining cones by O(X/(log X)^6). Reading all three sites in each remaining cone gives the claimed bound on promoted sites; each such site costs one bit at cap seven. The cutoff can be applied to a finite prefix of cones, with the same proof and no assertion that a wheel-admissible word actually occurs.

For a fixed higher cap H and bounded depths from 2 through D, without the adjacent-pair check one still gets O_H,D(X/(log X)^5): any two distinct overlapping intervals of length ≥3 have at least four consecutive capped gaps in their union. Every cone in a nonsingleton component belongs to some such pair and can be charged to its local window. There are finitely many bounded patterns; use the first five primes. This improves no bound on the actual orange height, and growing caps or depth require new uniform estimates.

## Exact adjacent replay

```js
const D=a=>Math.abs(Math.abs(a[0]-a[1])-Math.abs(a[1]-a[2]));
function admiss(a,ps){let z=0;const o=[0,...a.map(x=>z+=2*x)];return ps.every(p=>new Set(o.map(x=>x%p)).size<p)}
function menu(a){const H=Math.max(...a),F=[];for(let s=0;s<8;s++){let b=a.map((v,i)=>s>>i&1?8-v:v);if(b.every((v,i)=>v>=1&&v<=H&&v%6===a[i]%6)&&D(b)<=1&&admiss(b,[3]))F.push(s)}return Array.from({length:8},(_,i)=>i).filter(s=>F.every(x=>x&s));}
let tested=0;
for(let k=0;k<7**4;k++){
 const a=Array.from({length:4},(_,i)=>1+Math.floor(k/7**i)%7);
 const A=a.slice(0,3), B=a.slice(1);
 if(Math.min(D(A),D(B))<2 || !admiss(a,[3,5]))continue;
 tested++;
 if(!menu(A).some(x=>menu(B).some(y=>!(x&(y<<1)))))throw Error(a);
}
if(tested!==143)throw Error(tested);
```
