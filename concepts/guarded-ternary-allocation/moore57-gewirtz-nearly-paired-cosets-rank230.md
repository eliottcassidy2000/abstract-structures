# Two near-paired rows raise the rational double-Gewirtz rank floor to 230

**Conditional on both marked Gewirtz ends.** This starts from [two-axis duplicate accounting](https://github.com/eliottcassidy2000/math/blob/2f6a5eb3ea3a67e675a5318b1cd68f8fb408410b/research/heraclitus_moore57_two_axis_duplicate_accounting_rank221_20261216.md), the [full-pair Gram kernel](https://github.com/eliottcassidy2000/math/blob/f445d0e535981a0070d40b0e17378ff9103376b5/research/moore57-double-gewirtz-full-pair-stabilizer-rational-rank-at-least-228.md), and [Cauchy's eight-coset decomposition and 144-unit bound for a fully paired row](https://github.com/eliottcassidy2000/math/blob/031d6545898f8b871f18f5941fa9065c156fa64b/research/moore57-gewirtz-even-multiplicity-coset-defect-rank229.md). No assumption about how many strips actually repeat is made.

## Local improvement: preserve the positions of the leftover singles

In the notation of those notes, for a doubled row put t=28−d(P). Its opposite-strip multiplicities w are 0, 1 or 2; exactly 2t entries are 1. The previous Gram upper bound is 19936+180d(P). The defect from that bound is at least 144 when t=0, and at least 120 when t=1 or t=2.

Here is the near-paired proof. Write a,b for the two sign-half masses. The cross-half agreement entries are all 2 (the replay below checks 5,184 entries). The defect separates exactly as
```
(3/2)ab + sum over the two halves [90||w_h||²+(198/72)(mass_h)²−w_hᵀD_h w_h].
```
The bracket is nonnegative, by the one-half constant eigenvalue 288 and the nonconstant spectral bound 90. If a,b≥2 the first term is at least 162. If one half has mass 1, its bracket is 155/4, since D_h has diagonal 54. The total is at least 485/4. It remains to handle the one-half case.

Partition it into the eight cosets of 9 slots, with masses m_i and singleton counts k_i. We have Σm_i=56, Σk_i=2t, 0≤k_i≤m_i≤18 and m_i≡k_i (mod 2). The quotient portion of the defect is (m−7)ᵀ(90I−C)(m−7)/9, with C the known eight-coset row-sum matrix; it is at least 2Σ(m_i−7)². Each matched-triple edge adds 12 times the squared distance of its three raw mass differences after centering.

If j of those three differences are odd and their sum is d, the minimum edge charge depends only on (d mod 6,j). Fix the subset of j odd coordinates. Write each coordinate as its prescribed parity plus twice an integer. A minimizing triple cannot have two integer parts differ by two or more: transferring one unit between them decreases the squared norm. Thus a representative d in {0,…,5} gives the table below by balancing those three integers. The possible odd-bin masks at each endpoint come solely from putting k_i distinct singleton slots into three bins of capacity three. For the lower bound we allow those masks to be chosen separately on every edge, so the compatibility relaxation is in the safe direction.

The integer certificate evaluates the exact quotient cost and this lower edge cost. At t=1 it retains 304 mass profiles after lower-bound pruning; at t=2 it retains 3,656. Neither has total defect below 120. It does not enumerate or assert actual Moore completions.

## Charge both axes without assuming all are paired

The pointwise lower bound 144−48t now holds for every doubled row: at t=1,2 the new bound beats this line, and for t≥3 the line is nonpositive. Keep the earlier common baseline bound 23284−3348u+5040v, where u≥v are the doubled fractions on the two axes. Across all rows the mean of t is 28(1−v); all its values are nonnegative. Hence the average subtractable defect is at least max(0,144u−1344(1−v)). The resulting upper bound is increasing in v. At v=u both of its linear pieces increase with u (slopes 1692 and 204), so the mean squared Gram row is at most 24832. Subtract the constant eigendirection as before. For n=56(55−m) the rational rank is at least
```
m+1+ceil((56n−3136)²/(24832n−3136²)).
```
For m≤36 this is at least **230**; for m≤34 it is at least **239**. The prior persistence argument rules out m=35, so ranks 230–238 require m=36. No finite-field rank improvement or Moore-57 nonexistence follows from this real Gram argument.

## A binary overlap check to reuse in Gilbreath

In one nine-slot coset, the four triple partitions form the directions of the affine plane of order three. A two-bit change is invisible in exactly one direction (the line through its two points). A four-bit change is invisible in either zero or two directions, never exactly one: a vanishing direction places the four marks two each on two parallel triples. The fourth points' complement inside those two triples consists of two holes. Every other directional report on the full two triples is zero over F₂, so the unique direction aligning those holes is precisely the second invisible one. Thus the aggregate XOR silently cancels both defects, while the four named directional reports separate their weights. The same test can be used as a sidecar to a Gilbreath mod-4 comparison-correction row: at 15 residual difference steps all 16 Pascal coefficients are odd, so any nine selected comparison flags have exactly this cancellable aggregate contribution. This protects that particular correction contribution, not unmeasured later comparisons or the integer prime apex.

## Archive contrasts

- [Legendre-symbol tournaments](https://github.com/eliottcassidy2000/math/blob/f445d0e535981a0070d40b0e17378ff9103376b5/05-knowledge/results/analogy_reduction_atlas_20261025/QR_TOURNAMENT.md): the marked residue class determines whether the same symbol defines a directed edge or a symmetric relation.
- [Noncrossing matching and Kempe coordinates](https://github.com/eliottcassidy2000/math/blob/f445d0e535981a0070d40b0e17378ff9103376b5/05-knowledge/results/deficiency_three_20261020/boundary_check.py): tests retain named endpoints instead of just counting pairings.
- [Unmarked Satake traces](https://github.com/eliottcassidy2000/math/blob/f445d0e535981a0070d40b0e17378ff9103376b5/05-knowledge/results/nemenyi_ramanujan_spherical_temperedness_unmarked_trace_depth_gap_20261212.md): forgetting the determinant increases the worst-case trace depth. Here forgetting singleton parity loses a Gram deficit, not arithmetic temperedness.

## Replay

C and the adjacency list are copied in the ordering generated by the pinned 229 replay. To check the added cross-half assertion, append the following to that replay:
```js
for(let i=0;i<K.length;i++)for(let j=0;j<K.length;j++)
 if(S.has(i)!==S.has(j) && D[i][j]!==2n)throw Error("cross-half agreement");
```

The mass certificate is standalone:
```js
const C=[[54,36,36,54,36,36,18,18],[36,54,18,36,18,54,36,36],[36,18,54,36,54,18,36,36],[54,36,36,54,36,36,18,18],[36,18,54,36,54,18,36,36],[36,54,18,36,18,54,36,36],[18,36,36,18,36,36,54,54],[18,36,36,18,36,36,54,54]];
const adj=[[1,2,4,5],[0,3,6,7],[0,3,6,7],[1,2,4,5],[0,3,6,7],[0,3,6,7],[1,2,4,5],[1,2,4,5]];
function certify(C,adj,t,cap){
 const pc=x=>(x&1)+((x>>1)&1)+((x>>2)&1);
 const inf=1e9,W=[[0,inf,24,inf],[inf,8,inf,32],[32,inf,8,inf],[inf,24,inf,0],[32,inf,8,inf],[inf,8,inf,32]];
 const mask=Array.from({length:2*t+1},(_,k)=>[...new Set(Array.from({length:512},(_,m)=>m).filter(m=>m.toString(2).replace(/0/g,"").length===k).map(m=>pc(m&7)%2+2*(pc((m>>3)&7)%2)+4*(pc((m>>6)&7)%2)))]);
 const T=mask.map(a=>mask.map(b=>W.map(row=>Math.min(...a.flatMap(x=>b.map(y=>row[pc(x^y)]))))));
 const m=new Int8Array(8), k=new Int8Array(8);
 let leaves=0;
 function masses(i,sum,z,w){
  if(2*z+w>=cap)return;
  if(i===8){
   if(sum!==56)return;
   leaves++;
   let q=0;
   for(let a=0;a<8;a++)for(let b=0;b<8;b++)q+=(90*(a===b)-C[a][b])*(m[a]-7)*(m[b]-7);
   if(q+9*w<9*cap)throw Error(JSON.stringify({t,m:[...m],k:[...k],q,w}));
   return;
  }
  for(let x=k[i];x<=Math.min(18,56-sum);x+=2){
   if(i===7&&x!==56-sum)continue;
   m[i]=x;let y=w;
   for(const j of adj[i])if(j<i)y+=T[k[i]][k[j]][(m[j]-x+24)%6];
   masses(i+1,sum+x,z+(x-7)**2,y);
  }
 }
 function counts(i,left){
  if(i===8){if(!left)masses(0,0,0,0);return;}
  for(let s=0;s<=left;s++){k[i]=s;counts(i+1,left-s);}
 }
 counts(0,2*t);
 return leaves;
}
if(certify(C,adj,1,120)!==304||certify(C,adj,2,120)!==3656)
 throw Error("profile count");
const ranks=Array.from({length:37},(_,m)=>{
 const n=56n*BigInt(55-m),a=(56n*n-3136n)**2n,b=24832n*n-3136n**2n;
 return m+1+Number((a+b-1n)/b);
});
if(Math.min(...ranks)!==230||Math.min(...ranks.slice(0,35))!==239)
 throw Error("rank floor");
```
