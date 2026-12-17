# The prime wheel through 19 bounds signed excursions at caps through 20

Continue the [marked cap-four through cap-ten wheel](https://github.com/eliottcassidy2000/math/blob/bf68f4885e354be17b159ff9c8b1626c0e4d8b27/research/gilbreath-prime-excursions-exact-caps-four-six-and-alternating-wheel.md) through prime 19. On actual consecutive odd primes, without restricting where the strip starts, the following are **upper bounds**, not claims of sharpness on primes. A constant-sign run is counted in primes; displacement is counted in signed gap steps.

| Gap cap G | Constant-sign run ≤ | Absolute displacement ≤ | Early prime cut |
|---:|---:|---:|---|
|8|13|27|113→127|
|10|21|38|113→127|
|12|43|109|113→127|
|14|86|188|523→541|
|16|194|360|523→541|
|18|294|1163|887→907|
|20|972|1290|1129→1151|

In particular a height-39 first crossing requires a gap at least 12, a height-110 crossing requires a gap at least 14, and a height-1291 crossing requires a gap at least 22. The cap-ten displacement drops from the previous 47 to 38 even though its constant-run bound does not improve.

## An actual-prime bound for the restarted crossing counter

For an odd-prime strip let B_G count its gaps exceeding G, and let D_G be the matching cap displacement ceiling. An interval with q gaps larger than G has at most q+1 cap-G components, and the large gaps themselves contribute at most q to absolute displacement. Its displacement is therefore at most D_G+(D_G+1)q. At restart height H, all completed excursions use disjoint gap intervals, so their number C_H satisfies
```
C_H · ceil((H−D_G)/(D_G+1)) ≤ B_G     for H>D_G.
```
This charges the number of qualifying gaps, not the length of any individual large gap. One may minimize the bound over all available caps. It is unconditional on the actual primes, but fixed caps alone do not give the tail bound on expanding blocks.

## Exact replay

The primorial is 9699690 and has 1658880 units. The cut 1→23 is older than every tested cap. The dynamic program allows jumps over units; equating consecutive wheel units with consecutive primes would give an invalid smaller ceiling. The manifest below gives the early-segment checks too.

```js
const ps=[2,3,5,7,11,13,17,19], Q=9699690, bad=new Uint8Array(Q);
for(const p of ps)for(let x=0;x<Q;x+=p)bad[x]=1;
const A=[];for(let x=1;x<Q;x++)if(!bad[x])A.push(x);
if(A.length!==1658880 || A[0]!==1 || A[1]!==23)throw Error('wheel');
const n=A.length,f=i=>i>=n?A[i-n]+Q:A[i];
const results=[[8,13,27,113,127,8,12],[10,21,38,113,127,8,12],
 [12,43,109,113,127,8,12],[14,86,188,523,541,9,13],
 [16,194,360,523,541,9,13],[18,294,1163,887,907,9,13],
 [20,972,1290,1129,1151,9,15]];
const prime=[];for(let p=3;p<=1200;p+=2)
 if(!prime.some(q=>q*q<=p&&p%q===0))prime.push(p);
for(const [G,Wm,Wd,left,right,Em,Ed] of results){
 const M=new Int16Array(2*n),D=new Int16Array(2*n);let m=0,d=0;
 for(let i=n;i>=1;i--)for(let e=0;e<2;e++){
  const s=2*(i%n)+e;
  for(let j=i+1;j<=n&&f(j)-f(i)<=G;j++){
   const t=2*(j%n)+1-e, sign=(((f(j)-f(i))/2)&1)===e?1:-1;
   if(sign===1)M[s]=Math.max(M[s],1+M[t]);D[s]=Math.max(D[s],sign+D[t]);
  }
  m=Math.max(m,M[s]);d=Math.max(d,D[s]);
 }
 if(m+1!==Wm||d!==Wd)throw Error('wheel '+G);
 const end=prime.findIndex((p,i)=>i>0&&prime[i-1]>19&&p-prime[i-1]>G);
 if(prime[end-1]!==left||prime[end]!==right)throw Error('prime cut '+G);
 let w=0,lo=0,hi=0,last=0,run=0,earlyM=0,earlyD=0;
 for(let i=1;i<end;i++){
  const g=prime[i]-prime[i-1];
  if(g>G){w=lo=hi=last=run=0;continue;}
  const z=((g/2)&1)===((i-1)&1)?1:-1;
  run=z===last?run+1:1;last=z;earlyM=Math.max(earlyM,run);
  w+=z;lo=Math.min(lo,w);hi=Math.max(hi,w);earlyD=Math.max(earlyD,hi-lo);
 }
 if(earlyM+1!==Em||earlyD!==Ed||Em>Wm||Ed>Wd)throw Error('early '+G);
}
```

The resulting constraint is a real-prime input to the [first-crossing tail test](https://github.com/eliottcassidy2000/abstract-structures/blob/ad9d2db9fa2bced918539c4086659160939f9522/abstract-concepts/gilbreath-excursion-count-tail-test.md), but neither this finite repertoire of caps nor the sign tape itself establishes the integer Gilbreath inequality.
