# Open-leg moments recover an integral transfer that closed traces can miss

The [moonshine uniqueness manuscript, §3.2 and §5](https://arxiv.org/html/2612.27814v1) uses the symmetric cubic tensor of the weight-two product, named free legs, and contractions along the invariant quadratic form. The archive's [marked tournament tensor](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ramanujan_tournament_frobenius_registered_seam_tensor_20261212.md) similarly must contract the named interface; the [Y555 example](https://github.com/eliottcassidy2000/math/blob/a3ba4157de135e72878977d99f8900081465bbe6/research/y555-triflection-toda-transfer-and-ramified-root-quotient.md) shows that even every closed power trace can miss the modular order. Here is a small exact reconstruction theorem for the open-leg counterpart. It does not assume or verify the VOA uniqueness result.

Let A be an integral self-adjoint operator on a rank-n lattice with unimodular symmetric form, and let v be a named vector whose Krylov columns v,Av,…,A^(n−1)v form an integral basis. Then the 2n integers m_j=(v,A^j v), 0≤j≤2n−1, determine (A,v,form) up to an integral marked isometry. The two Hankel matrices H=(m_(i+j)), K=(m_(i+j+1)) for 0≤i,j<n give the Gram matrix and the Gram matrix with A inserted, respectively. In the Krylov basis A=H⁻¹K and v=e_1. Here det H=±1, so the same formula works unchanged after reduction modulo **any** integer, including ramified prime powers after base extension. If a mark is not integral cyclic, the nonunit determinant explains why reduction may discard a direction before the contraction can read it.

**An E8 finite witness.** Let A be adjacency of the star with arm lengths 1,2,4. Every one of its eight standard coordinate vectors is integral cyclic: the code below checks that each eight-column determinant is −1 in the order center, short arm, two-arm near to far, four-arm near to far. The metric is the standard dot product. To realize A literally as a cubic contraction, adjoin an orthogonal unit vector e and set C(e,x,y)=(x,Ay) on old vectors, extending symmetrically; set other basic tensor entries to zero. Inserting e at every trivalent vertex of an open chain and v at both ends gives exactly m_j. Thus **15 nontrivial lengths plus the norm** reconstruct this eight-dimensional finite transfer over every modulus. This deliberately uses a cubic metric algebra, not a VOA: in a VOA additional locality, grading, and sewing identities must be established.

```js
const adj=[[1,2,4],[0],[0,3],[2],[0,5],[4,6],[5,7],[6]];
function det(M){
  M=M.map(r=>r.slice()); let d=1n,s=1n;
  for(let k=0;k<7;k++){
    if(!M[k][k]){
      const j=M.findIndex((r,i)=>i>k&&r[k]);
      if(j<0)return 0n;
      [M[k],M[j]]=[M[j],M[k]];s=-s;
    }
    const p=M[k][k];
    for(let i=k+1;i<8;i++)for(let j=k+1;j<8;j++)
      M[i][j]=(p*M[i][j]-M[i][k]*M[k][j])/d;
    d=p;
  }
  return s*M[7][7];
}
for(let i=0;i<8;i++){
  let v=adj.map((_,j)=>BigInt(i===j)), cols=[];
  for(let j=0;j<8;j++){
    cols.push(v);
    v=adj.map(row=>row.reduce((s,k)=>s+v[k],0n));
  }
  if(det(cols)!==-1n)throw Error("not cyclic");
}
```

The group-theory question this suggests is not whether a tournament has the Monster as its automorphism group (finite tournament automorphism groups have odd order). It is whether a collection of marked local tensor maps has an integral joint cyclic basis, or how many marked vectors are needed before its open-leg contractions detect every mode. Unlike a scalar trace test, that question keeps the operators and the seams.
