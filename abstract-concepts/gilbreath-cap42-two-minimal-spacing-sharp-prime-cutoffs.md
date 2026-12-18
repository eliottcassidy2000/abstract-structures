# Cap-42 at its two local minimum spacings: exact prime-screen cutoffs

The tied [cap-42 shapes](https://github.com/eliottcassidy2000/math/blob/51aa7e92fa8f5695b91ac6859075e99f73920d7d/research/gilbreath-width-seven-moment-collision-sharp-gap-caps-35-55.md) are not the same as the span-65 examples. In ordinary prime units, the two sets of offsets within their own windows are
```
A = (0,2,42,54,68,80,120,144)
B = (0,2,44,50,72,78,120,144).
```
The locally minimal ordered spacings are [150 for A then B and 210 for B then A](https://github.com/eliottcassidy2000/math/blob/b8f7350a6d403e90330df20e4d62145a49810900/research/littlewood-gilbreath-cap42-spacing150-exact-guard-ceiling-89.md#the-reverse-order-needs-spacing-210-and-its-ceiling-is-also-89). I removed all histogram and carry restrictions and screened the sixteen marked sites. No unmarked-site primality test is used.

| Ordered pattern | Starts below | Survive through 23 | Through 997 | Through 1999 | Sharp veto prime |
|---|---:|---:|---:|---:|---:|
| A, B+150 | 64⁶ | 582,179 | 4 | 1 | **2,083** |
| A, B+150 | 10¹² | 8,471,816 | 64 | 13 | **17,981** |
| A, B+150 | 10¹³ | 84,718,087 | 558 | 116 | **22,787** |
| B, A+210 | 10¹² | 47,334,547 | 392 | 90 | **22,247** |

The veto prime is the maximum, over starts, of the least divisor of a composite marked entry. Thus the preceding primes do not yet exclude every start, and no all-marked-prime start exists in any row. In the first row the sole survivor through 1999 is 61,127,878,169; its first obstruction is factor 2083 at offset 222. The six-chunk *integer selector* veto at [53](https://github.com/eliottcassidy2000/abstract-structures/blob/f6ef13f4dbb2772746e5f27d759ec63fecc01ebc/abstract-concepts/gilbreath-cap42-six-chunk-live-carry-full-selector.md) is therefore far smaller than the unrestricted six-chunk cutoff. The independent 558 count confirms the forward part of [Weil's 10-trillion scan](https://github.com/eliottcassidy2000/math/blob/b0918e33b10f18bc0dbde9056340327b13f8acfb/research/weil-gilbreath-cap42-spacing150-unrestricted-scan-1e13.md); the reverse order at spacing 210 is a different placement from simultaneous reflection at spacing 150.

## Exact certificate

Expand the allowed odd residue classes through prime 23 by CRT. Then test the remaining small-prime wheel to 1999 by precomputed residue masks. For every surviving start, trial-divide the marked entries by all primes up to their square roots. The maximum of the resulting smallest composite factors gives the sharp cutoff, because all starts discarded earlier already have a smaller factor. Test starts at most 1999 separately to allow the possibility that a marked entry equals a wheel prime. Even starts cannot have all marks prime. The code considers starts strictly below the bound, whether or not the final marked entry passes that bound.

```js
const A=[0,2,42,54,68,80,120,144], B=[0,2,44,50,72,78,120,144];
function scan(X,H){
 const cap=1999,top=Math.ceil(Math.sqrt(X+Math.max(...H))),C=new Uint8Array(top+1),P=[];
 for(let p=2;p<=top;p++)if(!C[p]){P.push(p);for(let j=p*p;j<=top;j+=p)C[j]=1;}
 function factor(n){if(n<2)return 1;for(const p of P){if(p*p>n)break;if(n%p===0)return p;}return Infinity;}
 let R=[1],M=2;
 const allowed=p=>Uint8Array.from({length:p},(_,r)=>Number(H.every(h=>(r+h)%p!==0)));
 for(const p of [3,5,7,11,13,17,19,23]){
  const good=allowed(p),Q=[];for(const a of R)for(let j=0;j<p;j++)if(good[(a+j*M)%p])Q.push(a+j*M);
  R=Q;M*=p;
 }
 const stages=[29,47,97,199,499,997,1999], counts=stages.map(()=>0);
 const checks=P.filter(p=>p>23&&p<=cap).map(p=>[p,allowed(p)]);
 let total=0,veto=0;
 function test(n){const d=Math.min(...H.map(h=>factor(n+h)));if(d===Infinity)throw Error("all primes: "+n);veto=Math.max(veto,d);}
 for(let n=1;n<=cap;n+=2)test(n);
 for(const a of R)for(let n=a<=cap?a+M:a;n<X;n+=M){
   total++;let j=0,ok=true;
   for(const [p,g] of checks){if(!g[n%p]){ok=false;break;}if(p===stages[j])counts[j++]++;}
   if(ok)test(n);
 }
 return [total,counts[5],counts[6],veto];
}
const F=A.concat(B.map(h=>h+150)), R=B.concat(A.map(h=>h+210));
const expect=[
 [64**6,F,[582179,4,1,2083]],
 [10**12,F,[8471816,64,13,17981]],
 [10**13,F,[84718087,558,116,22787]],
 [10**12,R,[47334547,392,90,22247]]
];
for(const [X,H,want] of expect)if(String(scan(X,H))!==String(want))throw Error("census");
```

These are finite exclusions at the two indicated spacings and cutoffs, not a claim about all larger starts, other spaced pairs, or the Gilbreath prime-2 wall.
