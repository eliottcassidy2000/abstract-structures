# The cap-14 prime-run ceiling is exactly 41 through starting value 10^16

A run qualifies when all consecutive prime gaps are at most 14 and at most two are greater than 8. There is no qualifying run of length 42 starting at a prime at or below 10^16. The first 42 primes, from 2 to 181, are a witness of length **41**, with the only gaps above 8 being 113→127 and 139→149. Thus the maximum in this range is exactly 41. This is a finite-range result about the capped model, not Gilbreath's conjecture.

The [local census](https://github.com/eliottcassidy2000/abstract-structures/blob/78efa105bb572c313478014cb711575a13c44ca8/abstract-concepts/gilbreath-cap-fourteen-exact-forty-five-admissible-width-ceiling.md) leaves 11,130 admissible ordered words at width 42. A single such word can be represented by its 43 offsets O. For large starts, a prime tuple must avoid -O modulo every sieving prime. The primorial through 43 yields 26,472,044 word/phase pairs. Exactly 20,243,808 word/start pairs at or below 10^16 and above 251 occupy those phases. All have a marked value with a divisor at most 229. Through 227 there is precisely one survivor: start 1235481992910281, word `121234212331333234242432423133323432151512`. Its mark at offset 78 is divisible by 229. The range 2 through 251 was checked directly on consecutive primes to avoid divisibility exceptions and also to account for the odd first gap.

This excludes all qualifying runs of length at least 42: the first 42 gaps of any such run would already qualify. Unlike an existence argument at the wheel ceiling, this inference does not need a claim about inserted primes; even non-consecutive marked tuples are rejected at the searched height. The complementary [width-44 screen through 10^20](https://github.com/eliottcassidy2000/math/blob/9a044e5485f4634751ce79d9a59ae7e876a6b8ba/research/cauchy-gilbreath-cap14-width44-prime-exclusion-through-1e20.md) gives a stronger height with a weaker width bound.

## Replay (JavaScript)
```js
function run(min=35,B=2){
let P=2,R=[1];for(const p of [3,5,7,11,13,17,19]){const S=[];for(let k=0;k<p;k++)for(const r of R){const v=k*P+r;if(v%p)S.push(v);}P*=p;R=S;}
const D=R.map((q,i)=>(R[i+1]??R[0]+P)-q), n=D.length;
let W=new Set;let r=0,b=0;
for(let l=0;l<n;l++){while(D[r%n]<=14&&b+Number(D[r%n]>8)<=B){b+=Number(D[r%n]>8);r++;}if(r-l>=min){let w="";for(let i=l;i<r;i++)w+=D[i%n]/2;W.add(w);}if(l===r)r++;else b-=Number(D[l%n]>8);}
function report(p){let mx=0;for(const w of W)mx=Math.max(mx,w.length);return [p,W.size,mx,[...W].filter(w=>w.length===mx).slice(0,4)];}
function win(A,V){let i=0,b=0;for(let j=1;j<A.length;j++){const d=A[j]-A[j-1];if(d>14){if(j-i-1>=min)add(A,i,j,V);i=j;b=0;continue;}b+=Number(d>8);if(b>B){if(j-i-1>=min)add(A,i,j,V);while(b>B){b-=Number(A[i+1]-A[i]>8);i++;}}}if(A.length-i-1>=min)add(A,i,A.length,V);}
function add(A,i,j,V){let w="";for(let k=i+1;k<j;k++)w+=(A[k]-A[k-1])/2;V.add(w);}
const reports=[report(19)];
for(const p of [23,29,31,37,41,43,47]){
 const V=new Set;
 for(const w of W){let a=[0],mask=0n;
 for(const x of w)a.push(a.at(-1)+2*+x);
 for(const x of a)mask|=1n<<BigInt(x%p);
 if(mask!==((1n<<BigInt(p))-1n)){V.add(w);continue;}
 for(let k=0;k<p;k++)win(a.filter(x=>x%p!==k),V);
 }
 W=V;reports.push(report(p));
}
return {reports,terminal:[...W]};
}

const W=run().terminal;
function words(n){
 const Z=new Set;
 function go(A,i,left,w,k){
 if(!left){Z.add(w);return;}
 for(let j=i+1;j<A.length&&A[j]-A[i]<=14;j++){
  const d=A[j]-A[i],b=k+Number(d>8);
  if(A.length-j>=left&&b<=2)go(A,j,left-1,w+d/2,b);
 }}
 for(const w of W)if(w.length>=n){const A=[0];for(const c of w)A.push(A.at(-1)+2*Number(c));for(let i=0;i<A.length-n;i++)go(A,i,n,"",0);}
 return [...Z].sort();
}

function screening(W,limit){
 const small=[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
 const primes=Array.from({length:250},(_,i)=>i+2).filter(x=>{for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;});
 const stats=[];
 for(const w of W){
  const A=[0];for(const c of w)A.push(A.at(-1)+2*Number(c));
  let M=1n,R=[0n],lock=[];
  const masks=new Map;
  for(const p of primes){
   const V=new Uint8Array(p);for(const x of A)V[(p-x%p)%p]=1;masks.set(p,V);
   if(p>43)continue;
   const q=BigInt(p),S=[];
   for(const r of R)for(let j=0n;j<q;j++){const t=r+j*M;if(!V[Number(t%q)])S.push(t);}
   M*=q;R=S;if(p===19)lock=R.map(String);
  }
  const filter=primes.filter(p=>p>43).map(p=>[BigInt(p),masks.get(p)]);
  let count=0,pass=[],least=null,last=-1,bs=0;
  for(const r of R)for(let v=r;v<=limit;v+=M){
   if(v<=251n)continue;count++;
   if(least===null||v<least)least=v;
   let j=0;while(j<filter.length&&!filter[j][1][Number(v%filter[j][0])])j++;
   last=Math.max(last,j);
   if(j===filter.length)pass.push(String(v));else bs=Math.max(bs,Number(filter[j][0]));
  }
  stats.push({w,lock,mod:String(M),phases:R.length,count,least:String(least),maxNeededPrime:bs,pass});
 }
 return stats;
}
const W42=words(42);
const result=screening(W42,10n**16n);
console.log(W42.length,result.reduce((a,b)=>a+b.phases,0),
 result.reduce((a,b)=>a+b.count,0),Math.max(...result.map(x=>x.maxNeededPrime)),
 result.filter(x=>x.pass.length));
function prime(n){
 if(n<2)return false;
 for(let d=2;d*d<=n;d++)if(n%d===0)return false;
 return true;
}
const small=Array.from({length:880},(_,i)=>i).filter(prime);
let best=0,hits=[];
for(let i=0;small[i]<=251;i++){
 let j=i,b=0;
 while(j+1<small.length){
  const d=small[j+1]-small[j];
  if(d>14||b+ +(d>8)>2)break;
  b+= +(d>8);j++;
 }
 if(j-i>best){best=j-i;hits=[];}
 if(j-i===best)hits.push([small[i],small[j]]);
}
console.log(best,hits);
```

## Three archive connections

- [Apollonian square-class test design](https://github.com/eliottcassidy2000/math/blob/a37be6cb6833808359b751cdc999a5b958d48944/05-knowledge/results/chanpak_waves_20261113/scripts/wave23_prereg.md): locally matched controls do not establish realization. Here the phase-matched starts are explicitly tested, rather than treating the wheel density as the prime count.
- [Carmichael exchange ledger](https://github.com/eliottcassidy2000/math/blob/a37be6cb6833808359b751cdc999a5b958d48944/05-knowledge/results/carmichael_totient_exchange_forest_20261210.md): maintain an explicit prime as the witness for a rejected move. The final width-42 failure modulo 229 is a single mark, not evidence from a probabilistic primality test.
- [Dickman marked-jump zonotope](https://github.com/eliottcassidy2000/math/blob/a37be6cb6833808359b751cdc999a5b958d48944/05-knowledge/results/dickman_marked_jump_budget_zonotope_20261210.md): the joint budget is not a collection of independent local bounds. Here the cap bounds each gap but the separate global budget controls how many gaps may be long; subdivision preserves both.