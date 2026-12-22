# Two extra halvings suffice for the all-depth physical inverse minimum

Extends [Kaczynski's all-order forward-image packing](https://github.com/eliottcassidy2000/math/commit/866a27fb863bb00ef5eebb85d869ac8878919a35) and improves its correction product from >1/16 to >1/8. Work on a simple inverse shortcut-Collatz path terminating at y≥3. If g is the minimum total exponent for h odd inverses among the permitted simple paths, the minimum physical predecessor is attained at g, g+1, or g+2. For a nonperiodic target all its reverse paths are simple; no claim about whether nontrivial cycles exist. This shrinks [Euler's excess-cost register](https://github.com/eliottcassidy2000/math/commit/33bca5ba8d040cfdd1ff5b5a97c2e18312059a13) to three budgets. It does not impose a first-hit condition.

## Retain image bands, not just the union's upper endpoint

Keep the previous partition A=9·2^k, [A,2A), k≥20, for the reciprocal sum above B=10^7. Keep the rare-word charge W H(k,s)/(3·2^k) with W=937/1872 and H the number of k-bit words beginning odd and having more than s odd steps. Keep the previously certified low charge 0.229954486143, and account separately for at most one final high nonunit vertex by 1/(3(B+1)). The background atlas is [same-address descent](../concepts/same-address-descent/README.md): named physical images are necessary to transfer a time bound to height.

Among the good odd starts in [A,t], A≤t≤2A, first ignore the at most k path vertices too close to the endpoint for their k-step images to remain on the path. All other k-step images are distinct. If the hitherto chosen k-bit word has o odds, 1≤o≤s, the image lies in
```
[A·3^o/2^k , t·3^o/2^k + (3/2)^o−1].
```
The additive term is maximized when the o odd maps are last: swapping any even followed by an odd in place of an odd followed by an even increases the intercept, leaving the slope fixed. All images are units modulo 3, because after the last odd step the value is 2 mod 3, and subsequent halvings preserve nonzero residue. Hence the number of distinct images in this one band is at most two thirds of its length plus 2. Union bound over o gives a cumulative count of good marked sites (including the near-endpoint exceptions) at most
```
(t−A) 3^s/2^k + 2(3/2)^s + 2s + k.
```
No disjointness of the bands is assumed. The improved bound comes from retaining each band's lower endpoint and charging only its own width.

An upper bound N(t)≤c(t−A)+d for counts below t yields Σ 1/v ≤ c log 2+d/A by summation by parts on the shell. Indeed the upper endpoint term is N(2A)/(2A) and the integral is ∫_A^(2A) N(t)/t² dt. Therefore the good portion of the log correction costs at most (log 2)3^s/(3·2^k) + [2(3/2)^s+2s+k]/(27·2^k). Each site actually contributes log(1+1/(3v)), which is no larger than its reciprocal charge. This replaces a full worst-height charge by the cumulative profile.

## Exact budgets

Optimize the integer cutoff s separately for k=20,…,500. For k≥501 use Kaczynski's original coarse shell bound with s=floor(3k/5), so the published four geometric tails apply unchanged beginning at 501. The rounded numerator at scale 10^12 is:
```
optimized shells through 500  1843237136529
coarse infinite tail              354097294
low charge                     229954486143
last high nonunit                      33334
TOTAL                          2073545753300
```
It is below 3·693147000000 < 3·10^12 log 2. Thus the physical correction exceeds 1/8. A path with exponent at least g+3 must then start strictly above (2^g/3^h)y, while some path with exponent g starts at or below that quantity. This proves the three-budget statement.

Exact replay (the log brackets follow e.g. by the first eight terms of 2 Σ 3^(-2j-1)/(2j+1) and a geometric remainder):
```js
const Q=10n**12n,wn=937n,wd=1872n,ln=693148n,ld=10n**6n;
const ceil=(x,y)=>(x+y-1n)/y;
let sum=0n;
for(let k=20;k<=500;k++){
 const r=BigInt(k),p2=2n**r;
 let H=2n**(r-1n),comb=1n,best=null;
 for(let s=1n;s<=r;s++){
  H-=comb;
  const p3=3n**s,S=2n**s;
  const v=ceil(Q*ln*p3,3n*p2*ld)+ceil(Q*(2n*p3+(2n*s+r)*S),27n*p2*S)+ceil(Q*wn*H,3n*p2*wd);
  if(best===null||v<best)best=v;
  comb=comb*(r-s)/s;
 }
 sum+=best;
}
const geom=(a,b,k,n,d)=>ceil(Q*n*a**k*b,d*b**k*(b-a));
const tail=geom(967n,1000n,501n,2n,3n)+geom(3n,4n,501n,1n,27n)+geom(981n,1000n,501n,wn,5n*wd)+1n;
const total=sum+tail+229954486143n+33334n;
if(sum!==1843237136529n || tail!==354097294n || total!==2073545753300n || total>=3n*693147000000n)throw Error("charge");
```

Three archive bridges:
- [July gcd-graded coprime layer cake](https://github.com/eliottcassidy2000/math/commit/eccd4d8585ed9f42123d3b2426af1a4fbc0f14d4): cumulative dominance is enough for a decreasing weight even when termwise dominance fails.
- [Weighted shared pair stencils](https://github.com/eliottcassidy2000/math/commit/d6c0968c2d98c672d9928c430b338579535a3fb7): attach the tariff to the retained site, rather than replacing every site by the largest tariff.
- [Signed Gilbreath dyadic harmonic profiles](https://github.com/eliottcassidy2000/math/commit/cc243149b4f860c4bf6f3e975ddf3be667ea7e70): join the dyadic profiles before integrating against du/u. That paper averages a CRT wheel, while the bound here is deterministic for an actual simple path.
