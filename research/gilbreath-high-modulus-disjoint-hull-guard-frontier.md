# Exact disjoint-hull versus large-guard frontier at high modular precision

Let Q=31#=200560490130, let M be a positive multiple of Q, and consider the [high-precision five-gram alias](https://github.com/eliottcassidy2000/math/blob/8689208f20ee9f145b8b144326f138a0c204e422/research/littlewood-gilbreath-fivegram-sharp-hull-high-modulus.md). Require two **disjoint** windows on one line. First choose a common start phase mod Q avoiding all required sites. Each unwanted site inside either window still coprime after that wheel must be assigned a guard prime larger than the hull. Sites between the windows are not constrained. A guard covers exactly one distinct site at this size; conversely distinct such primes always work by CRT without hitting any required site.

Put F=4(M/Q)φ(Q)=122624409600(M/Q). The complete sharp frontier is:

| Guard budget above F | Minimum hull above 4M |
| ---: | ---: |
| 22 | 1,221,993,552 |
| 23 | 45,242,802 |
| 24 | 1,806,612 |
| 25 | 167,772 |
| 26 | 43,032 |
| 27 | 39,462 |
| 28 | 22,032 |
| 29 | 1,242 |

Below F+22 is impossible in this model; beyond F+29 the span cannot improve. In particular the shortest hull uses 29 extra guards, with exactly 14 of its 1,120 legal wheel phases attaining that count. Allowing a longer hull saves at most seven guards: the large common term cannot be changed by translating the windows. This is **not** a lower bound for guarding with unrestricted smaller primes, and does not establish actual consecutive-prime realizations.

## Why the bulk cancels

The exact mod-15 classification forces the two tapes of the linked alias, with one long half-gap x=2+kM, k≥1. Their last half-gap z agrees. The 15 required sites *before* that tail reduce modulo Q in either tape to the same sites ending at 186, since x≡2 mod Q. From the beginning of either tape through its penultimate site the inclusive offsets form one interval of length 2kM+187. On splitting it into 2kM/Q entire periods and a remainder of length 187, each full period contributes φ(Q) coprime positions, independent of phase. The residual unwanted count is the number of coprime positions on 0,…,186 after removing the 15 required points. Its exact minimum is **11**, attained at 19 phases; the census has 702,240 legal prefix phases. Thus every feasible disjoint pair has at least kF+22 remaining holes. Under the displayed budgets only k=1 can compete.

With a fixed prefix phase the final endpoint is the nth subsequent wheel survivor, for some n≥1, and adds exactly n−1 to the unwanted count. No choice of last gap is lost by enumerating these survivors in order. If the combined budget is at most F+29, each arm costs at most 18 residual guards (since the other needs at least 11), so at each of 702,240 prefix phases only finitely many terminal choices are needed. Exactly 12 different terminal lengths occur in that reduced catalogue.

## Find the cheapest translation without searching M

For two start phases a,b with the same last half-gap z, and L=186+2z, disjointness requires their separation to be 2M+c with c>L. Because 2M≡0 modulo Q, c≡b−a mod Q. The hull is 4M+c+L. For each z and pair of allowable guard costs, sort the phase lists and search for the next lifted b strictly above a+L. Two copies of b suffice to find every cost below Q; every displayed optimum is below Q. The finite scan gives the table. Reversing the two tape types does not change the wheel calculation because the two reduced tapes are identical. Primes beyond 31 do not cover all their residue classes with at most 32 required points; individual large guard primes can therefore be overlaid.

For example, at the minimum guard count take phases 38,490,877,427 and 39,712,870,787, with z=3. The second starts 2M+1,221,993,360 after the first. The shortest hull instead uses separation 2M+1050 and also takes z=3.

