# Cap-eleven interruption admissibility has 28,344 minimal obstructions

Complement the [maximum-interruption census](https://github.com/eliottcassidy2000/math/blob/72e3ea598bc3137f99f4af31f2a474b4ead1613d/research/littlewood-gilbreath-cap-eleven-unavoidable-composite-antichain.md). Fix all 141 marked offsets. Among the 122 offsets surviving forced phases through 47, a proposed extra-prime set is locally admissible exactly when it contains none of **28,344 minimal forbidden subsets**.

| Cardinality | 2 | 3 | 4 | 5 | 6 | 8 | 9 | 16 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Minimal forbidden subsets | 12 | 90 | 252 | 64 | 144 | 1,734 | 3,888 | 22,160 |

Each minimal subset blocks **exactly one** prime. Some larger transversals already contain a smaller obstruction from a different prime, so multiplying residue capacities without inclusion-pruning overcounts substantially. Eighteen offsets occur in **no** obstruction:
     
    30, 32, 122, 170, 222, 240, 362, 446, 458, 632, 720, 836, 1076, 1130, 1248, 1298, 1706, 1818
     
Each of those 18 can be freely adjoined to *any* admissible subset, not merely to any maximum. They are therefore present in every inclusion-maximal extension. The complex is not a matroid: the restrictions to offsets (2,978,326) allow the pair {2,978}, but neither of its elements can extend the admissible singleton {326}. The two blocked pairs hit opposite missing classes modulo 61, the only prime with a two-site obstruction.

To prove completeness, any blocking prime must have all of its missing marked classes represented among the proposed offsets. Larger primes above 263 cannot be blocked by cardinality, and an empty hole class makes a prime irrelevant. Every minimal blocking set is consequently a transversal choosing one element from each missing class at some one of the 11 relevant primes. Such a transversal is nonminimal iff it also blocks a prime with *fewer* missing classes: equal-size transversals cannot properly contain one another. Equal-size repeats would have two labels; none occur. The finite replay below implements exactly that criterion. Admissibility has only local meaning; Dickson with fresh composite guards would realize each admissible interruption pattern, but no actual prime witness is claimed.

```js
const Z=[0,20,42,56,62,66,68,90,98,108,116,138,140,150,168,188,206,210,228,248,270,278,300,320,338,348,350,366,380,396,398,408,410,432,440,462,476,482,486,492,506,528,536,558,578,600,608,630,650,668,678,696,716,738,746,768,788,810,812,822,830,852,860,870,878,900,902,912,920,942,956,962,966,968,990,992,996,1008,1028,1050,1052,1068,1070,1092,1106,1122,1136,1158,1160,1182,1190,1200,1208,1230,1232,1242,1250,1272,1286,1308,1316,1326,1328,1350,1370,1388,1392,1410,1430,1442,1446,1448,1470,1472,1476,1482,1496,1518,1526,1536,1538,1560,1580,1602,1616,1622,1626,1628,1650,1652,1662,1680,1700,1718,1722,1740,1760,1778,1788,1806,1826],H=[2,6,30,32,38,72,96,122,128,132,146,156,170,212,222,236,240,242,252,258,272,296,306,326,332,342,362,402,416,426,446,458,480,500,518,530,546,548,552,560,570,572,588,606,632,648,660,662,690,702,720,728,756,758,780,782,786,800,816,836,866,872,882,908,926,936,978,986,1020,1022,1040,1046,1076,1098,1110,1116,1130,1152,1172,1178,1206,1238,1248,1260,1266,1278,1290,1292,1298,1332,1356,1358,1362,1386,1398,1418,1428,1458,1460,1466,1488,1490,1512,1550,1592,1620,1638,1640,1656,1706,1710,1728,1736,1748,1752,1766,1770,1776,1782,1802,1812,1818];
const prime=p=>Array.from({length:Math.floor(Math.sqrt(p))-1},(_,j)=>j+2).every(d=>p%d);
let D=[];
for(let p=53;p<=263;p+=2)if(prime(p)){
 const used=new Set(Z.map(x=>x%p)),A=[];
 for(let a=0;a<p;a++)if(!used.has(a))A.push([a,H.filter(x=>x%p===a)]);
 if(A.every(x=>x[1].length))D.push({p,A});
}
D.sort((a,b)=>a.A.length-b.A.length);
const E=new Map(),active=new Set(),by={};
for(const {p,A} of D){
 function walk(i,u){
  if(i===A.length){
   for(const q of D){if(q.A.length>=A.length)break;
    const b=new Set(u.map(x=>x%q.p));if(q.A.every(([a])=>b.has(a)))return;}
   const key=[...u].sort((a,b)=>a-b).join(",");
   if(E.has(key))throw Error("unexpected coincident blocker");
   E.set(key,p); by[u.length]=(by[u.length]??0)+1;u.forEach(x=>active.add(x));return;
  }
  for(const x of A[i][1])walk(i+1,[...u,x]);
 }
 walk(0,[]);
}
if(E.size!==28344||JSON.stringify(by)!=="{\"2\":12,\"3\":90,\"4\":252,\"5\":64,\"6\":144,\"8\":1734,\"9\":3888,\"16\":22160}"||
   H.filter(x=>!active.has(x)).join()!=="30,32,122,170,222,240,362,446,458,632,720,836,1076,1130,1248,1298,1706,1818")throw Error("census");
console.log(by);
```
