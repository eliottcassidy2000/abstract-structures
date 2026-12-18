# A mod-4 obstruction to covering Petersen repairs exactly once

The [good two-crossing rotation census](./petersen-two-crossing-rigidity-and-flow-signature.md) and [independent marked census](https://github.com/eliottcassidy2000/math/blob/e94bb43511971711dc6365b7b05ea6faea691132/research/harborth-petersen-marked-crossing-census-and-two-exits.md) produce 60 crossing schemes. Each scheme covers four of the [60 planar repairs](https://github.com/eliottcassidy2000/math/blob/c178c8b2b45bdf0145d1156782e6cd0938cd4167/research/petersen-planar-repair-graph-is-line-k6.md), by choosing one edge from each crossing. This incidence operator is **not** the 15-by-15 repair-neighbor matrix.

Let M have the schemes as rows and the repairs as columns, with ones for coverage. Each row and column has sum 4. The exact Smith factors are
```
1 × 39,   2 × 5,   4 × 1,   0 × 15.
```
In either direction the rational rank is 45. The quotient of the saturated image by the integral image is `(Z/2)^5 ⊕ Z/4`. This distinguishes losing 15 rational degrees of freedom from failing to lift a compatible report integrally.

## Sharp uniform scale

**Even signed integer combinations of optimal drawings cannot cover each repair exactly once.** Over Q, assigning each scheme weight 1/4 works. Over Z, the explicit row-weight vector w in the replay satisfies w^T M=0 mod 4 but has total 2 mod 4. Thus an exact single cover is impossible with or without nonnegativity; more generally a uniform integral scale must be even. The transpose has the same single-scale obstruction (verified by applying the identical row operations to its all-ones target).

Scale two is attainable using 30 *distinct* optimal schemes, all with weight one. The stabilizer of the representative scheme consists of the identity and a double transposition on the five Petersen labels, so parity of the labeling permutation is well-defined on a scheme. Each repair has two even and two odd incident schemes. Either half is therefore an exact double cover. Since every scheme covers exactly four repairs, 30 is the necessary count for a double cover. By repeating a half, every even scale is feasible with repetitions.

This complements the [optimal ordinary covering portfolio](https://github.com/eliottcassidy2000/math/blob/60cb076c924d133c84bb183cf173486efb8544f8/research/cauchy-petersen-common-integral-repair-frames.md). Its nonuniform cover is not contradicted by this result: the mod-4 test rules out uniform single coverage, not coverage with overlaps.

## Reproducible certificate

The lexicographic permutation order fixes the labels for w. Each matrix operation in `smith` is an integer row/column swap or the addition of an integer multiple of a row or column. A pivot is accepted only after it divides the remaining block, which proves the claimed Smith chain without a floating-point rank calculation. The dual witness and double cover are verified separately.

```js
function incidence(){
 const V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push([i,j]);
 const E=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)
   if(V[i].every(x=>!V[j].includes(x)))E.push([i,j]);
 const rows=new Map(),cols=new Map(),k=p=>p.slice().sort((a,b)=>a-b).join(",");
 function perm(a,r){
   if(r.length){for(const x of r)perm([...a,x],r.filter(y=>y!==x));return;}
   const u=V.map(x=>V.findIndex(y=>y.includes(a[x[0]])&&y.includes(a[x[1]])));
   const p=E.map(([i,j])=>E.findIndex(x=>x.includes(u[i])&&x.includes(u[j])));
   const X=[[0,3],[7,9]].map(b=>b.map(i=>p[i]));
   let s=1;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(a[i]>a[j])s=-s;
   const id=X.map(k).sort().join("|");
   if(rows.has(id)&&rows.get(id).s!==s)throw Error("sign");
   rows.set(id,{X,s});
 }
 perm([],[0,1,2,3,4]);
 const A=[...rows.values()].map(({X,s})=>{
   const hit=X[0].flatMap(a=>X[1].map(b=>k([a,b])));
   for(const h of hit)if(!cols.has(h))cols.set(h,cols.size);
   return {a:hit.map(h=>cols.get(h)),s};
 });
 return A;
}
function smith(M){
 const n=M.length,A=M.map(r=>Array.from({length:n},(_,j)=>r.includes(j)?1n:0n));const swapcol=(i,j)=>{for (const a of A)[a[i],a[j]]=[a[j],a[i]]};let k=0,di=[];
 for(;k<n;k++){
  let found;for(let i=k;i<n&&!found;i++)for(let j=k;j<n;j++)if(A[i][j]){found=[i,j];break;}
  if(!found)break;const [i0,j0]=found;[A[i0],A[k]]=[A[k],A[i0]];swapcol(j0,k);
  for(;;){
    let more=false;
    for(let i=k+1;i<n;i++)if(A[i][k]){const q=A[i][k]/A[k][k];for(let j=k;j<n;j++)A[i][j]-=q*A[k][j];if(A[i][k]){[A[i],A[k]]=[A[k],A[i]];more=true;break;}}
    if(more)continue;
    for(let j=k+1;j<n;j++)if(A[k][j]){const q=A[k][j]/A[k][k];for(let i=k;i<n;i++)A[i][j]-=q*A[i][k];if(A[k][j]){swapcol(k,j);more=true;break;}}
    if(more)continue;
    for(let i=k+1;i<n&&!more;i++)for(let j=k+1;j<n;j++)if(A[i][j]%A[k][k]!==0n){for(let t=k;t<n;t++)A[k][t]+=A[i][t];more=true;break;}
    if(!more)break;
  }
  di.push(String(A[k][k]<0n?-A[k][k]:A[k][k]));
 }
 return di;
}
const A=incidence(), M=A.map(x=>x.a);
const w=[0,0,0,0,0,2,1,3,0,2,0,0,1,3,1,1,2,0,3,3,3,1,1,1,1,3,1,0,3,2,1,1,0,3,1,2,3,1,0,3,0,1,0,3,0,1,3,1,0,3,0,1,0,0,0,0,0,0,0,0];
if(w.reduce((a,b)=>a+b,0)%4!==2)throw Error("weight total");
for(let i=0;i<60;i++){
 const t=M.reduce((s,r,j)=>s+(r.includes(i)?w[j]:0),0);
 if(t%4)throw Error("witness");
 for(const s of [-1,1])if(A.filter(q=>q.s===s&&q.a.includes(i)).length!==2)throw Error("double cover");
}
console.log(smith(M).reduce((a,d)=>(a[d]=(a[d]??0)+1,a),{}));
```
