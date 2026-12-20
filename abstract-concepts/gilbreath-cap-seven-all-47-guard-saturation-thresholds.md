# Exactly three of 47 long cap-seven shapes saturate at double coverage

The [three-reference guard calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/27d926435c5ed265d6620a816f4a60d1d12a95f9/abstract-concepts/gilbreath-cap-seven-guard-multiplicity-exact-linear-regime.md) has a complete catalog extension. For every 1155-wheel cap-seven word of run length 8 through 14, the two optimization objectives (least number of guards, least maximum prime) enter their affine/prime-index-affine regimes at the **same** least multiplicity. It is three for 44 words, and two for exactly these three length-eight words:

| Half-gap word | Holes | Minimum guard count for k≥2 | Index of least cutoff prime among primes above half the span |
|:--|--:|:--|:--|
| 76515451567 | 41 | 41k−52 | 41k−66 |
| 15123732373 | 26 | 26k−31 | 26k−42 |
| 37323732151 | 26 | 26k−31 | 26k−42 |

The first is palindromic and the other two are reversals. By length, the catalog sizes are 18,12,7,4,3,2,1; all words of lengths 9–14 need multiplicity three to attain the full independent small-prime capacity. An anonymous count misses the obstruction on *every* board: always `sum m(p) < 2 × (# holes)`, so the totals by themselves never rule out saturation at two. It is the collision of named holes between the chosen largest classes that blocks it.

## Optimization and checker

For each odd p not exceeding half the physical span, keep every safe residue class with the maximum number m(p)>0 of holes. The cutoff problem saturates at the first k for which one can choose one of those candidates at each such prime with no hole covered above k. For the guard-count problem omit the primes with m(p)=1 (which save no guard versus a singleton). This characterizes the onset in both cases, not just a sufficient cutoff: exceeding any local capacity is impossible, and when the summed capacity is attained every positive contributor must attain its own capacity and no hit can be lost by truncating multiplicity at k. For k beyond that onset, each extra demanded cover is supplied by a fresh singleton tail prime.

The standalone replay enumerates the full wheel graph by second-difference residue and then tests only maximum-mask choices. The earlier [47-word phase census](https://github.com/eliottcassidy2000/math/blob/7fd1cb3eb35e19ae22064941457d76fd53ad6d0e/research/shannon-gilbreath-cap-seven-exact-guard-spectrum.md) concerns the multiplicity-one problem. The thresholds here do not describe the frequency or existence of prime runs.

```js
const catalog=function(L){
const W=1155,D=(a,b,c)=>Math.abs(Math.abs(a-b)-Math.abs(b-c)),valid=Array.from({length:2*W},(_,i)=>[3,5,7,11].every(p=>i%p)),U=x=>valid[(x+W)%W],G=new Map(),R=new Map();
for(let u=0;u<W;u++)if(U(u))for(let a=1;a<=7;a++)for(let b=1;b<=7;b++)for(let c=1;c<=7;c++){let d0=D(a,b,c);if(!U(u-c)||!U(u-c-b)||!U(u-c-b-a))continue;
let s=1000*u+100*a+10*b+c;let out=[];for(let d=1;d<=7;d++)if(U(u+d)&&D(b,c,d)%3===d0%3&&D(b,c,d)!==d0){let q=(u+d)%W*1000+100*b+10*c+d;out.push(q);if(!R.has(q))R.set(q,[]);R.get(q).push(s);}G.set(s,out);}
let A=[new Set(G.keys())];for(let i=0;i<L;i++){let B=new Set();for(let u of A[i])for(let v of G.get(u))B.add(v);A.push(B);}
let T=[];function back(k,v,w){if(k){for(let p of R.get(v)??[])if(A[k-1].has(p))back(k-1,p,(v%10)+w);}else{w=String(v%1000)+w;let d=[...w].reduce((s,x)=>s+Number(x),0),total=(Math.floor(v/1000)-Number(w[0])-Number(w[1])-Number(w[2])+W)%W;T.push([w,total,d]);}}
for(let v of A[L])back(L,v,"");return T.sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0]));
};
const P=Array.from({length:350},(_,p)=>p).filter(p=>p>2&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2).every(d=>p%d));
function one(w){
 const Z=[0];for(const g of w)Z.push(Z.at(-1)+2*+g);const H=Z.at(-1),B=Array.from({length:H/2-1},(_,i)=>2*i+2).filter(b=>!Z.includes(b));
 const C=P.filter(p=>2*p<=H).map(p=>{const G=Array.from({length:p},(_,r)=>r).filter(r=>Z.every(b=>b%p!==r)).map(r=>[p,r,B.filter(b=>b%p===r)]),m=Math.max(...G.map(x=>x[2].length));return m?G.filter(x=>x[2].length===m):[];}).filter(x=>x.length).sort((a,b)=>a.length-b.length);
 const tot=C.reduce((s,x)=>s+x[0][2].length,0);
 const hit=new Map(B.map(b=>[b,0]));
 function solve(k,colors){
  let nodes=0;
  function go(i,T){
   nodes++;if(i===colors.length)return T;
   for(const [p,r,a] of colors[i]){
     if(a.some(b=>hit.get(b)===k))continue;
     for(const b of a)hit.set(b,hit.get(b)+1);
     const t=go(i+1,[...T,[p,r]]);
     for(const b of a)hit.set(b,hit.get(b)-1);
     if(t)return t;
   }
   return null;
  }
  return [go(0,[]),nodes];
 }
 let K=0,S;
 for(let k=Math.ceil(tot/B.length);k<=C.length;k++){let [t,n]=solve(k,C);if(t){K=k;S=t;break;}}
 let Kc=0,Sc;const D=C.filter(x=>x[0][2].length>1);
 for(let k=Math.ceil(D.reduce((s,x)=>s+x[0][2].length,0)/B.length);k<=D.length;k++){let [t,n]=solve(k,D);if(t){Kc=k;Sc=t;break;}}
 return {w,H,h:B.length,K,Kc,cap:tot,saving:tot-C.length,S,Sc};
}
let seen=0,early=[];
for(let l=8;l<=14;l++){
  const R=[...new Set(catalog(l).map(a=>a[0]))].map(one);
  if(R.length!==[18,12,7,4,3,2,1][l-8]||
    R.some(x=>x.K!==x.Kc||x.K>3||x.K<2||x.cap>=2*x.h))throw Error(l);
  seen+=R.length;
  early.push(...R.filter(x=>x.K===2).map(x=>x.w));
}
if(seen!==47||early.sort().join()!=="15123732373,37323732151,76515451567")throw Error("catalog");
console.log({seen,early});
```
