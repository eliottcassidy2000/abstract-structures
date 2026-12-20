# The depth-five two-source, one-screen modulus is 1,163,962,800

[One editable source](https://github.com/eliottcassidy2000/abstract-structures/blob/d543a9c64ca97229440c783a2b9fa8b6dd9fbc08/abstract-concepts/gilbreath-one-port-signed-path-phase.md) needs modulus 120 at depth five. The [two-source determinant](gilbreath-one-screen-prime-phase-determinants.md) can create primes absent from the Pascal row even without changing signs. Here is the full census of that subproblem, in parallel with the [general primitive-ray approach](https://github.com/eliottcassidy2000/math/blob/462d9993d95648f2a5affd39fe1b0157b225ebbd/research/shannon-gilbreath-screened-cone-exact-primitive-ray-phase-modulus.md).

**Scope.** Exactly two nonfixed input sites use finite progressions with common step M, all other inputs are integers fixed in advance, and there is a single exact intermediate reading whose input cone has one of the two editable sites at an endpoint. For this class the least universal modulus, normalized by M, is **1,163,962,800**. The term “universal” means a single modulus and a width-independent bound on the count of progressions. A solver need not use the universal modulus.

**Proof.** Within any fixed comparison stencil, the exact screen has a nonzero row w on the two variables: an endpoint has one path, with coefficient ±1. For top sites i and j the screen's primitive direction is (w_j,−w_i)/gcd(w_i,w_j). If the apex row is z, the nonzero support stride is M times q=|w_j z_i−w_i z_j|/gcd(w_i,w_j). The comparison inequalities and top boxes clip just one interval of movement on that direction; q=0 gives only a singleton. This proof also gives a per-stencil upper bound if the endpoint requirement is dropped but the screen row remains nonzero. For the lower bound, use the [backward positive realization](https://github.com/eliottcassidy2000/math/blob/44f6705817bd82f94fccc0190fd30e195aed0828/research/euclid-gilbreath-single-variable-exact-phase-modulus.md) of every strict stencil: pick positive apex, reconstruct a row from a sufficiently large first value and its prescribed successive signed increments, and repeat. Scale the positive tape until an arbitrarily long interval along the screen's primitive direction stays inside its sign chamber. The exact screen and top boxes then realize one progression of stride M q and arbitrarily large length. Thus every occurring q must divide the universal modulus. The census below enumerates the 15 gate signs jointly. The list is the same even if we allow every nonzero intermediate row, not just those guaranteed nonzero by an endpoint:

    1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,25.

For a compact bound, keep the attainable quotient interval, its own stride, and the named pair of input coordinates per feasible chamber. There are at most 32,768 such intervals before merging. A second cone with the same two inputs should be joined by intersecting on the screen's primitive coordinate, not by intersecting projected apex hulls; this preserves the shared source and never requires allocating all 1,163,962,800 phase slots. This is exact on a fixed chamber and shared exact screen; it does not yet certify an infinite consecutive-prime wall.

```js
const D=5,N=D+1, G=(a,b)=>b?G(b,a%b):Math.abs(a);
const unit=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>+(i===j)));
const all=new Set(), endpoints=new Set();
for(let mask=0;mask<1<<15;mask++){
 let rows=[unit], k=0, signs=[];
 for(let d=1;d<=D;d++){
  const prev=rows.at(-1);
  const sg=Array.from({length:N-d},()=>((mask>>k++)&1)?1:-1); signs.push(sg);
  rows.push(sg.map((s,i)=>prev[i+1].map((v,j)=>s*(v-prev[i][j]))));
 }
 const z=rows[D][0];
 let v=[1];
 for(let t=D-1;t>=0;t--){
  const w=[1+v.reduce((s,x)=>s+x,0)];
  for(let i=0;i<v.length;i++)w.push(w[i]+v[i]*signs[t][i]);
  v=w;
 }
 const tape=v.slice(); tape.forEach((_,i)=>tape[i]*=64);
 function fold(g,d,x){for(let k=0;k<d;k++)g=g.slice(1).map((v,i)=>Math.abs(v-g[i]));return g[x];}
 for(let d=1;d<D;d++)for(let x=0;x<rows[d].length;x++){
  const w=rows[d][x];
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
   const g=G(w[i],w[j]);if(!g)continue;
   const q=Math.abs(w[j]*z[i]-w[i]*z[j])/g;if(!q)continue;all.add(q);
   if(i===x||j===x||i===x+d||j===x+d){
    if(!endpoints.has(q)){
     const next=tape.slice();next[i]+=w[j]/g;next[j]-=w[i]/g;
     if(fold(next,d,x)!==fold(tape,d,x)||Math.abs(fold(next,D,0)-fold(tape,D,0))!==q)throw Error([mask,d,x,i,j]);
    }
    endpoints.add(q);
   }
  }
 }
}
const target="1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,25";
if([...all].sort((a,b)=>a-b).join()!==target||[...endpoints].sort((a,b)=>a-b).join()!==target)throw Error("strides");
if([...all].reduce((m,q)=>m/G(m,q)*q,1)!==1163962800)throw Error("lcm");
```

## Witt companion: read the correction without a supplied jet

Use the binary scalar cross-copy contrast D_r from the [first three correction digits](https://github.com/eliottcassidy2000/math/blob/ca530ab4f9d8c13a0e1f7b912571d0951aa586c2/research/cauchy-project11-witt-cross-copy-second-third-correction-digits.md), and let S shift the aligned depth by one. A correction of order k in 2^r is an eigenmode for S with eigenvalue 2^k. Thus (S−1)(S−2) removes the constant and first correction exactly in the asymptotic expansion, and multiplies the second by 6, of valuation one. Its observed first nonzero digit is eventually 2r+J+8. Similarly (S−1)(S−2)(S−4) removes the first three terms (including the constant) and multiplies the third correction by 168, of valuation three, so its digit is eventually 3r+J+13. This follows by applying a fixed finite linear combination to the asymptotic expansion and its remainder. The filter uses three or four actual scalar contrasts and is not a supplied Hasse derivative with respect to copy count or an operator proof of global descent.

## Historical draws

- [July unknotting audit](https://github.com/eliottcassidy2000/math/blob/946e3cdce03c627e097bb16a08e73b63e2485eef/.scratch/unknotting_mu3_20260728/REPORT.md): the regression returns UNKNOWN on a six-crossing witness; don't turn absence of a certified crossing into a false rejection. Keep the analogous “not certified” outcome for a dropped Gilbreath screen.
- [Signed-digit Fourier product](https://github.com/eliottcassidy2000/math/blob/946e3cdce03c627e097bb16a08e73b63e2485eef/research/fermat-carry-naf.md): its exact conjugacy is written without inverting a singular diagonal factor. Likewise skip the q=0 projection rather than dividing by its stride; its output is a point, not an empty set.
- [Fibonacci colors and the diagonal carry](https://github.com/eliottcassidy2000/math/blob/946e3cdce03c627e097bb16a08e73b63e2485eef/05-knowledge/results/duck_zeckendorf_20260925.md): a preserved color doesn't record a diagonal carry. When projecting a screen to a residue stride, the named primitive input coordinate is that extra datum needed for a later join.
