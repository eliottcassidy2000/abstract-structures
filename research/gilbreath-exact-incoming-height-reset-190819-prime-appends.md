# Exact incoming-height reset on the consecutive-prime Gilbreath edge

This answers a narrower question than regenerating the two-register phase receipts: with the **old exact right edge fixed**, how long does the next column remember the incoming gap's magnitude, beyond its parity? The answer is exact for an interval of incoming gaps. On every one of **190,819** consecutive-prime appends from 299,993 through 2,999,999, the entire new suffix from depth **184** onward is independent of that magnitude for all incoming half-gaps in [1,74] of the same parity. The bound is sharp on this interval of old edges. No uniform bound on actual primes is claimed.

## The three-line interval certificate

Write the old right edge as a₀,a₁,…, from its raw gap inward. Start the new column at c₀=g and update c_(j+1)=|c_j−a_j|. If possible g values form a whole parity progression from L to H (step 2), then after one fold the exact new set is the parity progression with maximum max(|L−a_j|,|H−a_j|). Its minimum is the distance from a_j to that progression: L−a_j to the left, a_j−H to the right, or (a_j−L) mod 2 between. The image has no missing point of its parity because adjacent inputs differ by two and adjacent outputs differ by zero or two. This proves closure, not just a bound. An ordinary consecutive interval is also closed, using step 1 and zero for the interior minimum.

For any interval containing both parities, a simpler criterion follows. The first exact reset to incoming parity alone occurs when the image of the whole interval first has diameter 1. The points in the image have the incoming parity plus the same offset (mod 2). An interval of diameter at least 2 contains two values of equal parity; their preimages had the same incoming parity. Conversely, once it becomes two adjacent integers, knowing the incoming parity determines which value was reached and every subsequent update agrees within that parity. The two values need not already be 0 and 1 on an arbitrary edge. A later large old value can move the common pair upward without undoing the reset.

## Check on the original wall, not a palette

