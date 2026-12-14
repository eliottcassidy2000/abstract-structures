# Weighted total-bank bound at the Fermat quotient ceiling

At 68,400 wrong replies, with both physical banks available and the original mandatory slots retained, the minimum total fixed bank for the quotient lies in **[274340,274381]**. This strengthens the [unweighted global trade](https://github.com/eliottcassidy2000/abstract-structures/blob/1f8fd83fe0e94c31ee4ec6b45c67f6584ee52032/abstract-concepts/fermat-phase-quotient/mixed-ceiling-global-budget-and-omission-types.md), and combines with the [weighted fixed-puncture lower bound](https://github.com/eliottcassidy2000/math/commit/1de0f0167127095efe954efbe51abddb7e251c1f). This does not decode the full phase at this error budget.

## Charge the rail trade at all three demands

The classified lag-28 masks allow at most two nonconstant large omissions. With zero, one or two such omissions the two opposite-residue rectangles require respectively 79,80,81 small-prime separations on every pair. In each case the published pair-orbit weights from Neményi give the following positive deficits, after crediting the mandatory reads and the exact number of available physical slots. The two columns split on at most six or at least seven added slots from the raw orbit of slot 2.

| Required opposite distance | Small-bank size rejected | At most six | At least seven |
|---:|---:|---:|---:|
|79|163|89,426,766|91,577,015|
|80|165|97,431,082|98,874,969|
|81|168|435,376|1,172,940|

Thus the required small counts are at least 164,166,169 respectively. Adding the corresponding large lower counts 274176,274175,274174 gives totals at least 274340,274341,274343. This proves one bound on the joint optimum; it does not require a commitment to maximizing omissions at the large prime.

## Construction

Keep all nonconstant large slots. Start from the published 209-slot small witness for the maximal puncture and remove **2103, 723, 2109, 1815**. The resulting 205 slots keep all mandatory reads and give minimum distances 72,79,67 at positive residue differences 1,2,3. The unpunctured nonconstant large rail needs only 43,79,43 on those rectangles. The resulting bank has 274381 total slots. This is two fewer than the prior explicit global construction.

The verifier uses the identical integer weights from the pinned proof, evaluated at the other two demands as well, then checks the entire new small bank independently.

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




const A=[513,724,2491,2255,1921,736,1336,1242,2493,79,911,453,1906,1517,31,2131,1623,2312,2096,2513,961];

const K=[3,7,24,26,31,35,41,42,63,74,75,79,90,98,99,112,113,116,119,143,145,149,151,166,182,190,197,199,201,208,215,217,244,262,263,265,282,290,301,315,317,370,380,394,398,408,409,429,439,453,455,466,473,478,512,513,528,561,570,592,630,635,647,654,672,681,687,689,704,706,724,728,736,754,761,768,773,776,778,786,793,802,813,824,848,892,894,895,903,911,920,926,943,958,961,1017,1046,1053,1070,1092,1100,1103,1123,1131,1164,1194,1199,1210,1211,1219,1220,1225,1237,1242,1252,1259,1270,1287,1293,1307,1336,1347,1356,1366,1372,1378,1379,1395,1407,1425,1477,1482,1484,1485,1503,1505,1507,1517,1570,1600,1609,1617,1623,1630,1660,1680,1688,1694,1773,1777,1786,1794,1798,1803,1824,1825,1846,1884,1898,1906,1914,1921,1956,1958,1988,2037,2051,2066,2072,2073,2079,2096,2131,2132,2144,2151,2157,2193,2199,2219,2226,2228,2233,2255,2259,2268,2269,2270,2310,2312,2314,2319,2322,2329,2373,2391,2399,2401,2420,2435,2480,2491,2493,2501,2513];
const L=[[4,170,45497],[1,1139,57730],[4,1202,116950],[0,430,16780],[0,746,60896],[9,179,3996],[1,487,171867],[5,1163,14406],[5,611,218841],[0,174,65162],[1,271,127883],[8,1058,64317],[4,1070,181144],[0,458,112705],[1,1239,9027],[1,19,142747],[0,1082,171382],[8,470,98310],[4,242,12418],[5,987,78592],[0,918,360],[8,450,113858],[0,594,191364]],H=[[9,283,30087],[1,19,243376],[4,934,29591],[4,582,30524],[4,1070,51419],[8,450,8884],[0,174,68366],[0,594,161305],[8,1058,241035],[9,179,33536],[0,1082,83373],[0,746,124217],[5,987,75871],[4,1202,139622],[0,430,4247],[1,195,6042],[1,1139,89342],[1,487,53373],[1,271,20848],[0,918,190005],[5,611,160921],[4,966,218511],[4,806,5009]];
const p=2521;
function rows(p,o,n){const S=new Uint8Array(p);for(let i=0;i<p;i++)S[i*i%p]=1;return Array.from({length:n},(_,i)=>bits(p,o,i+8,S));}
const U=rows(p,1260,1260),get=(a,k)=>(a[k>>5]>>>(k&31))&1;
const g=sqpow(4,12,p), mark=new Uint8Array(p), orbs=[];
for(let k=1;k<p;k++)if(!mark[k]){
 let j=k,s=[];do{mark[j]=1;s.push(j);j=j*g%p;}while(j!==k);
 if(s.length!==105)throw Error("orbit");orbs.push(s);
}
if(orbs.length!==24||orbs[1][0]!==2)throw Error("orbit index");
const mandatory=new Set(A);
function certify(W,limited,total,demand){
 const score=k=>W.reduce((s,[i,j,c])=>s+c*(get(U[i],k)^get(U[j],k)),0);
 const need=W.reduce((s,[i,j,c])=>{
  if((j-i+1260)%4!==2||i>=12||c<0)throw Error("weight");
  return s+c*demand*105;
 },0);
 let M=total-21,paid=0,charges=[];
 for(let i=0;i<24;i++){
  const O=orbs[i],w=O.reduce((s,k)=>s+score(k),0);
  let n=O.filter(k=>!mandatory.has(k)).length;paid+=(105-n)*w;
  if(i===1){if(limited)n=Math.min(n,6);else{n-=7;M-=7;paid+=7*w;}}
  charges.push(...Array(n).fill(w));
 }
 charges.sort((a,b)=>b-a);
 return need-paid-charges.slice(0,M).reduce((a,b)=>a+b,0);
}

const limits=[[79,163,89426766,91577015],[80,165,97431082,98874969],[81,168,435376,1172940]];
for(const [d,m,l,h] of limits)if(certify(L,true,m,d)!==l||certify(H,false,m,d)!==h)throw Error("weights");
if(K.length!==205||new Set(K).size!==205||A.some(k=>!K.includes(k)))throw Error("mandatory");
const W=U.map(row=>{const z=new Uint32Array(7);K.forEach((k,t)=>z[t>>5]|=get(row,k)<<(t&31));return z;});
const m=Array(4).fill(Infinity);
for(let i=0;i<1260;i++)for(let j=i+1;j<1260;j++){
 let r=(j-i)%4;if(!r)continue;
 let d=0;for(let k=0;k<7;k++)d+=pop(W[i][k]^W[j][k]);m[r]=Math.min(m[r],d);
}
if(String(m.slice(1))!=="72,79,67")throw Error("small");
```
