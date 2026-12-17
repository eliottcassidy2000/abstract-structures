# Sharp 4m+2 sites for an irreducible batch of vertex-disjoint rectangles

For every m≥3, **4m+2 is the minimum number of sites** in a bipartite rainbow guard cycle carrying m vertex-disjoint rectangle switches at distinct centers whose whole batch preserves the palette irreducibly and whose every subbatch remains connected. The minimum is attained with the full wheel. The vertex-disjoint hypothesis and the requirement on every subbatch both matter.

## Lower bound

Vertex-disjoint rectangles already occupy 4m vertices. At equality the 2m marked old edges form a perfect matching of the physical even cycle, so they occupy every other position. They all point the same way across the bipartition in the traversal. Switching just one such pair closes both paths left by the cut separately, disconnecting the cycle. The next possible even site count is 4m+2.

## Nested construction

Use the [distinct-center cyclic palette](https://github.com/eliottcassidy2000/abstract-structures/blob/38bf2df1f3367d156d229fbd1b98145e19bb1170/research/gilbreath-rectangle-irreducible-mixed-center-batches-all-m.md): A_i=i except A_(m−1)=2m, B_i=6m−A_i−A_(i+1). Indices are mod m. The marked old pairs are (A_i,B_i) and their new pairs are (A_(i+2),B_(i+1)). Equality of the center sums and the one-step permutation of B imply different centers and no proper nonempty palette-preserving subbatch.

For rectangle i put L_i=u_i, L'_i=u_i+delta_i, R_i=u_i+A_i, R'_i=u_i+A_(i+2), with delta_i=A_i−B_(i+1)<0. Add just one left spacer v and one right spacer w. The cyclic vertex word is

    L0 R0 L1 R1 … L_(m−1) R_(m−1)
    v
    R'_(m−1) L'_(m−1) … R'0 L'0
    w.

The two marked edges of every rectangle are oppositely directed across the shores in this traversal, and their pairs are nested, hence noninterlacing. The [signed interlacement test](https://github.com/eliottcassidy2000/math/blob/3f7bfbc841f891d2569cdb2050ca712094c72c41/research/gilbreath-guard-rectangle-trades-signed-interlacement.md) gives the identity matrix for every subset, so every result is one cycle. Equivalently, perform a selected outer switch last: the inner switches leave a path between the attachment ends, and the outer one merely reverses that path.

The two untouched joins per neighboring pair i,i+1 have the same variable part u_i−u_(i+1), but different constants A_i and A_(i+2)−delta_(i+1). The latter is larger, since i≤m−2 and −delta_(i+1)≥m+2. At each spacer the two untouched lengths also differ by a fixed nonzero gap. All other untouched joins have distinct variable parts. Distinct coordinates on either shore and distinct untouched labels, including against all marked labels, therefore follow by avoiding the finitely many genuine affine equalities. Each variable occurs in at most eight expressions, each compared with fewer than 6m others, so greedy assignment in [0,50m] suffices (charge each equality to its last nonzero variable). The coordinates are in [−6m,52m]; the same [Green–Tao theorem](https://annals.math.princeton.edu/2008/167-2/p03) lift of length 400m+1 gives full-wheel prime guards, with all used lengths greater than half the span.

## Exact replay

```js
function nested(m){
 const A=Array.from({length:m},(_,i)=>i===m-1?2*m:i);
 const B=A.map((a,i)=>6*m-a-A[(i+1)%m]);
 const L=[],R=[],V=[],marked=new Set(), M=3*m+1;
 for(let i=0;i<m;i++){L.push([i+1,0],[i+1,A[i]-B[(i+1)%m]]);R.push([i+1,A[i]],[i+1,A[(i+2)%m]]);}
 L.push([m+1,0]);R.push([m+2,0]);
 const a=(s,j)=>s*(2*m+1)+j;
 for(let i=0;i<m;i++){marked.add(V.length);V.push(a(0,2*i),a(1,2*i));}
 V.push(a(0,2*m));
 for(let i=m-1;i>=0;i--){marked.add(V.length);V.push(a(1,2*i+1),a(0,2*i+1));}
 V.push(a(1,2*m));
 const E=[],xy=i=>i<2*m+1?L[i]:R[i-2*m-1];
 for(let i=0;i<V.length;i++)if(!marked.has(i)){let x=V[i],y=V[(i+1)%V.length];if(x>y)[x,y]=[y,x];const [u,c]=xy(x),[v,d]=xy(y);E.push([v,u,d-c]);}
 const normalized=S=>S.map(([u,c])=>[u,0,c]);
 const X=Array(m+3).fill(0), G=X.map(()=>[]);
 for(const S of [normalized(L),normalized(R),E.concat(A,B).map(z=>typeof z==="number"?[0,0,z]:z)])for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){
  const x=S[i],y=S[j],D={};for(const [k,s] of [[x[0],1],[x[1],-1],[y[0],-1],[y[1],1]])if(k)D[k]=(D[k]||0)+s;
  const d=Object.entries(D).filter(([k,s])=>s).map(([k,s])=>[+k,s]), c=x[2]-y[2];
  if(!d.length){if(!c)throw Error("identical expressions");continue;}
  G[d.at(-1)[0]].push([d,c]);
 }
 for(let i=1;i<X.length;i++){const bad=new Set();for(const [d,c] of G[i]){let v=c;for(const [j,s] of d)if(j!==i)v+=s*X[j];bad.add(-v/d.at(-1)[1]);}while(bad.has(X[i]))X[i]++;if(X[i]>50*m)throw Error("range");}
 const value=x=>{const [u,c]=xy(x);return X[u]+c;};
 function proof(mask){
  const edges=V.map((x,i)=>[x,V[(i+1)%V.length]].sort((a,b)=>a-b));
  for(let i=0;i<m;i++)if((mask>>BigInt(i))&1n){const p=2*i,q=(4*m-1)-2*i;[edges[p][1],edges[q][1]]=[edges[q][1],edges[p][1]];}
  const Q=[0], seen=new Set(Q);for(const x of Q)for(const [u,v] of edges)if(u===x&&!seen.has(v)){seen.add(v);Q.push(v);}else if(v===x&&!seen.has(u)){seen.add(u);Q.push(u);}
  if(seen.size!==V.length)throw Error("connectivity");
  return edges.map(([l,r])=>value(r)-value(l)).sort((a,b)=>a-b).join(",");
 }
 const full=(1n<<BigInt(m))-1n,base=proof(0n);
 if(base.split(",").length!==new Set(base.split(",")).size||base!==proof(full))throw Error("palette");
 if(m<=9)for(let b=1n;b<full;b++)if(proof(b)===base)throw Error("proper trade");
 return {L:L.map(([u,c])=>X[u]+c),R:R.map(([u,c])=>X[u]+c),V};
}
for(let m=3;m<=60;m++) nested(m);
console.log(nested(4));
```

Archive transfers: [nested Petersen seams](https://github.com/eliottcassidy2000/math/blob/7baf224d332cf64097cdcd9f4f22b4890b08b62e/research/petersen-divisor-nested-seams-and-gilbreath-half-wheel.md) motivate the nested intervals; [Collatz startup staircases](https://github.com/eliottcassidy2000/math/blob/7baf224d332cf64097cdcd9f4f22b4890b08b62e/05-knowledge/results/cauchy_collatz_exact_startup_staircases_and_positive_draw_profiles_20261211.md) motivate separating the two parity-changing spacers from the repeatable interior; the [Pythagorean hourglass](https://github.com/eliottcassidy2000/math/blob/7baf224d332cf64097cdcd9f4f22b4890b08b62e/05-knowledge/results/pythagorean_hourglass_census_tower_20261025.md) motivates retaining the paired outer labels when compressing the middle. These are sources of the construction questions, not claims of mathematical equivalence.

The sharp site count is for this marked guard problem, not an induced-cycle or a consecutive-prime realization.
