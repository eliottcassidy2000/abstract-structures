# Two erased guard reports, any number of unresolved holes

The [two-erasure one-waiver ledger](https://github.com/eliottcassidy2000/math/blob/68bee1783a80312a130e31a94ecef23d98ec9688/research/weil-gilbreath-two-erasure-one-waiver-minimum-period.md) extends to every waiver budget k. On six actual consecutive-prime windows, the minimum product can be found by keeping a shared singleton count at each prime, a capacity at each shared doublet, and just three global private-report counters. This is an optimizer for fixed-start divisor certificates, not a prime-gap bound or resolution of Gilbreath.

## Two-erasure loss test

Fix the selection B of primes that appear on multiple holes. Buy at most enough private reporters to bring any hole to three total. Let z be the number of holes with no report, P the number of private-only singleton holes capped at two, and U the indicator of at least one private-only doublet. For a shared p let A_p count the holes with only p, and let V_p indicate a doublet consisting of p and a private reporter. For shared p,q let B_pq count the holes with exactly those two.

* Two shared deletions lose z+A_p+A_q+B_pq.
* A shared p and one private deletion can lose at most z+A_p+1, and the extra one is possible exactly when P>0 or V_p=1.
* Two private deletions lose at most z+max(P,U), with equality by choosing the relevant private reports. A single deletion is covered by adjoining a dummy.

These formulas are exact because a private reporter belongs to just one hole. Write T=k−z. For each fixed B, first use a tiny dynamic program on the holes with zero selected shared reporters, retaining (z,P,U) and their least private product. Now enumerate the shared singleton counts A_p. Require A_p+A_q≤T and, if P>0, A_p<T. If A_p=T, its other holes need two private reporters each to avoid a mixed doublet; otherwise one suffices. Each pair bucket can leave at most T−A_p−A_q holes with just their shared pair, and must add one private backup to the rest. Within any fixed bucket the minimum product omits the most expensive backups first, including unavailable ones. Thus the only exponential enumeration is on the shared choices and their singleton counts; private selections never require an exhaustive subset search.

## Six fixed-start frontiers

Each cell is **report count / largest selected prime** of the minimum-product bank, not the separate minimum-cutoff optimum. Budget zero is infeasible in all six.

| Start | k=1 | k=2 | k=3 | k=4 | k=5 | k=6 | k=7 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 456792191 | 35 / 152264093 | 25 / 152264093 | 24 / 152264089 | 23 / 152264083 | 22 / 10663 | 21 / 389 | 19 / 389 |
| 4771759919 | 35 / 1590586663 | 26 / 1590586663 | 24 / 39409 | 21 / 39409 | 20 / 2687 | 19 / 587 | 18 / 337 |
| 591027781433 | 42 / 84432540217 | 30 / 84432540211 | 28 / 65669753497 | 26 / 334177 | 25 / 35069 | 24 / 34319 | 23 / 11027 |
| 1311466727 | 31 / 145718527 | 26 / 4093 | 22 / 4093 | 20 / 4093 | 19 / 3407 | 18 / 2693 | 17 / 269 |
| 5658477233 | 25 / 1131695447 | 20 / 17839 | 18 / 17839 | 17 / 1987 | 16 / 787 | 14 / 787 | 13 / 419 |
| 4034348767 | 25 / 1344782927 | 18 / 1344782927 | 16 / 448260979 | 15 / 53629 | 14 / 25759 | 13 / 6011 | 12 / 577 |

At 4,771,759,919, three allowed unresolved holes are the first budget whose cheapest certificate drops the largest reporter below a billion: it drops from 1,590,586,663 to **39,409**, with 24 reports. At the cap-seven nine-run starting 591,027,781,433, the comparable drop occurs at budget four, to **334,177** with 26 reports. These are observed transitions in this exact fixed-start problem.

The executable core below recomputes the prime certificates, directly checks every erased pair on each selected optimum, and matched 3,275 budget cases on 600 synthetic incidence boards against exhaustive reporter subsets.

```js
function guard(Q,k,cut=Infinity){
 Q=Q.map(a=>a.filter(p=>p<=cut));const P=[...new Set(Q.flat())], S=P.filter(p=>Q.filter(a=>a.includes(p)).length>1).sort((a,b)=>a-b);
 const Priv=Q.map(a=>a.filter(p=>!S.includes(p)).sort((a,b)=>a-b));
 let best=null;
 function bprod(a){return a.reduce((v,p)=>v*BigInt(p),1n)}
 function small(a,r){return a.length<r?null:a.slice(0,r);}
 function groups(B){
 const c=new Map();for(let i=0;i<Q.length;i++){
  const G=B.filter(p=>Q[i].includes(p));if(G.length>=3)continue;
  const x=G.join(',');if(!c.has(x))c.set(x,[]);c.get(x).push([i,Priv[i]]);
 }
 return c;
 }
 const D=[-1,-2];
 for(let mask=0;mask<2**S.length;mask++){
 const B=S.filter((_,i)=>(Math.floor(mask/2**i)&1)), g=groups(B);let O={};
 const zero=g.get('')??[];
 let dp=new Map([["0,0,0",{z:0,p:0,w:0,v:1n,L:[]}]]);
 for(const [i,a] of zero){const nd=new Map();for(const h of dp.values())for(let n=0;n<=Math.min(3,a.length);n++){
 const z=h.z+(n===0), p=Math.min(2,h.p+(n===1)),w=+(h.w||n===2);
 if(z+Math.max(p,w)>k)continue;
 const e=a.slice(0,n),v=h.v*bprod(e),j=[z,p,w].join(',');
 if(!nd.has(j)||v<nd.get(j).v)nd.set(j,{z,p,w,v,L:[...h.L,...e]});
 }dp=nd;}
 // Return cheapest private options leaving exactly z rows without a backup.
 // Empty private lists are forced omissions; then omit the dearest remaining backups.
 function opts(R,n){
   const A=R.map(([i,a])=>small(a,n)).sort((a,b)=>a===null?-1:b===null?1:bprod(a)>bprod(b)?-1:bprod(a)<bprod(b)?1:0);
   return Array.from({length:A.length+1},(_,m)=>A.slice(m).includes(null)?null:A.slice(m).flat());
 }
 const singles=B.map(p=>g.get(String(p))??[]), doubles=[];
 for(let j=0;j<B.length;j++)for(let i=0;i<j;i++)doubles.push([i,j,opts(g.get([B[i],B[j]].join(','))??[],1)]);
 const os=singles.map(R=>[opts(R,1),opts(R,2)]);
 for(const h of dp.values()){
  const T=k-h.z;if(T<0)continue;
  const a=[];
  function rec(i,L,v){
   if(best&&v>=best.v)return;
   if(i===B.length){
    let W=[...L];
    for(const [i,j,op] of doubles){
     const cap=T-a[i]-a[j];
     if(cap<0)return;
     const e=op[Math.min(cap,op.length-1)];if(!e)return;
     W.push(...e);v*=bprod(e);if(best&&v>=best.v)return;
    }
    best={v,L:W.sort((a,b)=>a-b),z:h.z};return;
   }
   for(let n=0;n<=Math.min(T,singles[i].length);n++){
    if((h.p&&n===T)||a.some(x=>x+n>T))continue;
    const W=os[i][+(n===T)][n];if(!W)continue;
    a.push(n);rec(i+1,[...L,...W],v*bprod(W));a.pop();
   }
  }
  rec(0,[...B,...h.L],2n*bprod(B)*h.v);
 }
 }
 if(best){
  const erased=[...best.L,...D];const L=Q.map(a=>a.filter(p=>best.L.includes(p)));
  let w=0;for(let i=0;i<erased.length;i++)for(let j=i+1;j<erased.length;j++)w=Math.max(w,L.filter(a=>a.every(p=>p===erased[i]||p===erased[j])).length);
  if(w>k)throw Error(JSON.stringify({Q,k,bank:best.L,w}));
  return {v:String(best.v),L:best.L,cut:best.L.at(-1)??1,w};
 }
 return null;
}
const A=[[456792191,"45154515673"],[4771759919,"64272427246"],[591027781433,"765154515673"],[1311466727,"373215181518"],[5658477233,"345154515"],[4034348767,"515451545"]];
function frontier(n,w){
 const Z=[0];for(let x of w)Z.push(Z.at(-1)+2*+x);const H=Array.from({length:Z.at(-1)/2-1},(_,i)=>2*i+2).filter(x=>!Z.includes(x));
 const f=v=>{const F=[];for(let d=3;d*d<=v;d+=2)if(v%d===0){F.push(d);do v/=d;while(v%d===0);}if(v>1)F.push(v);return F;};
 if(Z.some(h=>f(n+h).join()!=String(n+h)))throw Error("marked composite");
 const Q=H.map(h=>f(n+h));if(Q.some((L,i)=>L.includes(n+H[i])))throw Error("unmarked prime");
 return {n,H,Q};
}
const W=A.map(x=>frontier(...x));
const out=W.map(({n,H,Q})=>({n,h:H.length,S:[...new Set(Q.flat())].filter(p=>Q.filter(a=>a.includes(p)).length>1),A:Array.from({length:8},(_,i)=>{const a=guard(Q,i);return a&&{size:a.L.length,cut:a.cut,v:a.v,labels:a.L};})}));console.log(out.map(x=>[x.n,x.A.map(y=>y&&[y.size,y.cut])])));
```
