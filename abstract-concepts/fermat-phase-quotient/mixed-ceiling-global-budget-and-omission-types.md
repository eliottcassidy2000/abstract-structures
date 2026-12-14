# At the mixed ceiling, a large-slot deletion has a small-bank price

**Fixed distinct physical slots; quotient only.** Let the two local clocks have 1260 and 64 states, with matching residues modulo 4, and output the integer quotient of the large local state by 4. Keep the 21 mandatory small and twelve mandatory large probes. At **68,400 wrong replies**, the minimum **total** number of slots, with either bank allowed to vary, lies in **[274334, 274383]**. Moreover the complete set of maximum large-bank deletions is classified: there are **768** unordered pairs of nonconstant omissions, and every one forces distance **81 in both opposite small-residue rectangles**. This is a phase classification and not a primality test.

The [physical ceiling and packing proof](https://github.com/eliottcassidy2000/math/commit/5e8a5952f4f53e0a2a94cacc4b368a20da69acf2) gives the maximum three large omissions: slot 0 and two nonconstant slots. The [CRT rectangle handoff](https://github.com/eliottcassidy2000/abstract-structures/commit/c9e4bf1f9a2d21c1f43d11193043f9bc74aabb5d) and the [213-small-slot bank](https://github.com/eliottcassidy2000/math/commit/40612e3fb7461e18737447a2c647d9dd7f02d1fe0) work with a particular maximizing puncture. Minimizing the *total* bank is a different objective.

## Critical cuts on two different lags

Target distance is 136801. Equal CRT residues can have identical small replies. The lag-28 large pairs have distance 136802 and all cross quotient classes, so these pairs have reserve one. Two nonconstant large omissions are allowed exactly when their lag-28 cut masks are disjoint: all other equal-residue lags have enough reserve for two omissions. The constant slot 0 can be removed at no cost.

Lag 14 is different: it has distance 136722, so it needs 79 small separations before any large puncture. Its 64 named edges form two parity cycles. They are the opposite small-CRT rectangles 0–2 and 1–3. Every nonconstant large slot cuts both parity cycles. Consequently:
* No nonconstant large omission requires distance at least 79 on each opposite small rectangle.
* One such omission requires at least 80 on each.
* For every admissible pair of nonconstant omissions, their lag-14 masks intersect on **both** parity cycles. Hence both opposite rectangles require 81, not just for one sample puncture.

The replay checks the last statement by rotating the first lag-28 mask to one of 4284 physical orbit representatives. It buckets the second mask by 16 bits and visits exactly the buckets disjoint on those bits. There are 24 ordered representative-first pairs surviving the 64-bit disjointness test, all overlapping on both lag-14 parities. Rotating both slots simultaneously and dropping order gives 768 distinct pairs. None touches the twelve mandatory large slots. The exact four adjacent-residue requirements are (45,45,45,45) for 704 of these and either (44,45,44,45) or its rotation for 32 each. Lag 9 governs adjacent pairs; the other odd lags cannot add a stricter requirement after two omissions.

## The trade in total slots

Each opposite small rectangle has 315² pairs. If a raw small slot has class-one counts w_0,…,w_3, it covers 315Σw_i−2(w_0w_2+w_1w_3) pairs across the two rectangles. Start with the actual contributions of the 21 mandatory slots and add the largest remaining physical slot contributions, without reusing any. This gives necessary small counts:
```
nonconstant large omissions     0       1       2
opposite residue demand         79      80      81
minimum small count            158     160     162
minimum large count            274176  274175  274174
minimum total (lower bound)    274334  274335  274336
```
These are lower bounds, not designs. For a construction, keep all large slots except 0. From the published 213-slot bank remove only **96,498,1103,2254,127,1909**. The resulting 207 small slots retain all mandatory slots and have exact off-diagonal distances at least 73,79,73 by positive residue difference 1,2,3. With no nonconstant large omissions the required distances are only 43,79,43. The two-prime bank therefore uses **274383** slots. This is four fewer than the published construction using 213 small slots and maximizing large omissions. It does not prove that the true optimum avoids nonconstant large omissions.

## Replay

The large word rotation is multiplication of a raw slot by 4, as in the [dihedral response calculation](https://github.com/eliottcassidy2000/math/commit/d7c713fcfe8bfd8f3b9ee7d95b350c17b11dfc62): the raw word at k reads the quadratic character (counting zero as a square) of g(2¹⁹·4^t k), with g(x)=x²+4x+2. Thus rotating a pair of slots simultaneously is valid even though the individual punctured bank is not rotation invariant.

```js

function sqpow(a,n,p){let z=1%p;for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)z=z*a%p;return z;}
function board(p,o,n){
 const a=sqpow(2,sqpow(2,n-1,o),p),C=sqpow(2,2*n+3,p);
 return [a,C];
}
function bits(p,o,n,S){
 const [a,C]=board(p,o,n),F=(a*a+1)%p,r=new Uint32Array(Math.ceil(p/32));
 for(let k=0,x=(a+1)%p;k<p;k++,x=(x+C)%p)if(S[(x*x%p-F+p)%p])r[k>>5]|=1<<(k%32);
 return r;
}
function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24;}


const pn=2521,NS=1260,Ssmall=new Uint8Array(pn);for(let i=0;i<pn;i++)Ssmall[i*i%pn]=1;
const U=Array.from({length:NS},(_,i)=>bits(pn,1260,i+8,Ssmall));
const need=[0,45,81,45], mandatory=[513,724,2491,2255,1921,736,1336,1242,2493,79,911,453,1906,1517,31,2131,1623,2312,2096,2513,961];
const b=(i,k)=>(U[i][k>>5]>>>(k&31))&1;

const p=274177,S=new Uint8Array(p),lo=new Uint32Array(p),hi=new Uint32Array(p),ret=[230600,211838,113579,173483,50230,213198,267043,42555,155399,94949,133547,135026];
for(let i=0;i<p;i++)S[i*i%p]=1;
for(let i=0;i<64;i++){
 const [a,C]=board(p,128,i+8),F=(a*a+1)%p,A=i<32?lo:hi;
 for(let k=0,x=(a+1)%p;k<p;k++,x=(x+C)%p)if(S[(x*x%p-F+p)%p])A[k]|=1<<(i%32);
}

const E=0x55555555,O=0xaaaaaaaa;
function mask(lag){
 const L=new Uint32Array(p),H=new Uint32Array(p);
 for(let k=0;k<p;k++){
  const a=lo[k],b=hi[k];
  L[k]=a^((a>>>lag)|(b<<(32-lag)));H[k]=b^((b>>>lag)|(a<<(32-lag)));
 }
 return [L,H];
}
const [P,Q]=mask(28),[X,Y]=mask(14);
const sets=Array.from({length:1<<16},()=>[]);
for(let b=1;b<p;b++)sets[P[b]&65535].push(b);
const seen=new Uint8Array(p), pairs=[], reps=[],counts=Array(4).fill(0);let checks=0;
for(let a=1;a<p;a++)if(!seen[a]){
 let z=a;do{seen[z]=1;z=4*z%p;}while(z!==a); reps.push(a);
 const avail=(~P[a])&65535;
 for(let s=avail;;s=(s-1)&avail){
  for(const b of sets[s]){checks++;if(!(P[a]&P[b])&&!(Q[a]&Q[b])){
   let v=(X[a]&X[b])|(Y[a]&Y[b]);counts[(+!!(v&E))+2*(+!!(v&O))]++;pairs.push([a,b]);}}
  if(!s)break;
 }
}
const ids=new Set(), shapes=new Map();
function bit(k,j){return j<32?(lo[k]>>>j)&1:(hi[k]>>>(j-32))&1;}
for(const [a,b] of pairs){
 let u=a,v=b;
 for(let r=0;r<64;r++){
  const key=Math.min(u,v)*p+Math.max(u,v);
  if(!ids.has(key)){
   ids.add(key);const L=[43,43,43,43];
   // All lag-9 pairs are the adjacent residue bottleneck. Test both omissions there.
   for(let j=0;j<64;j++){
    const other=(j+9)&63,t=(j%4);
    const loss=(bit(u,j)^bit(u,other))+(bit(v,j)^bit(v,other));
    L[t]=Math.max(L[t],43+loss);
   }
   const z=L.join();shapes.set(z,(shapes.get(z)||0)+1);
  }
  u=u*4%p;v=v*4%p;
 }
}

const W=[2,18,24,27,31,47,57,58,78,79,119,146,158,184,193,207,226,227,230,240,251,262,272,273,285,291,296,328,329,342,360,363,371,398,399,428,444,451,453,461,483,492,496,513,570,595,611,622,644,656,662,664,669,675,680,706,711,716,722,724,736,746,792,815,862,864,883,909,911,914,916,922,930,932,948,961,971,982,986,990,996,1000,1002,1015,1029,1032,1035,1051,1059,1066,1069,1086,1106,1127,1154,1173,1207,1225,1242,1244,1250,1271,1273,1274,1280,1286,1307,1316,1328,1336,1378,1382,1390,1402,1414,1422,1452,1454,1455,1458,1466,1474,1483,1502,1504,1515,1517,1527,1534,1536,1546,1551,1572,1575,1588,1617,1622,1623,1629,1653,1674,1703,1729,1760,1782,1812,1824,1841,1855,1856,1862,1869,1906,1908,1917,1921,1945,1973,1993,2011,2021,2024,2030,2033,2046,2092,2096,2131,2142,2152,2154,2171,2180,2193,2204,2212,2219,2227,2231,2246,2252,2255,2266,2269,2275,2298,2306,2312,2317,2327,2338,2358,2380,2403,2416,2418,2428,2442,2456,2463,2465,2466,2473,2491,2493,2513,2518];

const cut28=Array.from({length:33},(_,d)=>{
 let q=0;for(let k=0;k<p;k++){const t=d<32?(lo[k]>>>d)&1:hi[k]&1;q+=t^(lo[k]&1);}return q;
});
const mn=(r)=>Math.min(...cut28.filter((_,d)=>d>0&&(d%4===r||(64-d)%4===r)));
if([0,1,2,3].map(mn).join()!=="136802,136758,136722,136758")throw Error("lag minima");
if(cut28.slice(1).some((z,i)=>((i+1)&1)&&i+1!==9&&z<136760))throw Error("other odd lag");
if(Math.min(...cut28.filter((_,d)=>d>0&&d%4===2&&d!==14))<136724)throw Error("other opposite lag");
const raw=Array(4).fill(0),kept=new Uint8Array(p);
for(const k of ret)kept[k]=1;
for(let k=1;k<p;k++){
 if(!((X[k]|Y[k])&E)||!((X[k]|Y[k])&O))throw Error("lag14 constant on a parity");
}
for(const [a,b] of pairs){let u=a,v=b;for(let r=0;r<64;r++){if(kept[u]||kept[v])throw Error("mandatory large");u=4*u%p;v=4*v%p;}}
if(String(counts)!=="0,0,0,24"||ids.size!==768||shapes.get("45,45,45,45")!==704||
   shapes.get("44,45,44,45")!==32||shapes.get("45,44,45,44")!==32||shapes.size!==3)throw Error("omission types");
let mi=Array(4).fill(Infinity);
const selected=F=>F.map(row=>{const v=new Uint32Array(7);W.forEach((k,i)=>{if(row[k>>5]>>>(k&31)&1)v[i>>5]|=1<<(i&31);});return v;});
const B=selected(U);
for(let i=0;i<NS;i++)for(let j=i+1;j<NS;j++){
 let r=(j-i)%4,d=0;if(!r)continue;
 for(let k=0;k<7;k++)d+=pop(B[i][k]^B[j][k]);
 mi[r]=Math.min(mi[r],d);
}
if(String(mi.slice(1))!=="73,79,73"||W.length!==207||new Set(W).size!==207||
  W.some(k=>k<0||k>=pn)||mandatory.some(k=>!W.includes(k)))throw Error("small bank");
let init=0,avail=[];
for(let k=0;k<pn;k++){
 const a=[0,0,0,0];for(let j=0;j<NS;j++)a[j%4]+=b(j,k);
 const z=315*a.reduce((s,u)=>s+u,0)-2*(a[0]*a[2]+a[1]*a[3]);
 if(mandatory.includes(k))init+=z;else avail.push(z);
}
avail.sort((a,b)=>b-a);
for(const [h,m] of [[79,158],[80,160],[81,162]]){
 const at=(k)=>init+avail.slice(0,k-21).reduce((s,x)=>s+x,0);
 if(!(at(m-1)<2*315**2*h&&2*315**2*h<=at(m)))throw Error("small lower bound");
}
```
