# Easier fences can have more rough holes: dimensions 21 and 17 at cap 163

The [four placements whose least full-guard cutoff is 163](https://github.com/eliottcassidy2000/math/blob/95565637387310c429eb04b062455163d3b21d4f/research/nemenyi-gilbreath-five-fence-phase-cross-at-cap-163.md) form two reflected pairs. The shorter pair has one **21-hole** maximal roughness set per orientation, while the longer pair has one **17-hole** set per orientation. This answers the comparison with the [nearest quintuple's two distinct 17-hole cubes](https://github.com/eliottcassidy2000/abstract-structures/blob/73a48a2f5acf9d6b34e658ca8915286addd5aca4/concepts/local-update-global-read/gilbreath-nearest-five-two-roughness-cubes.md). The cap at which a complete fence first exists and the largest family of optional rough holes order the placements differently.

| Types | Start spread | Holes not covered by singleton residues through 79 | Unique maximum extending to all primes |
|:---|---:|---:|---:|
| A,c,A,C,C | 5793662827078 | 22 | 21 |
| c,c,a,C,a | 5793662827080 | 22 | 21 |
| A,a,C,C,B | 7281081998190 | 17 | 17 |
| b,c,c,A,a | 7281081998190 | 17 | 17 |

For the shorter orientation the lost hole is local offset 288 in block 3; its reflection has local offset 4 in block 3. It is the only lost hole among the 22 in the unique maximal set. The longer pair can retain all 17. The same maxima and unique named sets are already seen through prime 79 and remain unchanged through all primes.

## Exact and conditional claims

For each mark-safe prime residue take the set of residual holes it covers. Convolve the sets under union, retaining only inclusion-minimal covered sets. Discarding a superset is exact for maximizing roughness: union with any later guard set preserves inclusion. The smallest size of a resulting covered set gives the maximum optional rough holes. The replay compares prime 79 with all primes through the mark count plus the residual hole count; above that bound removing all selected residue classes still cannot exhaust the wheel.

At any given finite cutoff at least 79, take a start class for the marks plus the selected maximum set. It keeps those selected holes rough and covers every other internal hole through 79, because otherwise the size maximum at 79 would be contradicted. **Conditionally on Dickson–Hardy–Littlewood**, the same start class supports every one of the 2²¹ (or 2¹⁷) prime/composite choices on the rough sites. Give each intended composite site its own fresh prime larger than both the cutoff and the footprint, so that it kills no other designated site. CRT gives a progression; the designated prime forms on it remain admissible. This is not a proof of existence of any such consecutive-prime blocks.

The distinction uses the [hole-fence atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/b771bb6684165f8d4bdab765e9cffa85760df072/abstract-concepts/shared-hole-fences-local-star-vs-global-core.md) for local versus joint obstructions, the [weighted phase cross](https://github.com/eliottcassidy2000/math/blob/95565637387310c429eb04b062455163d3b21d4f/research/nemenyi-gilbreath-five-fence-phase-cross-at-cap-163.md) for why phase counts must retain multiplicities, and the [nearest-cube construction](https://github.com/eliottcassidy2000/abstract-structures/blob/73a48a2f5acf9d6b34e658ca8915286addd5aca4/concepts/local-update-global-read/gilbreath-nearest-five-two-roughness-cubes.md) for how maximal roughness becomes a conditional Boolean cube rather than an independence assumption.

```js
const X=[[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,82,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292],[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,214,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,10,12,16,22,30,36,40,42,52,54,64,72,82,84,94,96,106,114,124,126,136,144,154,162,172,180,186,192,196,204,210,220,226,232,240,246,250,252,256,262,264,274,276,280,282,292],[0,4,10,12,16,24,34,40,46,52,60,70,72,82,90,96,100,102,112,114,124,132,142,150,154,156,160,166,172,180,184,186,192,202,210,216,222,226,234,244,250,256,264,270,276,286,294]];
const rows=[[[0,5,0,2,2],[0,2346030053736,2626695451380,4018959046228,5793662827078]],[[0,3,2,2,1],[0,116157811266,2787932589568,5536659840838,7281081998190]],[[4,5,5,0,3],[0,1744422157350,4493149408620,7164924186924,7281081998190]],[[5,5,3,2,3],[0,1774703780850,3166967375700,3447632773342,5793662827080]]];

const prime=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return false;return n>=2};
const P=Array.from({length:600},(_,i)=>i+2).filter(prime);
const out=[];
for(const [w,h] of rows) {
 const A=w.flatMap((j,i)=>X[j].map(z=>h[i]+z));
 const H=w.flatMap((j,i)=>Array.from({length:X[j].at(-1)-1},(_,k)=>k+1).filter(z=>!X[j].includes(z)).map(z=>[i+1,z,h[i]+z]));
 const R=P.map(p=>{const bad=new Set(A.map(x=>x%p));return Array.from({length:p},(_,i)=>i).filter(r=>!bad.has(r));});
 const forced=P.filter((p,i)=>p<=79&&R[i].length===1);const U=H.filter(x=>P.every((p,i)=>p>79||R[i].length!==1||R[i][0]!==x[2]%p));
 const bit=i=>1n<<BigInt(i), F=bit(U.length)-1n;
 const ms=P.map((p,i)=>R[i].map(r=>U.reduce((m,x,j)=>x[2]%p===r?m|bit(j):m,0n)));
 const pc=m=>{let i=0;for(;m;m&=m-1n)i++;return i;};
 const antichain=a=>{let z=[];for(const u of [...new Set(a)].sort((x,y)=>pc(x)-pc(y)))if(!z.some(v=>(v&u)===v))z.push(u);return z;};
 function run(B){let masks=[0n];for(let i=0;P[i]<=B;i++)masks=antichain(masks.flatMap(x=>ms[i].map(y=>x|y)));return masks;}
 const m79=run(79), all=run(A.length+U.length);
 const sol=(ms)=>{const k=Math.min(...ms.map(pc));return {d:U.length-k,shapes:ms.filter(m=>pc(m)===k).map(m=>U.filter((_,i)=>!(m&bit(i))).map(x=>x.slice(0,2)))};};
 out.push({w,h,forced,U:U.length,v79:sol(m79),all:sol(all)});
}
if(out.map(x=>x.U).join()!=="22,17,17,22"||out.map(x=>x.all.d).join()!=="21,17,17,21"||out.some(x=>JSON.stringify(x.v79)!==JSON.stringify(x.all)||x.all.shapes.length!==1))throw Error("cube census");
console.log(out.map(x=>[x.w,x.all]));
```
