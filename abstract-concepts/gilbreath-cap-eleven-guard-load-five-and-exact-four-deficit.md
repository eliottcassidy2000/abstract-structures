# The cap-eleven equality board saturates at load five; load four loses exactly two

For the [137-transition cap-eleven shape](https://github.com/eliottcassidy2000/math/blob/daaae541b6e831d9aa3c6590c923216e16749159/research/euler-gilbreath-cap-eleven-height-times-ten.js), require every one of the **773** skipped odd sites to have k distinct odd-prime guards (so losing any k−1 reports leaves every composite covered). In the head of odd primes through half the span, **913**, there are 155 useful prime colors. The sum of their individual maximum credits is **1617**, or **1462** after charging one for each prime. The minimum counts and cutoffs are:

| Coverage k | Best head credit | Best head saving | Least total odd guards | Least possible largest prime |
|--:|--:|--:|--:|--:|
| 4 | 1615 | 1460 | 1632 | 13807 |
| 5 | 1617 | 1462 | 2403 | 21407 |
| any k≥5 | 1617 | 1462 | 773k−1462 | (773k−1617)-th prime above 913 |

This raises the onset from [four on the maximal cap-eight and cap-nine shapes](https://github.com/eliottcassidy2000/abstract-structures/blob/a1af72a03d22fe26112e0510943c6a64aecdcd6d/abstract-concepts/gilbreath-guard-saturation-cap-eight-nine-and-nonmonotone-extension.md). These are shape-level CRT certificates, not a prime occurrence or a further finite-height exclusion.

## Why four loses two, not one

An offset residue r at prime p forces compositeness on that class by choosing start residue −r (for starts above the guard primes). At both objectives any head solution within one unit of the independent bound must keep 3, 5, 11, 13, and 29: their largest masks have size at least three and their marked-safe phases are unique. All five hit **+334**, already wasting one unit at load four. Therefore every other useful prime with maximum mask of size ≥2 must be used with a maximum mask: any local capacity loss would spend a second unit even before accounting for overlap. Omitting a size-one prime is free only for the count objective and does not affect the groups below.

Prime 61 has two maximum masks:
* Class **2** hits **+124**, already hit by the unique maximum classes at 3, 5, 19 and 53.
* Class **21** hits **+204**, already hit by the unique maximum classes at 5, 7, 13 and 31.

Either way there is a second wasted unit. Conversely the load-four witness below uses maximum masks at every useful head prime and has precisely two overfull sites, +124 and +334, both of load five. A separate all-capacity witness has maximum load five, proving the saturation threshold for both objectives. Above the head, all primes are interchangeable singletons because any two offsets differ by an even number at most 1826; no odd prime above 913 can divide that difference. Complete each uncovered incidence with a fresh singleton, taking them in prime order when minimizing the cutoff. This proves both optima.

## Exact certificates

```js
const Z=[0,20,42,56,62,66,68,90,98,108,116,138,140,150,168,188,206,210,228,248,270,278,300,320,338,348,350,366,380,396,398,408,410,432,440,462,476,482,486,492,506,528,536,558,578,600,608,630,650,668,678,696,716,738,746,768,788,810,812,822,830,852,860,870,878,900,902,912,920,942,956,962,966,968,990,992,996,1008,1028,1050,1052,1068,1070,1092,1106,1122,1136,1158,1160,1182,1190,1200,1208,1230,1232,1242,1250,1272,1286,1308,1316,1326,1328,1350,1370,1388,1392,1410,1430,1442,1446,1448,1470,1472,1476,1482,1496,1518,1526,1536,1538,1560,1580,1602,1616,1622,1626,1628,1650,1652,1662,1680,1700,1718,1722,1740,1760,1778,1788,1806,1826];
const guards4=[[911,2],[3,1],[17,12],[7,1],[5,4],[13,9],[47,45],[29,15],[23,14],[19,10],[43,24],[37,7],[53,18],[11,4],[41,28],[59,16],[31,18],[113,12],[61,2],[227,2],[89,16],[67,11],[181,12],[151,10],[71,70],[97,6],[907,8],[79,58],[73,72],[149,24],[127,30],[107,50],[179,2],[83,11],[109,38],[223,6],[449,6],[173,36],[439,14],[103,100],[883,32],[131,27],[211,46],[293,40],[101,41],[443,40],[139,8],[887,26],[431,32],[281,86],[163,120],[433,60],[877,28],[167,54],[881,38],[421,96],[853,30],[137,128],[839,132],[277,86],[269,122],[863,76],[283,30],[271,102],[823,130],[193,5],[197,37],[857,104],[157,112],[257,58],[199,72],[859,52],[251,37],[397,82],[419,34],[191,49],[797,172],[239,222],[827,122],[773,146],[367,174],[409,182],[829,36],[821,126],[809,88],[263,226],[739,170],[401,128],[241,166],[733,240],[353,296],[379,182],[743,170],[751,144],[389,176],[719,220],[709,132],[811,18],[349,342],[383,220],[229,33],[757,84],[373,54],[787,208],[761,50],[307,282],[769,82],[641,156],[677,236],[659,296],[359,52],[317,302],[727,186],[233,7],[313,13],[599,310],[653,146],[661,96],[643,418],[593,272],[613,236],[347,178],[337,164],[601,258],[701,294],[541,384],[683,254],[547,498],[563,362],[509,242],[521,416],[691,306],[673,258],[311,191],[331,324],[569,448],[467,27],[619,252],[617,362],[571,524],[631,330],[647,222],[457,332],[607,298],[577,430],[587,156],[491,27],[557,242],[523,272],[463,436],[503,292],[479,91],[487,378],[499,404],[461,326]];
const guards5=[[43,24],[3,1],[11,4],[23,14],[19,10],[59,16],[31,18],[17,12],[53,18],[5,4],[911,2],[37,7],[7,1],[13,9],[29,15],[47,45],[41,28],[61,2],[89,16],[113,12],[227,2],[151,10],[67,11],[181,8],[71,12],[149,24],[97,6],[79,58],[907,8],[73,52],[449,28],[179,2],[127,30],[109,38],[83,11],[223,6],[107,102],[293,40],[101,29],[173,18],[887,26],[443,38],[139,34],[439,14],[881,32],[883,36],[103,58],[877,26],[433,70],[431,32],[167,122],[131,27],[137,128],[211,46],[281,82],[163,76],[283,30],[857,52],[863,50],[859,72],[157,78],[421,54],[853,60],[277,86],[419,60],[199,112],[269,32],[197,37],[839,104],[271,132],[409,96],[193,5],[191,49],[263,146],[829,6],[821,170],[823,156],[827,122],[397,82],[401,36],[811,72],[809,38],[389,242],[797,88],[257,146],[251,37],[239,164],[383,220],[787,40],[241,166],[379,182],[373,236],[773,96],[367,306],[769,128],[229,33],[233,222],[761,170],[757,126],[349,174],[359,54],[353,120],[751,84],[727,222],[733,172],[739,258],[347,308],[743,326],[719,272],[337,85],[691,180],[709,132],[317,71],[331,53],[701,144],[673,226],[311,118],[661,186],[659,272],[313,13],[307,189],[683,176],[677,156],[643,306],[641,208],[653,242],[647,298],[613,212],[617,254],[607,342],[631,96],[619,302],[577,362],[601,258],[599,286],[593,342],[587,446],[571,240],[569,458],[557,292],[547,236],[541,294],[563,332],[521,3],[523,252],[499,430],[509,318],[491,416],[457,89],[479,15],[487,324],[461,201],[503,354],[467,11],[463,406]];
const P=[];
for(let p=2;p<22000;p++)if(P.every(q=>q*q>p||p%q))P.push(p);
const B=Array.from({length:912},(_,i)=>2*i+2).filter(b=>!Z.includes(b));
const Head=new Map();
for(const p of P.filter(p=>p>2&&p<=913)){
 const M=Array.from({length:p},(_,r)=>r).filter(r=>Z.every(z=>z%p!==r))
 .map(r=>[r,B.filter(b=>b%p===r)]);
 const m=Math.max(...M.map(x=>x[1].length)); if(m)Head.set(p,M.filter(x=>x[1].length===m));
}
const forced=(b,ps)=>ps.every(p=>Head.get(p).every(x=>x[1].includes(b)));
const first=[3,5,11,13,29];
if(!forced(334,first)||first.some(p=>new Set(Z.map(z=>z%p)).size!==p-1||
 Head.get(p)[0][1].length<3)||!forced(124,[3,5,19,53])||!forced(204,[5,7,13,31])||
 Head.get(61).map(x=>x[0]).join()!=="2,21"||!Head.get(61)[0][1].includes(124)||
 !Head.get(61)[1][1].includes(204))throw Error("obstruction");
const tot=[...Head.values()].reduce((s,M)=>s+M[0][1].length,0);
if(B.length!==773||Head.size!==155||tot!==1617)throw Error("head ledger");
for(const [k,G,expect] of [[4,guards4,2],[5,guards5,0]]){
 if(new Set(G.map(x=>x[0])).size!==155||G.length!==155||
    G.some(([p,r])=>!Head.get(p).some(x=>x[0]===r)))throw Error("head witness");
 const holes=B.map(b=>[b,G.filter(([p,r])=>b%p===r).length]).filter(x=>x[1]>k);
 const loss=holes.reduce((s,[b,v])=>s+v-k,0);
 if(loss!==expect)throw Error("loss");
 const tail=k*B.length-tot+loss;
 console.log({k,holes,guards:Head.size+tail,cutoff:P.filter(p=>p>913)[tail-1]});
}
```

## What every optimal fourfold head has in common

In every optimal solution for either objective, all 155 useful head primes are used at their own maximum. At prime 61 the start must be **−2 modulo 61**. In fact the marked-safe options at 61 are exactly classes 2 and 21; class 21 overfills *two* distinct holes, +204 and +1302, on top of +334 (the additional forced group at +1302 is 11, 19, 23, 37). These conflicts would exceed the optimal loss of two. Class 2 fixes the two losses at **+124 and +334**. The argument in the proof above then leaves no budget for dropping a useful prime or taking any nonmaximal mask; the smallest head capacity is two, so dropping a head prime costs even under the count objective.

This rigid coordinate does not make the rest rigid. There are **at least 79,884,208,115,712 distinct optimal head phases**. Starting from the explicit `guards4` witness above, the following 14 primes admit independent choices with the listed multiplicities. Protect the original loads pessimistically: when varying one prime, charge an extra unit at *every* hole that any of its choices could hit newly, without crediting any removed hit. Keep the load at most four except at +124 and +334 (at most five there). This verifies the entire Cartesian product rather than merely individual one-prime moves. Every phase in it admits a tail completion and has the same optimal two-unit loss. This is a lower bound on the number of phases, not an exact count, and not prime occurrence. Compare [Neményi's minimum-period result](https://github.com/eliottcassidy2000/abstract-structures/blob/3ac2ff042018955eb5dc9bfd638ec6cd11699ad2/abstract-concepts/gilbreath-robust-guard-periods-before-saturation.md) for the identical guard-prime set underlying the cheapest periods.

Append this exact check to the preceding replay:

```js
const phase61=Array.from({length:61},(_,r)=>r).filter(r=>Z.every(z=>z%61!==r));
if(phase61.join()!=="2,21" || !forced(1302,[11,19,23,37]) ||
   !Head.get(61)[1][1].includes(1302) ||
   [...Head.values()].some(q=>q[0][1].length<2))throw Error("rigidity");
const selected=new Map(guards4);
const baseMasks=new Map([...Head].map(([p,Q])=>[p,new Set(Q.find(([r])=>r===selected.get(p))[1])]));
const loads=new Map(B.map(b=>[b,[...baseMasks.values()].filter(M=>M.has(b)).length]));
let card=1n;
for(const [p,k] of [[457,297],[467,197],[463,64],[461,37],[479,14],[491,13],[487,11],[499,2],[503,3],[509,2],[523,2],[541,3],[547,2],[571,2]]){
 const M=baseMasks.get(p);
 const Q=Head.get(p).filter(([r,J])=>J.every(b=>M.has(b)||loads.get(b)<(b===124||b===334?5:4)));
 if(Q.length!==k)throw Error("box length");
 const add=new Set(Q.flatMap(([r,J])=>J.filter(b=>!M.has(b))));
 for(const b of add)loads.set(b,loads.get(b)+1);
 card*=BigInt(k);
}
if(card!==79884208115712n)throw Error("box volume");
console.log(String(card));
```
