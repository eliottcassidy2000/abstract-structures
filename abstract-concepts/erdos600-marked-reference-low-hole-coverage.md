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

## Full page census: one page excluded, the other down to 48 records

The preceding cuts close **the entire (14,17,31) page at 648**. On the (15,16,31) page only **48 relaxed records survive**, with maximum upper bound **655**. The 48 are not examples. Combined with the already closed (13,18,31) case, only the (15,16,31) isolated size-31 page remains in this host reduction. This does not exclude other largest-fiber ranges or unrestricted hosts.

The pinned [mandatory-coverage census](https://github.com/eliottcassidy2000/math/blob/6c21a5ab40fca34cfb7a06d7d2245d65e16b44a5/research/erdos600-order62-size31-final-two-page-lp-census.md) proves that it suffices to retain x=142,…,162 for the first page and x=137,…,165 for the second. The second range can include x=138 harmlessly even though the earlier LP already removed it. Apply the original single-axis cut F in both orientations in those ranges. Then use the lean dual containing only count, ordinary edges, repeat overlap, and the new marked low-hole thresholds. Only if this does not close the record, run `LPmarkedLow` (which retains all previous histogram prices and the new thresholds).

| Page | Single-axis records in retained x range | Lean survivors | Full marked survivors | Maximum bound |
| --- | ---: | ---: | ---: | ---: |
| (14,17,31) | 2552 | 37 | 0 | 648 |
| (15,16,31) | 3798 | 124 | 48 | 655 |

Survivors on the second page have x between 142 and 152. The full histogram verifier can retain more cuts than the lean verifier; using both bounds ensures no regression. Each record exclusion has its own checked integer residual.

```js
function LPlean(w){
 const [a,b,c,x,U,V,E]=w,H=a*b-x,T=dual(w,648,true),K=c-1;
 const D=[[K,T.map(()=>1),"count"],[2*x-E,T.map(k=>k[2]),"edges"],[E,T.map(k=>k[3]),"repeat"]];
 for(const swap of [0,1]){
  const aa=swap?b:a,bb=swap?a:b,UU=swap?V:U,VV=swap?U:V;
  for(let h=0;h<=Math.min(Math.floor(H/bb)+5,aa-1);h++){
   const n=lowExact(aa,bb,h,H,UU,VV,E);if(n<=0)continue;
   const cap=(u,v,e)=>{
    if(u>h+2)return 0;const d2=Math.min(n,e-v);
    if(u===h+2)return 2*d2;
    return Math.min(n,v)+d2;
   };
   const min=Math.max(0,n*(aa-h)-cap(UU,VV,E));
   D.push([2*n*K-min,T.map(([u,v,e])=>2*n-(swap?cap(v,u,e):cap(u,v,e))),["low",swap,h,n,min]]);
  }
 }
 const S=T.map(([u,v])=>u+v);
 const y=simplex(D.map(x=>x[1]),D.map(x=>x[0]),S);if(!y)return [1e9,[]];
 const q=100000,Y=Array.from(y,yi=>Math.max(0,Math.round(q*yi)));Y[0]=0;
 const net=Math.max(0,...S.map((s,i)=>q*s-D.reduce((j,[B,X],k)=>j+Y[k]*X[i],0)));
 const z=Y.reduce((s,v,k)=>s+v*D[k][0],K*net);
 return [x+U+V+Math.floor(z/q),Y.map((v,i)=>[D[i][2],v]).filter(([,v])=>v)];
}

const expect=[ [14,17,2552,37,0,648], [15,16,3798,124,48,655] ];
const got=[];
for(const [a,b,xlo,xhi] of [[14,17,142,162],[15,16,137,165]]){
 records.length=0;
 const driver=anchored.toString().replace("function anchored","function limited")
  .replace("for(let x=1;x<=a*b;x++)","for(let x="+xlo+";x<="+xhi+";x++)");
 eval(driver+";limited(a,b,31,648);");
 const K=records.filter(w=>{
  const [a,b,c,x,U,V,E,J]=w;
  return F.every(fn=>fn(w)>648&&fn([b,a,c,x,V,U,E,J])>648);
 });
 const Q=K.filter(w=>LPlean(w)[0]>648);
 const W=Q.map(w=>[w,LPmarkedLow(w)[0]]).filter(z=>z[1]>648);
 if(W.some(([w])=>w[3]<142||w[3]>152))throw Error("x-range");
 got.push([a,b,K.length,Q.length,W.length,Math.max(648,...W.map(z=>z[1]))]);
}
if(JSON.stringify(got)!==JSON.stringify(expect))throw Error(got);
```

## Coupling cardinality, aggregate holes and link width: 14 records remain

On the last isolated (15,16,31) page the 48-record screen can be tightened to **14 records, with upper bound 652**. For each n use the n lowest-hole columns, not a separately estimated number below one fixed threshold. Put h for the largest hole count in that group, and sort the reference lower bounds ℓ_1≤⋯≤ℓ_b. The actual column counts sorted in the same order necessarily dominate these sorted lower bounds. Therefore for the given h:
```
ℓ_n ≤ h,   sum_{j<n} ℓ_j + h + sum_{j>n} max(h,ℓ_j) ≤ H,
S_n ≤ min(nh, H−sum_{j>n} max(h,ℓ_j)),
```
where S_n is the group's total holes. Branch over h only inside this local upper calculation; take the largest S_n for the mandatory minimum n·a−S_n on ordinary-plus-reference usage of the group.

For one link with u touched rows, q degree-one and j degree-two columns in this group require q lower hole demands u−1 and j demands u−2. Among the first n reference lower bounds, assigning larger demands to larger baselines minimizes the sum of the coordinatewise maxima: swapping a larger demand away from a smaller baseline cannot increase this sum. Put the degree-one demands on the q largest baselines, the degree-two demands on the next j, and check their total against the S_n cap at the **same h**. Then maximize 2j+q over feasible h and over q≤2v−e, j≤e−v, q+j≤n. This is an upper bound on link coverage even without knowing the actual orders of the columns. As before, subtract the maximal reference contribution from the mandatory minimum. Score both axes separately in the exact rational dual.

The intermediate version that uses only h_max and one pooled S_n, and does not charge reference baselines against the per-link demands, leaves 24 records. Coupling the actual h with the sorted demands leaves these 14:
```js
const remaining=[[143,8,9,11,61,649],[144,8,9,11,61,650],[144,8,9,12,60,650],[145,8,9,12,60,651],[146,8,9,13,59,649],[146,8,9,14,58,649],[146,8,9,15,57,649],[147,8,9,14,58,650],[147,8,9,15,57,650],[147,8,9,16,56,650],[148,8,9,15,57,652],[148,8,9,16,56,652],[149,8,9,16,56,650],[150,8,9,12,60,650]];
```

To replay, in the marked low-hole verifier add the following valid constraints. The engine and the original thresholds remain unchanged. Enumerate n from 1 through bb in each orientation; compute [B,L,S0] with `lowJoint`, drop the empty B, set h=B.at(-1)[0], s=max of all paired S values in B, and substitute `capJoint` for the low-set cap. Use `min=max(0,n*aa-s-cap(UU,VV,E))` and the usual cap deficit charge `2*n-cap` with budget `2*n*(c-1)-min`. Run on the 48 previously surviving records and keep caps >648. This uses the exact same integer verification of prices.
```js
function lowJoint(aa,bb,n,H,UU,VV,E){
 const L=Array.from({length:bb},(_,j)=>j<2*VV-E?UU-1:j<VV?UU-2:0).sort((a,b)=>a-b);
 const bounds=[], first=L.slice(0,n-1).reduce((x,y)=>x+y,0);
 for(let h=L[n-1];h<=aa;h++){
  const tail=L.slice(n).reduce((x,y)=>x+Math.max(h,y),0);
  if(first+h+tail<=H)bounds.push([h,Math.min(n*h,H-tail)]);
 }
 return [bounds,L.slice(0,n),L.slice(0,n).reduce((x,y)=>x+y,0)];
}
function capJoint(n,bounds,L,S0,u,v,e){
 let ans=0;
 for(const [h,S] of bounds)for(let j=0;j<=Math.min(n,e-v);j++){
   if(j&&u-2>h)break;
   for(let q=0;q<=Math.min(n-j,2*v-e);q++){
    if(q&&u-1>h)break;
    let cost=S0;
    for(let s=n-q;s<n;s++)cost+=Math.max(0,u-1-L[s]);
    for(let s=n-q-j;s<n-q;s++)cost+=Math.max(0,u-2-L[s]);
    if(cost<=S)ans=Math.max(ans,2*j+q);
   }
 }
 return ans;
}
```

## Splitting on two actual hole ranks leaves eight records

Branching on two of the actual order statistics used by the dual, with no assumption on which branch the physical board takes, reduces the 14 to **eight**. All eight have (U,V)=(8,9), with x=144,…,149; maximum 652. The branches are quantitative refinements of the *same* sorted lower-bound histogram.

A guard (m,v) on one orientation means that the actual m-th lowest hole count equals v. Before computing any low set on that orientation, raise L_i to max(L_i,v) for every i≥m (indices start at 1). Restrict the candidate h for its n-th hole count to h≤v whenever n≤m. These inequalities follow from sortedness. If some guarded L_m>v, or a call for a low set leaves no h, the branch is impossible. No additional property of any specific reference graph is assumed. Use these changes in `lowJoint`, and name the resulting price verifier `LPGuarded(w,guards=[[],[]])`; it returns bound zero on an impossible branch. A second branch further refines, rather than replacing, the first guard. Floating prices choose an informative rank, but every possible rank value is checked and the largest verified bound is retained.

```js
function descend(w, depth, guard=[[],[]]){
 const v=LPGuarded(w,guard);if(v[0]<=648||!depth)return [v[0],1];
 const [a,b,c,x,U,V,E]=w,H=a*b-x;
 let best=null, q=-1;
 for(const [tag,y] of v[1])if(Array.isArray(tag)&&tag[0]==="set"){
   const [,s,n]=tag, [aa,bb,UU,VV]=s?[b,a,V,U]:[a,b,U,V];
   if(guard[s].some(([m,v])=>m===n))continue;
   const [B]=lowJoint(aa,bb,n,H,UU,VV,E,guard[s]);if(B.length<2)continue;
   if(y/(B.length-1)>q){q=y/(B.length-1);best=[s,n,B.map(x=>x[0])];}
 }
 if(!best)return [v[0],1];
 const [s,n,B]=best;let ans=0,num=0;
 for(const h of B){
  const nn=guard.map(v=>v.slice());nn[s].push([n,h]);
  const [r,c]=descend(w,depth-1,nn);ans=Math.max(ans,r);num+=c;
 }
 return [ans,num];
}
const screened=[[143,8,9,11,61,649,647,7],[144,8,9,11,61,650,649,7],[144,8,9,12,60,650,647,8],[145,8,9,12,60,651,650,7],[146,8,9,13,59,649,649,7],[146,8,9,14,58,649,648,8],[146,8,9,15,57,649,648,7],[147,8,9,14,58,650,650,1],[147,8,9,15,57,650,649,8],[147,8,9,16,56,650,648,8],[148,8,9,15,57,652,652,1],[148,8,9,16,56,652,650,8],[149,8,9,16,56,650,650,1],[150,8,9,12,60,650,648,6]];
for(const [x,U,V,E,J,base,cap,count] of screened)
 if(String(descend([15,16,31,x,U,V,E,J],2))!==String([cap,count]))
  throw Error([x,U,V,E,J,base,cap,count]);
```

These surviving rows are only relaxed records. No physical lift beating 648 is asserted.

## Use the same rank guards for positive low-cut prices

If a positive dual price has tag `["low",axis,h,n,min]`, it also singles out a legitimate order statistic: the n-th lowest hole count. Allow that statistic to be chosen by the same split rule as a `"set"` price. Concretely extend the `if` in `descend` to accept either tag and use `s=tag[1], n=tag[0]==="set"?tag[2]:tag[3]`. The branch condition covers every actual board regardless of which price nominated it. At depth 3, the eight rows above have these certified outcomes:
```js
const check3=[[144,8,9,11,61,649,648,6],[145,8,9,12,60,650,648,7],[146,8,9,13,59,649,648,6],[147,8,9,14,58,650,649,12],[147,8,9,15,57,649,648,6],[148,8,9,15,57,652,650,12],[148,8,9,16,56,650,648,11],[149,8,9,16,56,650,650,11]];
for(const [x,U,V,E,J,base,cap,count] of check3)
 if(String(descend([15,16,31,x,U,V,E,J],3))!==String([cap,count]))
  throw Error([x,U,V,E,J,base,cap,count]);
```
Only three records remain; all have the 8×9 reference footprint. This is a relaxed upper cap of **650**.
