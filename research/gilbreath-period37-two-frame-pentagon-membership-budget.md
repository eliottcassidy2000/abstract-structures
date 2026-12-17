# Two exchanged frames: exact pentagon membership budgets

The two Frobenius-exchanged 37-clock frames locate every quadrilateral when pooled as ternary symbols; see [the quadrilateral theorem](https://github.com/eliottcassidy2000/math/blob/72a61804f39c7948487c02493c5d5d730c1a40e3/research/gilbreath-period37-frobenius-unordered-ternary-frame.md). But the same construction does **not** locate every pentagon, and can lose even its lift type without any calibration fault. Starting from [the one-frame pentagon census](https://github.com/eliottcassidy2000/abstract-structures/blob/1357d6be325ee9d5cbc0b4b3881502ab7c07979f/research/gilbreath-period37-pentagon-location-gauge-floor.md), compare these two edgewise observers, retaining the color but forgetting the edge order:

- **Tagged frame pair:** one symbol 2a+b, where a and b are the two calibrated signs.
- **Pooled frame pair:** one symbol a+b, forgetting which frame supplied which sign even locally.

| Observer | Same-lift colliding pairs | Opposite-lift colliding pairs | Distinct vertex differences | Minimum fixed vertex checks: clean / 1 erasure / 1 error |
|---|---:|---:|---:|---:|
| Tagged frame pair | 36 | 0 | 18 | 4 / 6 / 10 |
| Pooled frame pair | 216 | 36 | 126 | 6 / 9 / 12 |

A pair is counted once, regardless of how many matchings of repeated colors realize the collision. For both observers, every residual pair shares exactly two of its five vertices: its symmetric difference has six elements. Thus location is recoverable by vertex membership, and there are no same-support exceptions. For a *trusted* fixed signed color report, the membership code must intersect each residual difference in at least 1, 2, or 3 vertices, respectively. Those thresholds follow by disjointness of the readout words, erasure sets or radius-one balls, and are sufficient; comparing already distinct trusted reports is unnecessary. The smallest optimal bank masks in the displayed order are 1232, 9889, 13565 in the tagged case and 1613, 5095, 21503 in the pooled case (bit i−1 is vertex i). These are budgets only for faults on membership reads, not on signs or calibrations.

The failure mode is different from the atlas's [common-drift cancellation](https://github.com/eliottcassidy2000/abstract-structures/blob/4cf44310701e98a20094bcedbbfd64aa1c0359c3/abstract-concepts/common-sheet-drift-difference-frames.md): tagged pairs do preserve lift parity, but unordered symbols may choose a different exchange on each edge. This ambiguity does not come from a global renaming of the two frames. Recovering a pentagon's actual lift type under pooled observations is a strictly different problem from computing the invariant ternary read.

## Exact replay

Append these lines to the JavaScript definitions from the one-frame census, removing its three console calls. Wrap the appended section in a function or replace its final return with a console call. Equality of sorted symbols implements the repeated-color multiset rather than picking an arbitrary correspondence; the loop tests every one of the 2^18 fixed membership banks.

```js
const DD=get(5,false);
const masks=[70844,105457];
const bucket=[[],[]];
const describe=(row,both)=>row.map(([color,e,s])=>{
  const a=s^par(e&masks[0]), b=s^par(e&masks[1]);
  return 4*color+(both?2*a+b:a+b);
}).sort((a,b)=>a-b).join(",");
const occ=a=>a.reduce((s,row)=>s|row[1],0);
const lift=a=>a.reduce((s,row)=>s^row[2],0);
for(const rows of DD.values()){
  const keys=rows.map(a=>[describe(a,false),describe(a,true)]);
  for(let i=0;i<rows.length;i++)for(let k=0;k<i;k++)for(let mode=0;mode<2;mode++){
    if(keys[i][mode]!==keys[k][mode])continue;
    bucket[mode].push([occ(rows[i])^occ(rows[k]),lift(rows[i])^lift(rows[k]),rows[i],rows[k]]);
  }
}
function wt(x){let n=0;while(x){x&=x-1;n++}return n}
const ans=[];
for(const b of bucket){
  const d=[...new Set(b.map(row=>row[0]))], result=[];
  for(let p=0;p<2;p++)result.push(b.filter(row=>row[1]===p).length);
  const B=[99,99,99], N=[0,0,0], F=[0,0,0];
  for(let mask=0;mask<262144;mask++){
    let min=19;
    for(const x of d){min=Math.min(min,wt(mask&x));if(!min)break;}
    const w=wt(mask);
    for(let i=0;i<Math.min(min,3);i++){
      if(w<B[i]){B[i]=w;N[i]=0;F[i]=mask;}
      if(w===B[i])N[i]++;
    }
  }
  ans.push({result,d:d.length,B,N,F,example:b.find(row=>!row[0]),weights:Object.fromEntries([...new Set(d.map(wt))].map(w=>[w,b.filter(row=>wt(row[0])===w).length]))});
}
return ans;
```

## Archive transfers

- [Square-sum translated paths](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/check_square_translations.py): exact factor-pair enumeration leaves finitely many candidates under a common translate. The comparable operation here is enumerating the surviving fibers before paying for a side read.
- [Petersen's Platonic dual](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/research/petersen-pentagon-xor-platonic-dual.md): pentagon supports have discrete intersection data. The clock's *surviving collision pairs* have exactly two common vertices, independently of the number of frame names retained.
- [Weighted tournament rounding](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/session138_stability_and_actual_contexts_20261102/rounding_graph/PROOF.md): separate exact parity observers before taking a minimum over candidates. Here the tagged parity is trusted, while pairwise pooling discards it on 36 pairs without introducing any read fault.

This is an exact finite register comparison, not a statement about consecutive primes or absolute shtuka.
