# Wedge capacity: laminar rounding and the subdivided-star toll

**Two exact statements for the local marked-chart model.** The [joint score dictionary](https://github.com/eliottcassidy2000/abstract-structures/commit/041a783fa18360bf1a98c342c8b05f5f9e2db90c) keeps both the mate loads and the reciprocal representative loads. The [cycle transfer](https://github.com/eliottcassidy2000/abstract-structures/commit/6d117c5d0b9e99824c383c8e097b0abe547752de) and [tree messages](https://github.com/eliottcassidy2000/math/commit/fbf34cd82cca8f19c487aa17061e1eb6a220664b) test exact feasibility. Here a flow rounds one nested family simultaneously, and an explicit family shows how expensive the other family can be. This neither constructs a counterexample host nor resolves the marked center in Erdős #151.

## Simultaneously round the half-incidences and the representative loads

Take a triangle-free support graph with no K(2,3). Use the [wedge grammar](https://github.com/eliottcassidy2000/math/commit/60c0d9af85e60af1c69b7e294215f64ddea83bba) to subtract fixed square debts from both slot banks. For the remaining bare wedges, write L_(c,a) for the number centered at c with leaf a. The choice that pays with representative ca spends a mate slot at the *other* leaf. If x_(c,a) counts these choices, the representative ca gets x_(c,a)+x_(a,c) and mate a gets the sum over c of L_(c,a)−x_(c,a).

Start from **any fractional allocation** of each bare wedge between its two choices and denote the corresponding half-load by f_(c,a). There is an integral allocation with all of the following properties:

* Each half-load is rounded to either floor(f_(c,a)) or ceil(f_(c,a)).
* Each representative load is rounded to either floor(f_(c,a)+f_(a,c)) or ceil(f_(c,a)+f_(a,c)).
* The integer mate load at a is at most the sum of ceil(L_(c,a)−f_(c,a)) over c. The analogous sum of floors gives a lower bound.

Proof: send one unit per wedge to one of its two half-incidence nodes, then from every half-incidence node to its unique representative node, then to the sink. Give the half-incidence and representative outlet arcs the respective floor/ceiling lower and upper bounds. The fractional allocation is a feasible flow. Integral lower-bound flow yields an integral allocation, and complementing each half-load gives the mate bounds. Consequently any integer representative caps satisfied by the fractional assignment survive *without* slack; on mates the guaranteed slack is exactly the cost of rounding the separate incoming pieces rather than their sum. If all but at most one incoming mate piece is integral at each mate, the same argument preserves integer mate caps as well.

Choosing half on every wedge gives a convenient uniform corollary. All representative caps can be taken as the rounded-up half of their total bare-wedge incidences; mate a needs at most Σ_c ceil(L_(c,a)/2). Restore the fixed square debt after this calculation. This is sufficient, not asserted necessary.

## Exact positive-budget obstruction on all subdivided stars

Subdivide every arm of an r-arm star once, for r≥2. Let c be the center, u_i the middle sites and v_i the leaves. Put k=ceil((r−1)/2). Give every representative cu_i cap k, every representative u_iv_i cap one, every middle mate cap k, and every leaf mate cap one. These are abstract residual caps. Vary only center mate cap B.

At c the r middle sites form a tournament of wedge choices. Write a_i for the outdegree of u_i in those choices, so Σ_i a_i=binom(r,2). At u_i the two possible wedge choices are encoded by b_i=1 when its center-side representative cu_i is used, else b_i=0. The exact constraints are
```
a_i+b_i ≤ k,   r−1−a_i ≤ k,   mate load at c = r−Σ_i b_i .
```
The leaf costs b_i and its representative costs 1−b_i, so both unit caps there are automatic. Thus Σ_i b_i≤rk−binom(r,2). A regular tournament when r is odd, or a nearly regular tournament when r is even (delete a vertex from a cyclic regular tournament on r+1 sites), attains the constraint: set b_i=1 exactly for a_i=k−1, when such sites exist. Hence the exact joint threshold is **B=r for odd r, and B=r/2 for even r**.

Taken separately, the mate test is feasible even at B=0 (set every b_i=1); the representative test is feasible independently (set every b_i=0). At B=1 and r≥3 every cap is positive but the two tests have disjoint solution sets. This is an arbitrarily large gap on trees, not just a single cycle or a zero-cap example. It also explains why one must retain the mate load entering each branch when transferring the cycle method to marked hosts.

## Replay

Check the simultaneous half/representative rounding against exact allocations for every triangle-free K(2,3)-free labeled chart through five sites, with four deterministic fractional assignments each, then check the exact center toll by all local orientations for two through six arms.
```js
let checks=0;
for(let n=2;n<=5;n++){
 const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);
 for(let mask=0;mask<1<<E.length;mask++){
  const A=Array.from({length:n},()=>Array(n).fill(-1));
  E.forEach(([a,b],i)=>{if(mask>>i&1)A[a][b]=A[b][a]=i;});
  if(E.some(([a,b])=>A[a][b]>=0&&A[a].some((e,j)=>e>=0&&A[b][j]>=0)))continue;
  const W=[];let bad=false;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
   const C=A[a].flatMap((e,j)=>e>=0&&A[b][j]>=0?[j]:[]);
   if(C.length>=3)bad=true;
   if(C.length===1){const c=C[0];W.push([c*n+a,c*n+b,A[c][a],A[c][b]]);}
  }
  if(bad)continue;
  for(let seed=0;seed<4;seed++){
   const f=Array(n*n).fill(0),g=Array(E.length).fill(0);
   W.forEach(([i,j,a,b],k)=>{const w=(seed*3+k*5+i*17+j*11)%7; f[i]+=w;f[j]+=6-w;g[a]+=w;g[b]+=6-w;});
   let ok=false;
   for(let x=0;x<1<<W.length;x++){
    const F=Array(n*n).fill(0),G=Array(E.length).fill(0);
    W.forEach(([i,j,a,b],k)=>{const t=x>>k&1;F[t?i:j]++;G[t?a:b]++;});
    const near=(z,y)=>z.every((u,i)=>Math.floor(y[i]/6)<=u&&u<=Math.ceil(y[i]/6));
    if(near(F,f)&&near(G,g)){ok=true;break;}
   }
   if(!ok)throw Error([n,mask,seed]);
   checks++;
  }
 }
}
let stars=0;
for(let r=2;r<=6;r++){
 const P=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)P.push([i,j]);
 const k=Math.ceil((r-1)/2);let best=Infinity;
 for(let x=0;x<1<<P.length;x++){
  const d=Array(r).fill(0);P.forEach(([i,j],p)=>d[x>>p&1?i:j]++);
  if(d.some(a=>a>k||r-1-a>k))continue;
  // For a feasible center score, use the largest leaf-turn on each arm.
  best=Math.min(best,d.filter(a=>a===k).length);
 }
 if(best!==(r%2?r:r/2))throw Error([r,best]);
 stars++;
}
if(checks!==1712||stars!==5)throw Error("check count");
```
