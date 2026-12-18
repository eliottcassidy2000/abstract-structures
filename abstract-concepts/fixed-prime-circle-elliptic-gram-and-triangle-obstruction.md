# A fixed-prime circle reads elliptic traces, not arbitrary tournament data

Contrast the [free-prime determinant universality construction](https://github.com/eliottcassidy2000/math/blob/541e7485e971c96284bb5b7773638cd9f5ea5ef4/research/chord-fixed-circle-determinant-universality-and-fixed-prime-cap.md) with the [full projective conference matrix](./first-25-farey-determinant-character-tournament-atlas.md). At a fixed prime, saturate the circle by retaining one vertex from every antipodal pair. The resulting tournament is a principal *half* of the conference matrix. It has an exact elliptic-curve Gram law, which already excludes some triangle counts at size four.

Take q≡3 mod 4 prime. Over F_q, normalize the unit circle x²+y²=1; multiplying out a fixed nonzero radius is harmless since its determinant scale is a square. Choose any representative u of each antipodal pair; there are m=(q+1)/2. Put C_uv=χ(det(u,v)) with χ the quadratic character (and χ(0)=0). Then (CCᵀ)_uu=m−1, and for u≠v

    (CCᵀ)_uv = −a_q(E_uv)/2,
    E_uv: Z² = (X²+Y²) det(u,(X,Y)) det(v,(X,Y)).

The latter notation denotes the double cover of P¹ by the degree-four binary form; Z scales with weight two. It is smooth of genus one since the quadratic factor has two nonrational conjugate roots and the two linear factors have distinct rational roots. Its rational branch points supply rational points, so it is an elliptic curve after choosing an origin. Here a_q=q+1−#E_uv(F_q).

Proof: the circle directions are exactly the directions on which χ(X²+Y²)=1. The product χ(det(u,w)det(v,w)) is unaffected by changing the representative of w. Its sum over *all* directions vanishes: the two determinant linear forms can serve as projective coordinates, and the sum becomes the quadratic-character sum over a full affine line plus zero at infinity. Thus summing on the circle directions inserts half the norm character, with no unweighted term. For each projective direction the double cover has 1+χ(form) points over it; summing gives the displayed formula. Changing u or v to its antipode twists the curve by a nonsquare and flips the trace sign, exactly as required by row/column switching. Since m is even, off-diagonal Gram entries are even, so every trace here is divisible by four. By [Hasse’s bound](https://math.mit.edu/classes/18.783/2021/LectureNotes7.pdf#page=1), all these off-diagonal entries have magnitude at most √q.

A special case is the quarter turn J:(x,y)↦(−y,x). The direction Ju always lies on this circle and differs from u. Rotation J preserves all determinants, and J²u=−u. Hence the Gram entry for (u,Ju) equals that for (Ju,−u), which by symmetry and a sign reversal is its negative. These neighboring quarter-turn pairs have exactly zero elliptic trace.

## Triangle readout and a fixed-prime obstruction

For any choice of signs S=diag(s_u), the ordinary tournament sign matrix is SCS. The directed-triangle count is

    m(m²−1)/24 − ||C s||²/8.

This follows by subtracting Σ binom(d⁺,2) from all triples and writing the scores in terms of the row sums. Since C is a principal compression of the full q-orthogonal projective sign matrix, ||Cs||²≤qm. The bound also applies to any smaller direction subset with its own cardinality in place of m, although its Gram entries need not be the above elliptic traces.

At q=7 the saturated circle has exactly four vertices and eight switches modulo global sign. Exact cyclic triangle counts are **0 (four switches) or 2 (four switches)**. A cyclic triple plus a source or sink has **one** triangle, so neither of those tournament types is available at this fixed prime on the circle. In contrast, at q=3 the *full* projective four-direction lifting (not the circle subset) has exactly one triangle in all its switches. Thus the two four-vertex regimes have disjoint triangle palettes; merely varying antipodes at a fixed prime does not recover the free-prime universality. This is a constraint on the fixed-prime model, not on the Chan–Pak spectrum.

```js
function audit(q){
 const mod=a=>(a%q+q)%q, S=new Set(Array.from({length:q-1},(_,i)=>(i+1)**2%q));
 const chi=x=>!(x=mod(x))?0:S.has(x)?1:-1;
 const D=(u,w)=>u[0]*w[1]-u[1]*w[0], P=Array.from({length:q},(_,i)=>[i,1]).concat([[1,0]]), C=[];
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(mod(x*x+y*y)===1&&(x!==0?x:y)<=Math.floor(q/2))C.push([x,y]);
 const L=C.map(u=>C.map(v=>chi(D(u,v))));
 const gram=L.map(a=>L.map(b=>a.reduce((s,x,k)=>s+x*b[k],0))), hist={}; const m=C.length;
 for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){
  const tr=-P.reduce((s,w)=>s+chi((w[0]**2+w[1]**2)*mod(D(C[i],w))*mod(D(C[j],w))),0);
  if(tr!==-2*gram[i][j])throw Error([q,i,j,tr,gram[i][j]]);
  hist[tr]=(hist[tr]??0)+1;
 }
 const count={};if(m<=12)for(let s=0;s<1<<(m-1);s++){
  const row=L.map((a,i)=>a.reduce((v,c,j)=>v+c*((s>>i^s>>j)&1?-1:1),0));
  const cyc=m*(m*m-1)/24-row.reduce((v,c)=>v+c*c,0)/8;
  count[cyc]=(count[cyc]??0)+1;
 }
 return [q,m,hist,count];
}
for(const q of [3,7,11,19,23,31,43])console.log(audit(q));
```
