# A named reference board strengthens mandatory low-hole coverage

At order 62, an isolated Schläfli page with sizes (14,17,31) and **exactly 153 actual edges** on its smaller bipartite board cannot beat 648 edges. This is one slab of one host calculation, not an upper bound for all graphs in [Erdős #600](https://www.erdosproblems.com/600). The five records left by the [simultaneous page LP](https://github.com/eliottcassidy2000/math/blob/6c21a5ab40fca34cfb7a06d7d2245d65e16b44a5/research/erdos600-order62-size31-final-two-page-lp-census.md) get revised upper bounds **636, 625, 636, 635, 634**.

## The extra low-hole columns are compulsory

Use the page notation of the [common histogram certificate](https://github.com/eliottcassidy2000/math/blob/301b43247107407f64944663a09158d751aa8d21/research/erdos600-order62-15-16-31-common-histogram-budget.md): total holes H on the a×b board; a reference link with U rows, V columns and E edges. A column with reference degree d∈{1,2} has at least U−d holes; a column outside the reference has initial lower bound 0. The multiset of lower bounds ℓ_j is known, since the reference has E−V double columns and 2V−E single columns.

Fix a hole cutoff h. Reserve Σℓ_j first. Calling position j *high* (strictly above h) costs an extra max(0,h+1−ℓ_j). The greatest number of highs permitted by this relaxation is obtained by paying the cheapest costs first from the remaining H−Σℓ_j. The complement gives a certified lower bound n for the number of low columns. This cannot be weaker than b−floor(H/(h+1)), because a high column still consumes h+1 holes including its reserved baseline. For fixed h and only these lower bounds, the cheapest-upgrade problem is exact, not an average-degree estimate.

Choose any n such low columns. They contain at least n(a−h) actual edges that must be covered by some head. As in the original low-hole cut, a link of type (u,v,e) can cover at most 0 of these incidences if u>h+2, at most 2 min(n,e−v) if u=h+2, and at most min(n,v)+min(n,e−v) if u≤h+1. Subtract the reference contribution before adding the mandatory budget. Transpose the argument for rows. These are new low-hole cuts on the existing *same* link records, not an assumption that the reference realizes its relaxed histogram.

For the first surviving record (U,V,E,J)=(7,9,9,54), H=85. The nine single-reference columns each reserve 6 holes, leaving at most 31 holes among the other eight. This forces **one column with ≤3 holes and two with ≤4**, although the old pooled formula forces neither. The required ordinary coverage of those two sets is at least 11 and 20 incidences respectively. The exact integer dual charges these before a candidate can spend the global repetition budget elsewhere.

## Replay

Take the code through `dual` from the [size-32 mandatory coverage verifier](https://github.com/eliottcassidy2000/math/blob/a002004e161acf040918b01521e92b00f5f93efb/research/erdos600-order62-size32-mandatory-coverage.md), and the definitions through `F` from the [size-31 simultaneous price verifier](https://github.com/eliottcassidy2000/math/blob/73e9e10e99dca8beed7c1bbf2449b044b3a0bc30/research/erdos600-order62-13-18-31-simultaneous-budget.md). Copy `LPiter` from the common-histogram certificate, renaming it to `LPmarkedLow`. In its low-hole loop start h at zero and stop at min(floor(H/bb)+5,aa−1). Replace `const n=bb-Math.floor(H/(h+1))` by `const n=lowExact(aa,bb,h,H,UU,VV,E)` using the function below. The floating solver merely proposes prices, as before. All final bounds use rounded nonnegative integer weights and exact residual verification.

```js
function lowExact(aa,bb,h,H,UU,VV,E){
 const lo=Array.from({length:bb},(_,j)=>j<2*VV-E?UU-1:j<VV?UU-2:0);
 let room=H-lo.reduce((a,b)=>a+b,0);
 const costs=lo.map(v=>Math.max(0,h+1-v)).sort((a,b)=>a-b);
 let high=0;
 for(let i=0;i<bb&&costs[i]<=room;i++){room-=costs[i];high++;}
 return bb-high;
}
const cases=[
 [7,9,9,54], [7,10,12,58], [7,10,13,57], [7,10,14,56], [8,9,12,60]
];
const ans=cases.map(z=>LPmarkedLow([14,17,31,153,...z])[0]);
if(String(ans)!=="636,625,636,635,634")throw Error(ans);
```

For the survivor census, run the original `anchored(14,17,31,648)` with its x-loop restricted to 153, apply every threshold in `F` on both orientations, and keep records with `LP(w)[0]>648`. The resulting (U,V,E,J) list is exactly `cases` above, in that order. No other slabs are claimed closed here.

## Additional closed slabs

The same verifier, with no change in the cuts or the dual rule, closes x=150,157,158. The counts after the single-axis cuts are 136,110,110 respectively. All previously surviving records and exact new upper bounds are recorded below; the rows mean `[U,V,E,J,new bound]`.

```js
const closed=[[150,[[7,10,12,58,641],[7,10,13,57,639],[7,10,14,56,638],[8,9,11,61,633],[8,9,12,60,637]]],[157,[[7,9,10,53,635],[7,9,11,52,635],[7,9,12,51,638],[7,9,13,50,638],[8,8,14,50,635]]],[158,[[7,9,10,53,623],[7,9,11,52,637],[7,9,12,51,636],[7,9,13,50,640]]]];
for(const [x,rows] of closed)for(const [U,V,E,J,cap] of rows)
 if(LPmarkedLow([14,17,31,x,U,V,E,J])[0]!==cap)throw Error([x,U,V,E,J]);
```
