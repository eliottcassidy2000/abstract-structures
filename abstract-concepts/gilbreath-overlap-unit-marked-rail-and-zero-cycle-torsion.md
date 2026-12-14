# Exact Gilbreath margins: unit charges fill a rail after zero-cycle contraction

The [disjoint exact-margin solver](https://github.com/eliottcassidy2000/math/blob/2b98236f1902036615f5b979383b8c071a2294fd/research/gilbreath_wheel_exact_margin_rail_inverse_20261214.md) warns that taking extrema across wheel words fills nonexistent values. Even a **single** fixed word can have holes when crossing locks identify prefixes. The missing invariant is the comparison charge on a whole class of mutually forced differences.

## The rail theorem

Fix a wheel chart, one radius, and any finite collection of integral difference bounds z_v−z_u≤b_uv, including overlapping locks. Fix the root to zero; assume the potential polytope is nonempty and bounded. A directed zero-weight cycle forces every edge on it to be tight in every feasible potential, by telescoping. Conversely every directed cycle of tight edges has total weight zero. In the shortest-path matrix D, merge u,v when D(u,v)+D(v,u)=0; each such pair differs by the deterministically forced displacement D(u,v). Write the scalar comparison on the remaining classes as C+Σ c_v z_v and omit the rooted class from c; its contribution is fixed. The class coefficients are **sums** of the original marked coefficients.

Every two integral feasible quotient potentials connect by single-coordinate moves of size one. To see this, take a feasible x and a target y. If some x_v<y_v, let P be these vertices. A tight incoming edge u→v with v in P forces u in P, since otherwise y would violate that inequality. The tight quotient digraph is acyclic: a tight cycle would have been contracted. Choose a source of its subgraph on P and increment this coordinate by one; non-tight incoming bounds have at least unit slack. Repeat to reach coordinatewise max(x,y) from each endpoint. The root never moves. Thus the sorted attained comparison values have successive gaps at most max |c_v|. In particular, if every nonzero c_v equals ±g, the exact set is the entire g-step rail from the minimum to the maximum. In physical units the step is Wg when the comparison was scaled by W.

A constructive shortcut avoids a walk of length proportional to heights. Take integral minimizing/maximizing potentials and interpolate to a real potential with exactly the desired comparison. Common-phase round all quotient coordinates as floor(z_v+θ), 0≤θ<1. Every bound is preserved. At a tied fractional phase the simultaneous jumps can be made one at a time: incoming tight predecessors of any incremented vertex must also be in the jump, and the tight quotient graph permits a topological order. The expectation over θ recovers the target, so the rounded values bracket it (or already equal it); after subdividing ties, every move changes the charge by at most g. This constructs an exact witness in at most one increment per free class along the rounding sweep. There is no inference that the **union across charts** forms a rail.

## Consecutive-prime reference with an exact internal hole

Use the consecutive primes (313,317,331,337,347), radius 3 in half-gap units, wheel W=3 rejecting residue 0, and the zero prefix-residue chart. Fix Z_0=Z_2=Z_4=0 and Z_1=Z_3. The two span locks [0,2] and [1,3] cross. Put Z_1=Z_3=3t. Positivity and the radius allow exactly t=0,1; the signed pattern (+,−,+,−) yields plus-change 6t. The target 3 agrees with the raw wheel congruence and sits between 0 and 6, but there is no integer witness in the chart. The relaxed potential t=1/2 meets it, and the failure is the merged charge 2 in wheel units. One nonzero witness has labels (313,323,331,343,347); 323 and 343 are composite, so prime realization is not claimed. A real optimum and both integral extrema did not recover the exact marked value. The [disk Smith study](https://github.com/eliottcassidy2000/math/blob/77149bcf8f206606fa8b0f5de14ac6109ceb7759/research/gilbreath_pascal_disk_boundary_smith_compression_odd_torsion_20261214.md) gives a parallel warning: a determinant can miss the structure controlling the marked read.

The unit theorem is complementary to [Hardy's pinned-endpoint atomic decoder](https://github.com/eliottcassidy2000/math/blob/71f3813298c85045c9450ab88c96c3bb79510c0a/research/hardy_gilbreath_crossing_landmarks_convex_atomic_rails_20261214.md): there the atomic rails are input and determine multiple interval quotas; here one comparison's rail is the output of testing its charge after contraction. The earlier [one-margin ceiling argument](https://github.com/eliottcassidy2000/abstract-structures/blob/1a84f2d9d0bf30240399e61226fc144481e9f64e/abstract-concepts/gilbreath-overlapping-spans-potential-radius-and-seam-gluing.md) remains valid for a single **one-sided** inequality without the unit hypothesis. The theorem neither searches all charts in polynomial time nor bounds the infinite prime wall.

## Three archive transfers

- [Lonely Runner mixed scalar relative rank](https://github.com/eliottcassidy2000/math/blob/39ac73cc0491839b5d866bdd14f3f1c9ffbc5bc8/05-knowledge/results/lrc14_mixed_scalar_relative_rank_thm2274.out): the marked scalar read is assessed after the guarded reduction; inspecting the unmerged coefficients would miss the class that controls the exact target here.
- [Fargues–Scholze E8 bounded depth](https://github.com/eliottcassidy2000/math/blob/5016d031e5271944106880e3a0dbe0c654371c4d/05-knowledge/results/fs_e8_finiteness_20260917.md): finiteness at every bounded depth did not supply the missing uniform depth bound. Likewise a fixed-chart exact rail is not a theorem about the union over wheel charts or every prime prefix.
- [Paired Golay codes from tournament minima](https://github.com/eliottcassidy2000/math/blob/8c6ae7f34c26142c2665dc793093b6227a0da287/05-knowledge/results/pants_paired_golay_leech_codes_20261127/README.md): the common repetition direction must be quotiented before projections detect reconstruction. Here zero-cycle directions must first be tied, and only the class-summed marked read bounds rail gaps.

## Replay

Independent direct box enumeration below checked 1,250 potential systems, 727 with at most unit-gap bounds; the remaining systems included holes.
```js
let seed=71;const R=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>8)%m;
let unit=0, tested=0, holes=0;
for(let j=0;j<1250;j++){
 const n=2+R(4), edges=[], z=Array.from({length:n},(_,i)=>i?R(5)-2:0);
 for(let i=1;i<n;i++){edges.push([0,i,2],[i,0,2]);}
 for(let i=0;i<n;i++)for(let h=0;h<n;h++)if(i!==h&&R(3)===0)edges.push([i,h,z[h]-z[i]+R(4)]);
 const c=Array.from({length:n},()=>R(j%2?3:9)-(j%2?1:4));
 const D=Array.from({length:n},(_,i)=>Array.from({length:n},(_,h)=>i===h?0:Infinity));
 for(const [u,v,b] of edges)D[u][v]=Math.min(D[u][v],b);
 for(let k=0;k<n;k++)for(let u=0;u<n;u++)for(let v=0;v<n;v++)D[u][v]=Math.min(D[u][v],D[u][k]+D[k][v]);
 const r=c.map((_,i)=>c.findIndex((_,h)=>D[h][i]+D[i][h]===0)),s=c.map(()=>0);c.forEach((a,i)=>s[r[i]]+=a);
 const jump=Math.max(0,...s.map((a,i)=>i!==r[0]?Math.abs(a):0));
 const J=new Set();function go(x){if(x.length===n){if(edges.every(([u,v,b])=>x[v]-x[u]<=b))J.add(x.reduce((z,a,i)=>z+a*c[i],0));return;}
 for(let l=-2;l<=2;l++)go(x.concat(l));}go([0]);
 const v=[...J].sort((a,b)=>a-b);
 if(!v.length)throw Error("empty");tested++;unit+=jump<=1;
 for(let k=1;k<v.length;k++){if(v[k]-v[k-1]>jump)throw Error("gap");holes+=v[k]-v[k-1]>1;}
}
const p=[313,317,331,337,347];const prime=x=>x>=2&&!Array.from({length:Math.floor(Math.sqrt(x))-1},(_,i)=>i+2).some(d=>x%d===0);
if(Array.from({length:35},(_,i)=>313+i).filter(prime).join()!==p.join())throw Error("primes");
const marg=[];for(let t=-3;t<=3;t++){
 const q=p.map((x,i)=>x+(i===1||i===3?6*t:0));
 const e=q.slice(1).map((x,i)=>(x-q[i]-p[i+1]+p[i])/2);
 if(q.every((x,i)=>x%3&&(i===0||x>q[i-1]))&&e.every(x=>Math.abs(x)<=3))marg.push(e[0]+e[2]);
}
if(marg.join()!=="0,6")throw Error(marg);console.log({tested,unit,holes,marg});
```

**Unknown internal phases.** [Threshold-class rail certificate](https://github.com/eliottcassidy2000/math/blob/8431b9656cc319639663f5781788d5a931c3b223/research/gilbreath_unknown_phase_exact_margin_threshold_charges_20261214.md): make the graph on all residue thresholds, then contract its tight components. If the largest free charge equals their gcd, min/max determine the whole exact rail without fixing a word. At the first radius bracketed by two one-sided inverses, that same test can certify the exact first radius. [Weil's parallel band version](https://github.com/eliottcassidy2000/math/blob/78f5907d20ff37d9e152a887dd6401f775a91d0b/research/weil_gilbreath_crossing_wheel_signed_band_component_gap_20261214.md) uses the largest charge to handle wider bands even when a single target can be missing.
