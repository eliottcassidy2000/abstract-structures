# Cap-eleven Gilbreath equality: the complementary wheel through 89

This is the skipped-address side of [the cap-eleven height replay](https://github.com/eliottcassidy2000/math/blob/daaae541b6e831d9aa3c6590c923216e16749159/research/euler-gilbreath-cap-eleven-height-times-ten.js), taking its span-1826, 141-mark equality shape as input. The finite height exclusion needs only a marked composite. Here we instead ask how much of the complementary composite condition a wheel can certify, assuming all marks survive.

For a forward start greater than 89, the marks force the unique start phase `523335099538278551 mod 614889782588491410` through 47. There are 773 unmarked even shifts between the endpoints, of which 122 survive that wheel. For each new prime p, an allowable residue r means that all marked shifts a have r+a nonzero modulo p. Its binary mask on the 122 holes has bit h set iff r+h is zero modulo p. CRT gives every independent phase tuple, but within each prime only **one** mask is available. A phase tuple certifies exactly the union of its selected masks. Reverse is obtained by h ↦ 1826−h and r ↦ −1826−r; this transports the entire distribution.

| Last wheel prime | Maximum additional holes covered | Phase tuples attaining it |
|---:|---:|---:|
| 53 | 7 | 1 |
| 59 | 13 | 1 |
| 61 | 16 | 2 |
| 67 | 19 | 4 |
| 71 | 22 | 10 |
| 73 | 27 | 4 |
| 79 | 31 | 2 |
| 83 | 34 | 2 |
| 89 | 37 | 2 |

Thus at least **85** of the 122 holes still need a prime factor greater than 89 if the equality shape is realized by consecutive primes. This is a sharp *wheel* count, not a bound on the number of distinct large factors and not a claim that a maximizing phase realizes the primes. The complete phase space through 89 has 3,317,760 tuples. The only two maximizing start-phase vectors (prime order as in the table) are `[13,1,59,55,12,23,41,74,50]` and `[13,1,59,56,12,23,41,74,50]`. Ascending greedy, taking the smallest residue at a tie, covers only 36: at 71 the first-tie choice is 1, while both eventual optima choose 12. The two holes at offsets 32 and 836 have no permissible blocker below 127 even on their own: for each prime below 127 the phase needed to block them either disagrees with the fixed phase or would hit a mark.

Reproduce with this exhaustive replay (Node or modern JS). A separate branch-and-bound using arrays of individual hole multiplicities and the sum of remaining per-prime maxima gave the same optimum and both phase vectors.

```js
const z=[0,20,42,56,62,66,68,90,98,108,116,138,140,150,168,188,206,210,228,248,270,278,300,320,338,348,350,366,380,396,398,408,410,432,440,462,476,482,486,492,506,528,536,558,578,600,608,630,650,668,678,696,716,738,746,768,788,810,812,822,830,852,860,870,878,900,902,912,920,942,956,962,966,968,990,992,996,1008,1028,1050,1052,1068,1070,1092,1106,1122,1136,1158,1160,1182,1190,1200,1208,1230,1232,1242,1250,1272,1286,1308,1316,1326,1328,1350,1370,1388,1392,1410,1430,1442,1446,1448,1470,1472,1476,1482,1496,1518,1526,1536,1538,1560,1580,1602,1616,1622,1626,1628,1650,1652,1662,1680,1700,1718,1722,1740,1760,1778,1788,1806,1826];
const audit=(z)=>{
const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89];
const B=523335099538278551n, H=new Set(z);
const holes=Array.from({length:914},(_,i)=>2*i).filter(h=>!H.has(h)&&P.slice(0,15).every(p=>(Number(B%BigInt(p))+h)%p));
const banks=P.slice(15).map(p=>Array.from({length:p},(_,r)=>r).filter(r=>z.every(h=>(h+r)%p!==0)).map(r=>[r,holes.reduce((m,h,i)=>(h+r)%p?m:m|(1n<<BigInt(i)),0n)]));
const cnt=m=>{let n=0;while(m){m&=m-1n;n++;}return n};
const ans=banks.map(()=>({max:-1,ways:0,hist:{},witness:null}));const a=[];
function rec(j,m){for(const [r,next] of banks[j]){a[j]=r;const u=m|next,k=cnt(u),d=ans[j];d.hist[k]=(d.hist[k]??0)+1;if(k>d.max){d.max=k;d.ways=0;d.witness=a.slice(0,j+1);}if(k===d.max)d.ways++;if(j+1<banks.length)rec(j+1,u);}}
rec(0,0n);const greedy=[];let mask=0n;for(const b of banks){const [r,m]=b.reduce((x,y)=>cnt(mask|y[1])>cnt(mask|x[1])?y:x);mask|=m;greedy.push([r,cnt(mask)]);}return {holes:holes.length,sizes:banks.map(b=>b.length),ans,greedy};
};
const r=audit(z);
const top=r.ans.at(-1);
if(r.holes!==122 || top.max!==37 || top.ways!==2 ||
   Object.values(top.hist).reduce((a,b)=>a+b,0)!==3317760) throw Error("wheel");
console.log(r);
```

The universal implication is just the per-prime divisor condition. Conversely, after choosing the maximizing CRT phases, one can assign one distinct prime exceeding 1826 to each remaining hole and again apply CRT without hitting a mark. Primality of the marks in such a progression would require a prime-tuple theorem; the wheel supplies neither a bound on the first realization nor a contradiction to its existence.

## Three archive transfers
- [Toothpick Hamilton-count gradient](https://github.com/eliottcassidy2000/math/blob/85d1d3c9d759dd8044c7e1584ff7252b8d88a094/research/tournament-two-arc-selector-toothpick-contact-code.md): a circulation disappears under a signed aggregate. Here a duplicated blocker likewise disappears under the union; the sum of mask sizes is only an upper bound, not a certificate.
- [Airy force versus torque](https://github.com/eliottcassidy2000/math/blob/1fb7f9a95f675f7e5dbc155e0f4b7c665bc025d0/research/gauss-nemenyi-mac-lane-global-airy-skew-period.md): global zero force does not certify zero torque. Here survival of all marked offsets does not certify compositeness on skipped offsets; the complementary address mask is an independent readout.
- [Extremal-polyomino hull correction](https://github.com/eliottcassidy2000/math/blob/ed57e95290b44438dacbb74e83d4a4fb7e29bc05/research/weil-level-five-polyomino-chirality-and-bernoulli-hull-correction.md): real equalization misses a residue-dependent correction. Here independently maximizing each congruence class misses integer intersections, so phase profiles must retain the actual footprints as well as counts.
