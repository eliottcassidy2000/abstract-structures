# Exact coarse endpoint repair for integer difference triangles

The [sign-chamber box certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/9ee638e64c5e6163c4d07418cd35eddde15f8f54/frontier/even-three-defect-runner-up-all-radices-and-gilbreath-causal-gates.md) needs all signs fixed on a box. If all uncertainty is at the two endpoints, it is unnecessary: the exact set of achievable apex values can be computed across arbitrarily many sign changes. The analogy with the [even-gap local exchanges](https://github.com/eliottcassidy2000/math/commit/a309d45ea42da17e03e38ac875e8dad32475fc03) is that a named two-unit move stays in one parity lane, but here its integer range is exact rather than a bound on a spectral score.

For a fixed interior tape and variable rightmost x, the right boundary updates by x←|x−c|, where the ordered constants c are the right diagonal of the old tape from base to apex. For x in [l,u]_2={l,l+2,...,u}, the exact image is [l',u']_2 with
  u'=max(|l−c|,|u−c|),
  l'=l−c if c<l; c−u if c>u; (c−l) mod 2 otherwise.
Indeed adjacent values differ by at most two and have constant output parity, so they cannot skip an intermediate output in that parity. No monotonicity is needed. The reflected construction works at the left.

If both endpoints are independently uncertain in parity intervals, the two penultimate cells have disjoint uncertain inputs: each depends only on its own endpoint and the common *fixed* interior. Their value pairs range over the full Cartesian product of the two exact penultimate intervals. Hence the apex is again a parity interval: first take signed differences [l_left−u_right,u_left−l_right]_2 and then fold about zero. This gives exact extrema and all attainable values regardless of how many sign chambers were crossed. The independence assumption cannot simply be dropped.

The order of the constants must remain marked. On x∈{2,4}, the tapes (4,1,x) and (4,3,x) use right diagonals (1,3) and (3,1). They have the same sum, multiset and coordinate parities, but their exact apex sets are {0,2} and {0}, respectively. Spacing two is essential to the one-interval rule: folding {0,3,6} about 1 gives {1,2,5}, not an arithmetic interval.

## Consecutive-prime benchmark

Use the half-gap tape beginning with (5−3)/2. At each genuine prefix length k fix the first k−1 half-gaps, but allow the last half-gap to vary by ±W (positive integers of the actual parity only). Among the first 3000 prefixes, the whole set of possible apex values is contained in {0,1} in 2997, 2993, 2985, 2972, 2953 cases for W=2,4,8,16,32 respectively. All of these passing boxes have a reachable sign crossing in their boundary fold. For W=2 the only failures are the first three endpoints (5,7,11). These are finite counts computed from genuine prime prefixes; perturbed endpoints need not be prime. Original Gilbreath's leading entry is 1 at the next fold if the previous leading entry is 1 and the corresponding half-gap apex is 0 or 1, since |1−2a|=1 for those alternatives. This does not certify any infinite angular wedge or give the requisite endpoint bounds without prime data. Independent brute force on 2048 random small tapes compared the whole two-endpoint apex sets.

```js
const N=3000, primes=[];for(let x=2;primes.length<N+2;x++){if(primes.every(p=>p*p>x||x%p)){primes.push(x);}}
let old=[], results=[2,4,8,16,32].map(w=>({w,pass:0,crossing:0,examples:[]}));let total=0, fail=0;
function step(l,u,c){let top=Math.max(Math.abs(l-c),Math.abs(u-c));let low=(c<l)?l-c:(c>u)?c-u:(c-l)%2;return [low,top];}
for(let k=0;k<N;k++){
 const g=(primes[k+2]-primes[k+1])/2;
 for(let R of results){let L=Math.max(g%2===1?1:2,g-R.w),U=g+R.w, crossed=false;
  for(let c of old){crossed ||= L<c&&c<U;[L,U]=step(L,U,c);}
  if(U<=1){R.pass++;if(crossed){R.crossing++;if(R.examples.length<4)R.examples.push([k+1,primes[k+2],g,L,U]);}}
 }
 let next=[g];for(let c of old)next.push(Math.abs(next.at(-1)-c));old=next;
 if(old.at(-1)>1)fail++; total++;
}
console.log({total,fail,results});
```

## Three drawn archive mechanisms

- [Square-sum Pell plateaus](https://github.com/eliottcassidy2000/math/blob/5ffac37a51f16f2fefb5bf83bc8deabe8c0ef4ed/05-knowledge/results/session148_square_sum_20261103/pell_plateaus/PELL_PLATEAUS.md): the birth/death exceptions yield a literal equal-count plateau across three vertices. Here parity and the distance-to-center floor give the exact collapse of an endpoint interval to one value.
- [Frankl seven-column signatures](https://github.com/eliottcassidy2000/math/blob/901da99f8c680f7900fc15b0fcdfeaeb83722a50/05-knowledge/results/nemenyi_frankl161_seven_column_signature_dp_exclusion_20261211.md): named obligations replace raw witness counts. Here separately retained left and right endpoint signatures are valid only because the uncertain inputs lie on opposite shores.
- [Tournament sign-flip tower](https://github.com/eliottcassidy2000/math/blob/7c14d6741eab74550c9337f6143751399d36053e/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md): a marked four-coordinate state survives composition despite sign changes. The boundary fold has a smaller exact state, minimum and maximum plus parity, but the (1,3)/(3,1) example forbids forgetting operator order.
