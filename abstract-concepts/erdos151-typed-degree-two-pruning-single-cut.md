# Degree-two pruning and typed support capacity in a single cut

**Exact for this certificate.** Fix the retained-isolate shadow and a hypothetical set P of simple parents, with N its complement. The [typed shadow cut](https://github.com/eliottcassidy2000/math/commit/75be5fbe985f94aacfe78fd255b546e0f0f90d7d) bounds the number of mixed pairs with the parent-specific contact capacities. The [degree-two pruning theorem](https://github.com/eliottcassidy2000/math/commit/eabb06a088adecc26766f7bab878fc92462461e9) optimizes a different, untyped top-sum bound. For the typed mixed-pair bound, one directed cut can optimize the pruning and the capacity certificate together. The statement does not solve the marked center or the full Erdős #151.

Let A_(ij)∈{0,1} indicate that (i,j)∈P×N is allowed as a mixed support (in the application it is a link nonedge). Let G₂ be the multigraph of actual eligible exact-two outsiders, with B_(ij) its multiplicities. Assume B_(ij)≤A_(ij) for every mixed pair. This is necessary in a counterexample for the hypothesized P: a mixed pair with a simple parent cannot repeat and cannot be a link edge. Same-side pairs can have multiplicities. Let b_v be the available contact capacities after reserving the simple mates, so b_v≥deg_G₂(v).

For a pruning D⊆G₂, put V(D) equal to the maximum number of mixed pairs chosen from A, with vertex capacities b_v−deg_D(v). Pruning p degree-two outsiders loses exactly p units from the contact-based lower bound on the number of exact-two outsiders. Thus the optimizable mixed-side term is
```
min_D [ |D| + V(D) ].
```

## Pull the pruning inside the cut

Write x_v=1 for the source side of the mixed cut. In the usual flow P receives source arcs and N sends sink arcs. The capacity of its cut pays b_v at a *charged parent*: a site of P off the source side or a site of N on the source side. It also pays one for each allowed pair from a source-side P site to a sink-side N site. After deletion, these same charged parents each lower their capacities by the number of incident pruned representatives. Exchanging the two finite minima gives
```
min_D [ |D|+V(D) ]
 = min_X [ base mixed cut at X  −  #actual degree-two outsiders with both parents charged at X ].
```
Indeed, for a fixed cut, a pruned edge's net cost is 1 minus its number of charged ends. Prune every double-charged edge, no uncharged edge, and optionally any single-charged edge. All capacities remain nonnegative because the deletion bank does not include a simple mate or a frozen contact.

This is itself an ordinary cut. An actual mixed pair contributes a rebate −B_(ij)(1−x_i)x_j against an ordinary mixed arc cost A_(ij)x_i(1−x_j), whose sum equals
```
(A_(ij)−B_(ij)) x_i(1−x_j) + B_(ij)(x_i−x_j).
```
The new arc capacity is nonnegative by the very uniqueness condition the host imposes. The rest is a signed unary term. A same-side pair contributes −B times the product of its two charge indicators, either x_i x_j or (1−x_i)(1−x_j); in either case its coefficient of |x_i−x_j| is B/2 and the remaining terms are unary plus a constant. Clear the factor two and realize signed unaries by source or sink arcs with constant shifts. Thus no search over pruning subsets or source-side cuts is necessary.

**Where the certificate applies.** If the fixed upper bounds for the two same-side support counts sum to H, then a usable exact-two lower count greater than H plus the displayed optimized bill certifies a safe expansion under that simple-parent hypothesis. The same-side bounds need not be reoptimized, though replacing them by better valid bounds can help. The joint bound involving their actual placements and shared degree slots is not claimed to be solved by this single cut. The gain uses the new cut, not two independent optimizations of parent marginals.

**Four-parent control.** Let the three allowed mixed pairs form a path, with all four capacities one. The only prunable mixed pair is its middle edge. The original upper bound is two. Prune that actual outsider and both internal capacities vanish: the mixed bound is now zero and the combined bill is one. This is abstract capacity data, not a claim of a realized degree-nine counterexample.

## Exact replay

For two parents per side, the replay exhausts all admissible mixed banks, zero through two same-side multiplicities, and optional unit spare capacities. It enumerates deletions and feasible mixed matchings independently of the cut normal form. The exact optimum agrees on all 11,664 charts and beats the unpruned mixed bound on 601 of them.

```js
function compare(A,B,spare){
 const d=spare.slice();for(const [i,j] of B){d[i]++;d[j]++;}
 function vm(cap){
  let n=0;
  for(let t=0;t<1<<A.length;t++){
   const b=cap.slice();let z=0,ok=true;
   for(let k=0;k<A.length;k++)if(t>>k&1){const [i,j]=A[k];if(--b[i]<0||--b[j]<0){ok=false;break;}z++;}
   if(ok)n=Math.max(n,z);
  }
  return n;
 }
 let p=Infinity;
 for(let mask=0;mask<1<<B.length;mask++){
  let D=d.slice(),k=0;
  for(let i=0;i<B.length;i++)if(mask>>i&1){let [a,b]=B[i];D[a]--;D[b]--;k++;}
  p=Math.min(p,k+vm(D));
 }
 let q=Infinity;
 const has=(L,i,j)=>L.some(([u,v])=>u===i&&v===j);
 for(let cut=0;cut<16;cut++){
  const x=Array.from({length:4},(_,i)=>cut>>i&1);
  const c=x.map((y,i)=>i<2?1-y:y);
  const raw=d.reduce((z,a,i)=>z+2*a*c[i],0)+2*A.filter(([i,j])=>x[i]&&!x[j]).length-2*B.filter(([i,j])=>c[i]&&c[j]).length;
  let normal=d.reduce((z,a,i)=>z+2*a*c[i],0);
  for(const [i,j] of A)if(!has(B,i,j))normal+=2*x[i]*(1-x[j]);
  for(const [i,j] of B){
   if(i<2&&j>=2)normal+=2*(x[i]-x[j]);
   else if(i<2)normal+=Math.abs(x[i]-x[j])+x[i]+x[j]-2;
   else normal+=Math.abs(x[i]-x[j])-x[i]-x[j];
  }
  if(raw!==normal)throw Error("cut normalization");
  q=Math.min(q,normal/2);
 }
 if(p!==q)throw Error([A,B,d,p,q]);return [p,vm(d)];
}
const P=[[0,2],[0,3],[1,2],[1,3]];
let n=0, improved=0;
for(let t=0;t<81;t++){
 let A=[],B=[];for(let i=0,u=t;i<4;i++,u=Math.floor(u/3)){
  if(u%3)A.push(P[i]);if(u%3===2)B.push(P[i]);
 }
 for(let h=0;h<3;h++)for(let k=0;k<3;k++){
  const C=[...B,...Array.from({length:h},()=>[0,1]),...Array.from({length:k},()=>[2,3])];
  for(let m=0;m<16;m++){
   const [p,q]=compare(A,C,Array.from({length:4},(_,i)=>m>>i&1));
   if(p<q)improved++;
   n++;
  }
 }
}
if(String(compare([[0,2],[0,3],[1,3]],[[0,3]],[0,1,1,0]))!=="1,2")throw Error("path");
if(n!==11664||improved!==601)throw Error([n,improved]);
```