The old edges are rebuilt from actual consecutive primes starting at 3; the gap from 2 is the separate original leading wall. Use the exact packed update from the [15-phase-fault chain](https://github.com/eliottcassidy2000/abstract-structures/blob/0e419047335d335df8b4fd62564afe742234dea8/research/gilbreath-packed-15-phase-fault-prime-chain-through-2999999.md) to produce old edges, independently of the interval test. Feed each fixed old edge the full hypothetical input box [1,74], not just its actual next gap. The observed maximum incoming half-gap in this run is 74. There is no unresolved interval in the run. The worst exact reset first occurs at old endpoint 1,398,623 (actual next prime 1,398,659), at depth 184, with even inputs resetting to 1 and odd inputs to 0 at that depth. The old edge there was already binary from depth 5. Consequently the actual binary-tail start and the reset for all bounded input heights are very different marks.

| Old prime | Actual next half-gap | Worst-case magnitude reset over [1,74] | Old edge binary from |
|---:|---:|---:|---:|
| 299993 | 7 | 116 | 4 |
| 353917 | 2 | 67 | 14 |
| 1169029 | 15 | 155 | 0 |
| 2075867 | 1 | 21 | 36 |
| 2735581 | 3 | 18 | 12 |
| 2993083 | 5 | 102 | 4 |
| 1398623 | 18 | 184 | 5 |

The shorter scan through 420,000 also gives a different robustness check: every one of its 9,393 old edges from 299,993 onward has a terminal collar of at most 198 consecutive binary entries containing at least 73 ones. A binary suffix with S ones sends every entering integer c≤S+1 to its final parity value. Zeros leave an integer alone, and ones subtract one above 1 and toggle below. This bound on S is sharp for arbitrary entering c≤74. It tolerates any replacement of the older, higher part of the edge and the incoming gap by heights in [0,74], since the carry remains in that box. It does not preserve the parity unless that replacement preserves the prefix parity. The distinction is from an early reset of the whole suffix for a *fixed* old edge, not a competing width measurement.

## What this can and cannot replace

- The [two-register phase handoff](https://github.com/eliottcassidy2000/math/blob/5a1dd82248641590d03cfe46eac4f2a4b3884c95/research/hardy-gilbreath-two-register-handoff-21-prime-receipts.md) checks named receipts and need not regenerate their next input. The [actual-prime regeneration collision](https://github.com/eliottcassidy2000/abstract-structures/blob/aea89cb1af7fbff0252a39c486b17ae0dc488bca/abstract-concepts/gilbreath-actual-prime-full-last-crossing-regeneration-collision.md) changes the old exact edge, so the bound proved here does not remove that obstruction.
- The [21 prime joins binary-terminal calculation](https://github.com/eliottcassidy2000/math/blob/e23bf0d5e4fbe9dae2b6d38ad5080fe0387e56dd/research/gilbreath-21-prime-joins-sharp-binary-lane-terminal-states.md) handles named actual inputs and a composable bottom block. The interval test handles all inputs in a box at once, with an exact optimal cut after any mixture of binary and nonbinary folds.
- The [first-hit collision on consecutive-prime windows](https://github.com/eliottcassidy2000/abstract-structures/blob/c18351dafc797aaf5202f1bc902bb4fea9fb5798/abstract-concepts/gilbreath-full-gate-orientations-first-hit.md) can coexist with this suffix reset: arriving at the same terminal lane does not recover the path or the first hit. The lead that remains is an arithmetic renewal estimate that replenishes binary mass in a selected suffix before the next large gap. Neither an arbitrary-prefix Hamming bound nor this finite reset supplies it.

## Replay

Prepend the function fastTape from the pinned packed proof, and run:

```js
function fold(a,l,h){
 const lo=a<l?l-a:a>h?a-h:(a-l)&1;
 return [lo,Math.max(Math.abs(l-a),Math.abs(h-a))];
}
function depth(A,G){
 let e=[2,G-G%2],o=[1,G-(1-G%2)],j=0;
 while(j<A.len()&&(e[0]!==e[1]||o[0]!==o[1])){
  const a=A.get(j++);e=fold(a,...e);o=fold(a,...o);
 }
 return e[0]===e[1]&&o[0]===o[1]?[j,e[0],o[0]]:null;
}
function census(N,G){
 const C=new Uint8Array(N+1),p=[];
 for(let k=2;k<=N;k++) if(!C[k]){
  if(k>2)p.push(k);
  for(let j=k*k;j<=N;j+=k)C[j]=1;
 }
 const A=fastTape(p.length), byAnchor=[], dHist=new Map();
 let rec=0,records=[],failure=0,uncovered=0,apex=1,maxGap=0;
 const anchorSet=new Set([299993,353917,408713,463781,525397,606811,679891,928427,1005679,1073383,1169029,1258871,1382039,1488239,1545007,1965289,2075867,2247941,2735581,2847083,2993083]);
 A.push((p[1]-p[0])/2);
 for(let i=1;i<p.length-1;i++){
  const g=(p[i+1]-p[i])/2;
  if(p[i]>=299993){
   const d=depth(A,G);
   maxGap=Math.max(maxGap,g);
   if(g>G)uncovered++;
   if(!d)failure++;
   else{
    if(d[0]>rec){rec=d[0];records.push([p[i],p[i+1],g,...d,A.hot()]);}
    dHist.set(d[0],(dHist.get(d[0])??0)+1);
    if(anchorSet.has(p[i]))byAnchor.push([p[i],g,...d,A.hot()]);
   }
  }
  A.push(g);apex=Math.abs(apex-2*A.get(A.len()-1));if(apex!==1)throw Error("wrong apex");
 }
 return {records,byAnchor,failure,uncovered,maxGap,count:[...dHist.values()].reduce((a,b)=>a+b,0)};
}
const result=census(3000000,74);
if(result.count!==190819 || result.failure || result.uncovered || result.maxGap!==74 ||
   result.records.at(-1).slice(0,4).join() !== '1398623,1398659,18,184')
  throw Error(JSON.stringify(result));
console.log(result);

```

The two step-2 intervals can alternatively be replaced by one ordinary interval with the diameter-one test. This was checked on the 9,393-edge smaller run, where the sharp reset was 171.

## The exact one-append safety ceilings at the 21 named anchors

There is a useful larger-scale version of the same interval test. Cut just after the last nonbinary height. Let A be the sum of the heights before the cut, S the number of ones after it, and R the largest image of an entering height in [0,A] at the cut. During this first part the reachable range always has lower endpoint zero: its upper endpoint is at least A minus the consumed sum, which is at least the next height before that fold. So R starts at A and updates by M ↦ max(a_j,M−a_j) over the prefix. Every g≥A takes the exact nonreflecting route g−A through that prefix. Consequently the greatest incoming half-gap whose final half-gap apex is at most 1 is always A+S+1. **Every** integer in [0,A+S+1] is safe exactly when R≤S+1. This last condition is needed to rule out holes at smaller inputs. Since the old prime-2 wall was 1, final half-gap apex 0 or 1 is exactly the condition that the new wall is 1.

At all 21 named anchors R≤S+1; the minimum safety ceiling is 12,899 and the maximum is 107,965. For example the first anchor 299,993 takes *every* half-gap through 12,899, and 12,900 is the first failure on that fixed edge. At the all-binary anchor 1,169,029 the sharp ceiling is 45,533. At 2,993,083 it is 107,965. These are hypothetical one-step arithmetic safety ranges with the old edge fixed, not assertions that such gaps occur and not a bound for arbitrary strings of appends.

| Old prime | Nonbinary-prefix sum A | Binary-tail ones S | Cut residual R | First unsafe half-gap |
|---:|---:|---:|---:|---:|
| 299993 | 11 | 12887 | 3 | 12900 |
| 353917 | 40 | 15054 | 2 | 15096 |
| 408713 | 9 | 17317 | 4 | 17328 |
| 463781 | 41 | 19432 | 2 | 19475 |
| 525397 | 39 | 21707 | 5 | 21748 |
| 606811 | 32 | 25129 | 9 | 25163 |
| 679891 | 14 | 27484 | 2 | 27500 |
| 928427 | 53 | 36747 | 2 | 36802 |
| 1005679 | 18 | 39385 | 2 | 39405 |
| 1073383 | 22 | 41917 | 5 | 41941 |
| 1169029 | 0 | 45532 | 0 | 45534 |
| 1258871 | 33 | 48696 | 4 | 48731 |
| 1382039 | 63 | 53059 | 3 | 53124 |
| 1488239 | 41 | 56584 | 2 | 56627 |
| 1545007 | 14 | 58646 | 3 | 58662 |
| 1965289 | 172 | 73192 | 2 | 73366 |
| 2075867 | 95 | 76838 | 3 | 76935 |
| 2247941 | 30 | 83237 | 2 | 83269 |
| 2735581 | 152 | 99163 | 3 | 99317 |
| 2847083 | 16 | 103257 | 2 | 103275 |
| 2993083 | 31 | 107933 | 4 | 107966 |

The replay below uses the same fastTape and takes the anchor list from the table above.

```js
function initial(N,lo,anchors){
 const C=new Uint8Array(N+1),p=[];
 for(let k=2;k<=N;k++) if(!C[k]){
  if(k>2)p.push(k);
  for(let j=k*k;j<=N;j+=k)C[j]=1;
 }
 const A=fastTape(p.length), ans=[]; let apex=1;
 A.push((p[1]-p[0])/2);
 for(let i=1;i<p.length-1;i++){
  const g=(p[i+1]-p[i])/2;
  if(p[i]>=lo&&anchors.has(p[i])){
   const hot=A.hot(); let sum=0,max=0,ones=0,fmax=0;
   for(let j=0;j<hot;j++){const v=A.get(j);sum+=v;max=Math.max(max,v);}
   fmax=sum;for(let j=0;j<hot;j++){const v=A.get(j);fmax=Math.max(v,fmax-v);}
   for(let j=hot;j<A.len();j++)ones+=A.get(j);
   ans.push([p[i],hot,max,sum,ones,fmax,sum+ones+1,g]);
  }
  A.push(g);apex=Math.abs(apex-2*A.get(A.len()-1));if(apex!==1)throw Error("wrong apex");
 }
 return ans;
}
const anchors=new Set([299993,353917,408713,463781,525397,606811,679891,928427,1005679,1073383,1169029,1258871,1382039,1488239,1545007,1965289,2075867,2247941,2735581,2847083,2993083]);
const safety=initial(3000000,299993,anchors);
if(safety.length!==21 || safety.some(r=>r[5]>r[4]+1) ||
   Math.min(...safety.map(r=>r[6]))!==12899 ||
   Math.max(...safety.map(r=>r[6]))!==107965) throw Error(JSON.stringify(safety));
console.log(safety);
```
