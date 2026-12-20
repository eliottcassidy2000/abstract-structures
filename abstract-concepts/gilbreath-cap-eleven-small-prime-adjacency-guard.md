# Cap-eleven equality template: all omitted sites can be guarded using primes ≤313

Take the 141 marked offsets of the length-137 cap-eleven equality template in [Euler's exact height sieve](https://github.com/eliottcassidy2000/math/blob/daaae541b6e831d9aa3c6590c923216e16749159/research/euler-gilbreath-cap-eleven-height-times-ten.js). This is a companion result about skipped-prime guards, not a further exclusion of selected prime starts.

The 14 primes 3 through 47 each have a unique allowable phase and already force 651 of the 773 intervening odd offsets composite. There are 122 unguarded after those forced phases. One can cover *all* of them by assigning one phase at each of 50 additional primes up through 313. Conversely, even with optimal phases, primes through 271 cannot guard every omitted site. These are bounds on the guard cutoff, not a proof that 313 is minimal. The same statements hold on the reversed word by reflecting offsets.

A guard listed as (p,a) means impose N≡−a mod p, hence every omitted offset congruent to a is composite once N>313. The selected marks never lie in the guard class. For the table below CRT gives this start residue and modulus (including N odd):
     
    N0 = 55089897827104261787088681367673516908223175062644801192827076614499056055789972529093496051214630041623264585972868632376112361
    M  = 61076929465933196099278943388997855150356143888238371488665496574810764573680243467182799164806563626522181311132959748531230210
     
Every simultaneous prime hit on the 141 marked forms in this progression with N>313 is consecutive automatically. Those linear forms remain admissible: at an assigned prime the chosen phase avoids every marked site; at unassigned primes the slope is invertible and the original template is admissible. In particular primes above 313 cannot be filled by 141 sites. Under the prime-tuples conjecture this compact progression would contain infinitely many realizations, but this provides **no** unconditional prime hit, and does not alter the height exclusion.

**Lower certificate.** Assign the nonnegative integer weights below to a subset of the 122 initially unguarded positions. Their total is 99999. For each p=53,...,271 prime, even if that prime picks its own best allowed phase independently, the weighted coverage is at most the maximum weight in an allowed residue. The sum of these maxima is 99056<99999. Overlaps only reduce actual coverage, proving no solution with cutoff 271. The certificate is exact integer arithmetic, independently of how the weights were found.

```js
const z=[0,20,42,56,62,66,68,90,98,108,116,138,140,150,168,188,206,210,228,248,270,278,300,320,338,348,350,366,380,396,398,408,410,432,440,462,476,482,486,492,506,528,536,558,578,600,608,630,650,668,678,696,716,738,746,768,788,810,812,822,830,852,860,870,878,900,902,912,920,942,956,962,966,968,990,992,996,1008,1028,1050,1052,1068,1070,1092,1106,1122,1136,1158,1160,1182,1190,1200,1208,1230,1232,1242,1250,1272,1286,1308,1316,1326,1328,1350,1370,1388,1392,1410,1430,1442,1446,1448,1470,1472,1476,1482,1496,1518,1526,1536,1538,1560,1580,1602,1616,1622,1626,1628,1650,1652,1662,1680,1700,1718,1722,1740,1760,1778,1788,1806,1826];
const guard=[[3,1],[5,4],[7,1],[11,4],[13,9],[17,12],[19,10],[23,14],[29,15],[31,18],[37,7],[41,28],[43,24],[47,45],[53,40],[59,41],[61,2],[67,11],[71,63],[73,37],[79,78],[83,11],[89,39],[97,35],[101,54],[103,95],[107,102],[109,61],[113,81],[127,114],[131,48],[137,35],[139,38],[149,109],[151,30],[157,1],[163,11],[167,9],[173,99],[179,28],[181,115],[191,121],[193,75],[197,165],[199,51],[211,96],[223,18],[227,119],[229,187],[233,122],[239,103],[241,146],[251,112],[257,32],[263,240],[269,242],[271,156],[277,104],[281,166],[283,72],[293,76],[307,222],[311,244],[313,6]];
const weights=[[2,385],[6,1366],[30,953],[32,977],[38,1101],[72,1040],[96,911],[122,821],[128,575],[132,614],[146,512],[156,1294],[170,1275],[212,541],[222,800],[236,981],[240,423],[242,968],[252,1227],[258,694],[272,943],[296,1373],[306,720],[326,930],[332,849],[342,1030],[362,807],[402,1131],[416,1150],[426,715],[446,1346],[458,1123],[480,225],[500,1047],[518,661],[530,563],[546,1410],[548,601],[552,1163],[560,996],[572,968],[588,1098],[606,1023],[632,1548],[648,690],[660,582],[662,799],[690,680],[702,1304],[720,1033],[728,1045],[756,1304],[758,1431],[780,755],[782,455],[786,1335],[800,905],[816,800],[836,1112],[866,871],[872,836],[882,1109],[908,675],[926,84],[936,620],[978,539],[1020,597],[1022,1186],[1040,910],[1046,1226],[1076,961],[1098,712],[1110,542],[1116,1253],[1130,1116],[1152,657],[1172,760],[1178,938],[1206,379],[1248,1293],[1260,414],[1266,738],[1278,1170],[1290,939],[1292,1027],[1298,974],[1332,1029],[1356,663],[1358,826],[1362,767],[1386,1399],[1398,989],[1418,382],[1428,261],[1458,1150],[1460,982],[1466,628],[1488,1134],[1490,753],[1512,603],[1550,436],[1592,739],[1620,375],[1638,1054],[1640,1112],[1656,384],[1706,181],[1728,716],[1736,262],[1748,990],[1766,502],[1770,837],[1776,73],[1782,894],[1802,592],[1812,1223],[1818,429]];
const prime=p=>p>1&&Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q);
const marked=new Set(z),holes=Array.from({length:912},(_,i)=>2*i+2).filter(x=>!marked.has(x));
const locked=guard.filter(([p])=>p<=47);
if(holes.length!==773||holes.filter(x=>!locked.some(([p,a])=>x%p===a)).length!==122)throw Error("forced");
if(guard.some(([p,a])=>!prime(p)||z.some(x=>x%p===a)) || new Set(guard.map(x=>x[0])).size!==guard.length)throw Error("invalid phase");
if(locked.some(([p,a])=>new Set(z.map(x=>x%p)).size!==p-1||z.some(x=>x%p===a)))throw Error("not forced");
if(holes.some(x=>!guard.some(([p,a])=>x%p===a)))throw Error("unguarded");
if(weights.some(([x,w])=>!holes.includes(x)||w<0||locked.some(([p,a])=>x%p===a)))throw Error("invalid weight");
const total=weights.reduce((s,e)=>s+e[1],0);let upper=0;
for(let p=53;p<=271;p++)if(prime(p)){
 const occ=new Set(z.map(x=>x%p)),w=Array(p).fill(0);
 for(const [x,t] of weights)if(!occ.has(x%p))w[x%p]+=t;
 upper+=Math.max(...w);
}
if(total!==99999||upper!==99056||upper>=total)throw Error("dual");
console.log({total,upper,guards:guard.length});
```