Archive checks: the [marked Hadamard row deck](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/RowDeck.tex#L196-L370) suggested pricing the two complements before gluing; the [cubic/Paley marked slice](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/littlewood_seam_64_tilings_catalan_cubic_paley_4_27_20261212.md) suggested separating the exact local projection from global realization; the [switching holonomy audit](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170) suggested preserving the actual translated phase through the join, not multiplying two individual phase counts.

## Replay

```js
const ps=[2,3,5,7,11,13,17,19,23,29,31],Q=ps.reduce((a,b)=>a*b,1),phi=ps.reduce((a,b)=>a*(b-1),1),x=2;
const off=w=>{let s=0;return [0,...w.map(v=>s+=2*v)]};
const A=off([1,2,4,8,16,x,4,8,16,2,4,8,16,2,3]),B=off([1,2,4,8,16,2,4,8,16,x,4,8,16,2,3]).map(x=>x+1050);
const S=[...A,...B], ranges=Array.from({length:193},(_,i)=>i).flatMap(x=>[x,x+1050]);
const non=ranges.filter(x=>!S.includes(x)&&x%2===0);
const D=ps.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>S.every(x=>(x+r)%p)).map(r=>[r,non.reduce((m,x,i)=>(x+r)%p?m+(1n<<BigInt(i)):m,0n)]));const counts=new Map,mini=[];let best=999;const pop=m=>{let n=0;for(;m;m&=m-1n)n++;return n};function go(i,m,a){if(i===D.length){let n=pop(m);counts.set(n,(counts.get(n)??0)+1);if(n<best){best=n;mini.length=0}if(n===best)mini.push(a);return}for(const [r,z] of D[i])go(i+1,m&z,[...a,r])}
go(0,(1n<<BigInt(non.length))-1n,[]);const fixed=A.slice(0,-1), K=ps.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>fixed.every(x=>(x+r)%p)));
const holes=Array.from({length:187},(_,i)=>i).filter(x=>x%2===0&&!fixed.includes(x));let low=999, opt=[];
const masks=ps.map((p,i)=>K[i].map(r=>[r,holes.reduce((m,x,j)=>(x+r)%p?m+(1n<<BigInt(j)):m,0n)]));

const groups=new Map(), unit=ps.map(p=>{const q=Q/p;let i=1;while((q%p)*i%p!==1)i++;return q*i});
let profile=Array(24).fill(0);
function rec(i,m,r){if(i<ps.length){for(const [v,w] of masks[i])rec(i+1,m&w,(r+v*unit[i])%Q);return;}
 const g=pop(m);profile[g]++;if(g>18)return;
 for(let z=1,j=g;j<=18;z++)if(ps.every(p=>(r+186+2*z)%p)){
   if(!groups.has(z))groups.set(z,Array.from({length:19},()=>[]));groups.get(z)[j++].push(r);
 }}
rec(0,(1n<<BigInt(holes.length))-1n,0);
const result=[];
for(let budget=22;budget<=29;budget++){
 let best=Infinity,params;
 for(const [z,a] of groups){
 const L=186+2*z;
 if(best<2*L+2)continue;
 for(let g=11;g<=budget-11;g++){const X=a[g];if(!X.length)continue;X.sort((x,y)=>x-y);
 for(let i=11;i<=budget-g;i++){const Y=a[i];if(!Y.length)continue;Y.sort((x,y)=>x-y);let k=0;
 for(const x of X){
   while(k<2*Y.length&&Y[k%Y.length]+(k>=Y.length?Q:0)<=x+L)k++;
   if(k>=2*Y.length)break;
   const b=Y[k%Y.length]+(k>=Y.length?Q:0)-x;
   if(b+L<best){best=b+L;params=[g,i,z,x,Y[k%Y.length],b]}
 }
 }}}
 result.push([budget,best,...params]);
}

if(best!==29||mini.length!==14||groups.size!==12||profile.reduce((a,b)=>a+b,0)!==702240||profile[11]!==19)throw Error("phase census");
if(result.map(x=>x[1]).join()!=="1221993552,45242802,1806612,167772,43032,39462,22032,1242")throw Error("frontier");
```
