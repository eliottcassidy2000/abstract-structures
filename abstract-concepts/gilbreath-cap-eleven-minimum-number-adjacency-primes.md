# Cap-eleven adjacency: even unlimited prime size needs 44 additional primes

The [small-prime cutoff](https://github.com/eliottcassidy2000/math/blob/31a13968257d88da6e270ff363f153816314d328/research/cauchy-gilbreath-cap-eleven-adjacency-guard-281-to-307.md) prices the **largest** prime. Instead minimize the **number** of distinct extra primes, without any cutoff. For the cap-eleven 137-transition equality template, after the 14 forced phases through 47, the sharp number is in **[44,46]**. A verified 46-prime bank reaches 521. It and the 14 forced phases guard all 773 skipped odd positions while preserving the 141 selected forms.

**Lower bound even with arbitrarily large primes.** Weight the 122 residual holes by the integer tape in the verifier. Any prime beyond the span 1826 guards at most one; so does any prime with no allowed residue covering two holes. The maximum weight anywhere is M. Exactly 131 primes have any multi-hole class. Give each of these a generous capacity: the larger of M and the maximum weight of one allowed class. Even if 43 extra primes pick the 43 largest such capacities, they can cover at most **998141** weight, less than the needed **999999**. Arbitrarily many singleton possibilities don't change the 43 largest capacities, since every listed capacity is at least M. Overlap can only make actual coverage worse.

The CRT phase, with each N≡−a mod p for the listed (p,a), ensures adjacency *if* all 141 marks are prime. This statement is not about the actual prime occurrence or the cutoff of the finite height search. Reflecting all offsets preserves both bounds.

```js
const z=[0,20,42,56,62,66,68,90,98,108,116,138,140,150,168,188,206,210,228,248,270,278,300,320,338,348,350,366,380,396,398,408,410,432,440,462,476,482,486,492,506,528,536,558,578,600,608,630,650,668,678,696,716,738,746,768,788,810,812,822,830,852,860,870,878,900,902,912,920,942,956,962,966,968,990,992,996,1008,1028,1050,1052,1068,1070,1092,1106,1122,1136,1158,1160,1182,1190,1200,1208,1230,1232,1242,1250,1272,1286,1308,1316,1326,1328,1350,1370,1388,1392,1410,1430,1442,1446,1448,1470,1472,1476,1482,1496,1518,1526,1536,1538,1560,1580,1602,1616,1622,1626,1628,1650,1652,1662,1680,1700,1718,1722,1740,1760,1778,1788,1806,1826],W=[3837,10687,10765,10801,10779,8447,3324,10763,7200,3075,0,10792,10830,5464,10674,10796,2101,10846,10741,6064,7709,10874,5756,10785,10428,10730,10851,10792,10782,6454,10837,10785,2104,10776,7700,5355,10794,5269,10821,10771,4319,7837,10829,8520,10903,10680,1995,10850,7484,10774,10786,9876,10770,13944,5263,10776,10880,10797,10783,10875,10745,7048,10765,10788,1,5302,9501,58,6146,10819,10748,10851,10795,9624,5462,10778,10772,7607,10745,8097,93,0,10743,7612,8899,10739,10785,10769,10709,10175,7584,8133,10685,10721,10662,3261,2756,10744,10752,8249,10775,10782,3392,4976,5570,5613,8770,10729,2925,977,0,10718,596,10739,3113,8627,5800,27,10657,7708,10725,8757],G=[[199,4],[193,81],[83,23],[373,173],[151,2],[233,7],[139,103],[521,446],[239,212],[491,416],[311,214],[67,12],[229,103],[157,81],[53,40],[71,63],[181,30],[89,39],[163,132],[251,5],[281,166],[59,58],[73,50],[103,19],[113,81],[127,4],[107,37],[97,6],[197,32],[379,124],[149,87],[271,214],[383,117],[211,96],[419,72],[167,38],[109,78],[349,131],[173,82],[241,14],[137,84],[317,222],[433,156],[503,326],[179,4],[277,170]];
const prime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d);
const P=Array.from({length:1827},(_,i)=>i).filter(p=>p>2&&prime(p));
const occ=p=>new Set(z.map(x=>x%p));
const fixed=P.filter(p=>p<=47).map(p=>{const S=occ(p);if(S.size!==p-1)throw Error("not forced");return [p,Array.from({length:p},(_,i)=>i).find(a=>!S.has(a))];});
let H=Array.from({length:912},(_,i)=>2*i+2).filter(x=>!z.includes(x)&&fixed.every(([p,a])=>x%p!==a));
if(H.length!==122||W.length!==H.length||W.some(w=>w<0))throw Error("holes");
if(G.length!==46||new Set(G.map(x=>x[0])).size!==G.length||G.some(([p,a])=>p<=47||!prime(p)||occ(p).has(a))||H.some(x=>!G.some(([p,a])=>x%p===a)))throw Error("cover");
const M=Math.max(...W),caps=[];
for(const p of P)if(p>47){
 const S=occ(p),w=Array(p).fill(0),n=Array(p).fill(0);
 H.forEach((x,i)=>{let a=x%p;if(!S.has(a)){w[a]+=W[i];n[a]++;}});
 if(Math.max(...n)>1)caps.push(Math.max(M,...w));
}
const total=W.reduce((a,b)=>a+b,0),upper=caps.sort((a,b)=>b-a).slice(0,43).reduce((a,b)=>a+b,0);
if(total!==999999||upper!==998141||caps.length!==131)throw Error("dual");
console.log({forced:fixed.length,paid:G.length,largest:Math.max(...G.map(x=>x[0])),total,upper});
```
