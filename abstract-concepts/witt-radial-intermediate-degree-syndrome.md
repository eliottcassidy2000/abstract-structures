# The intermediate degree costs a separate syndrome

[The route enumerator](https://github.com/eliottcassidy2000/abstract-structures/blob/2950a6e0167beae1fd8e4552babd8d94b0373b9d/abstract-concepts/witt-radial-geodesic-repair-enumerator.md) counts shortest staged repairs; [the endpoint census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03836e37d01fa658005202dec95afb3849f0853e/research/fermat-project11-radial-nearest-repair-degree-multiplicity.md) counts low-degree final repairs. We intersect the two constraints, including the previously unconstrained **intermediate** degree.

For the two-lane F32 model with first translation 2 (the y-axis binary direction), take routes of total cost 500 and first cost 450. With a final map of Boolean degree at most five, there are 32 routes unrestricted at the intermediate stage. Exactly **16** survive an intermediate degree ceiling of eight, **8** survive seven, and **none** survive six. Intermediate and final maps are pinned and Frobenius equivariant as in the preceding cards. The two palettes that survive degree seven are 310112 and 313023, each with four routes, using the ordered free slope representatives (2,3,6,7,8,9). This is a finite model, not a result about global shtuka existence.

## Exact intermediate top-bit law, all odd field degrees

Subtract the binary coordinate trace from each map so that the final correction A lives on the quotient by both translations and the intermediate correction I on the quotient by the first translation. This trace has degree one and removes the affine gauge, even when the chosen representative changes under Frobenius. Every square thus contributes two entries to the intermediate correction's truth table.

Fix a majority label a for the final correction. On an unequal pair the geodesic forces I=a. On an equal pair the cheapest route instead leaves its old color in place. Consequently, the XOR of the two intermediate entries is zero except on a square where both pairs are equal internally but their labels differ. Indeed, two unequal pairs both take a; if just one pair is equal its label is the unique majority; and if both pairs agree on a common label their sum vanishes. In the exceptional case with labels b and c, the contribution is b XOR c. The optional step changes the pair not yet at its final label, and toggles the contribution by precisely the same b XOR c, independently of which majority a was selected.

The top coefficient of a Boolean function is its whole-table XOR. Each square orbit has odd size, so the vector coefficient equals the XOR of the labels b XOR c on exceptional orbits **not** advanced. Thus lowering the intermediate degree by one is an exact two-bit subset-syndrome problem, independent of endpoint degree, with each advance charged twice its orbit length. In particular at most two exceptional orbits ever need advancing to kill the top term (select a basis of their span); this is a geodesic, not extra total edit cost. At F32 cost 450, all eight palettes have five exceptional orbits. Six have XOR 2 and a unique orbit of mark 2, so their cheapest degree-eight route advances that orbit, moving first cost to 460. The other two have XOR zero, already at 450.

## Reproducible census at the sharp 450 budget

Enumerate the six free colors, retaining odd occurrence of each of four colors. Use F32 with t^5+t²+1. Store 52 two-bit unknowns A at orbit representatives of the 8-bit quotient; the pin is enforced by its majority list {0}. For each point (x,y) with x,y encoded with constant bits clear, read the four corrected votes as S((x,y)+d) XOR d XOR (Tr(x),Tr(y)). On each orbit, impose all scalar binary linear equations constant on its majority list. On the 9-bit quotient for the intermediate, use the same x,y but plus one free bit for the first coordinate's constant term; the two pairs in the square are (0,2) and (1,3). In each pair the intermediate affine expression is either the fixed equal label or A on the square orbit. Use subset Möbius transforms over F2 on the two affine-form tables and set every coefficient beyond the degree ceiling to zero. Elimination on the 104 unknown bits counts solutions as zero or 2^(104-rank). At 450 no optional advance can occur: the local minimum is independent of the majority choice, and 450 is the global lower bound.

| Palette | Degree ≤5 endpoint, intermediate unrestricted | also intermediate ≤8 | also ≤7 | also ≤6 |
|---|---:|---:|---:|---:|
| 021311 | 0 | 0 | 0 | 0 |
| 131201 | 8 | 0 | 0 | 0 |
| 132330 | 8 | 0 | 0 | 0 |
| 201333 | 0 | 0 | 0 | 0 |
| 213303 | 0 | 0 | 0 | 0 |
| 310112 | 8 | 8 | 4 | 0 |
| 313023 | 8 | 8 | 4 | 0 |
| 321110 | 0 | 0 | 0 | 0 |

Archive translations:
- [Biased binary registers and trominoes](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/05-knowledge/results/riemann_odd_clock_biased_binary_register_sharp_23_15_20261211.md): separate local admissible pieces from the global statistic; counting the pieces alone does not enforce that statistic.
- [Neményi isothermal braid](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/research/nemenyi-isothermal-braid-pentagon-marked-tournament-tensor.md): identical endpoint data can mask a constraint on the ordered route. The hidden constraint here is an explicit two-bit syndrome, not a Hurwitz invariant.
- [Zeckendorf and Lonely Runner carry normal form](https://github.com/eliottcassidy2000/math/blob/14b41eb6ce1dc5de3c6dc7c5a21f77da94a57d9e/04-computation/lrc_zeckendorf_bridge_s451.py): separating optional local carries from a boundary debt is useful; here the debt is a finite XOR rather than the path adjacency restriction.

<details><summary>Replay (JavaScript)</summary>

```js
console.log((()=>{
const pop=n=>n?n%2+pop(n>>1):0;
const mul=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&32)a^=37;}return c;};
const sq=a=>mul(a,a), tr=a=>{let s=a;for(let i=0;i<4;i++){a=sq(a);s^=a;}return s;};
const orbit=(N,F)=>{let o=Array(N).fill(-1),r=[];for(let i=0;i<N;i++)if(o[i]<0){let j=i;do{o[j]=r.length;j=F(j);}while(j!==i);r.push(i);}return [o,r];};
const [slope, sr]=orbit(32,sq);
const [o,r]=orbit(256,i=>((sq((i>>4)*2)>>1)<<4)|(sq((i&15)*2)>>1));
const S=(p,x,y)=>x===0?(y===0?0:2):y===0?1:x===y?3:p[slope[Array.from({length:32},(_,i)=>i).find(t=>mul(x,t)===y)]-2];
const M=(arr,w)=>{for(let b=0;b<w;b++)for(let i=0;i<arr.length;i++)if(i>>b&1)arr[i]^=arr[i^(1<<b)];return arr;};
const rhs=1n<<104n;
const V=(i,b)=>1n<<BigInt(2*i+b);
function check(rows, d1,d2, a,b){
 let piv=[], rank=0;
 for(let v of [...rows,...a[0].filter((_,i)=>pop(i)>d1),...a[1].filter((_,i)=>pop(i)>d1),...b[0].filter((_,i)=>pop(i)>d2),...b[1].filter((_,i)=>pop(i)>d2)]){
   while(v&(rhs-1n)){const p=v&-v,k=p.toString();if(piv[k]===undefined){piv[k]=v;rank++;v=0n;break;}v^=piv[k];}if(v)return 0;
 }return 2**(104-rank);
}
let baseHist={},tally={},cases=[],destHist={};
for(let k=0;k<4096;k++){
 const p=Array.from({length:6},(_,i)=>k>>(10-2*i)&3);if([0,1,2,3].some(c=>p.filter(a=>a===c).length%2!==1))continue;
 const votes=Array.from({length:256},(_,i)=>Array.from({length:4},(_,d)=>S(p,(i>>4)*2^(d&1),(i&15)*2^(d>>1))^d^tr((i>>4)*2)^(tr((i&15)*2)<<1)));
 let first=0,dist=0,rows=[],marks=[];
 for(let j=0;j<52;j++){
  const i=r[j],v=votes[i], n=[0,0,0,0];v.forEach(d=>n[d]++);const m=Math.max(...n),A=n.map((x,i)=>x===m?i:-1).filter(x=>x>=0);
  const z=(j===0?1:5);if(v[0]===v[2]&&v[1]===v[3]&&v[0]!==v[1])marks.push(v[0]^v[1]);
  dist+=z*(4-m);
  for(let h=0;h<2;h++){
   const x=v[h],y=v[h+2],a=A[0];first+=z*(x===y?0:1+(a!==x&&a!==y));
  }
  for(let c=1;c<4;c++)if(A.every(x=>pop(x&c)%2===pop(A[0]&c)%2))rows.push((c&1?V(j,0):0n)^(c&2?V(j,1):0n)^(pop(A[0]&c)%2?rhs:0n));
 }
 if(dist!==500||first!==450)continue;
 baseHist[first]=(baseHist[first]??0)+1;
 const end=[0,1].map(b=>M(o.map(j=>V(j,b)),8));
 const mid=[0,1].map(b=>M(Array.from({length:512},(_,u)=>{const i=u>>1,h=u&1;const a=votes[i][h],z=votes[i][h+2];return a===z?(a>>b&1?rhs:0n):V(o[i],b);}),9));
 const row=[p.join(""),first,marks];
 for(let d1 of [5,6,7,8,9])for(let d2 of [5,6,8]){const n=check(rows,d1,d2,mid,end),key=[first,d1,d2].join(",");if(n)tally[key]=[(tally[key]?.[0]??0)+1,(tally[key]?.[1]??0)+n];if(first===450)row.push(n);}
 if(first===450)cases.push(row);
}
return {baseHist,tally,cases};
})());
```
</details>
