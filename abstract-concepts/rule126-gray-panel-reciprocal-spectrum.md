# Rule 126 Gray panels have an exact reciprocal spectrum

The [Gray incidence atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/603a717653fda3b7094240b412af54d52f682d7d/abstract-concepts/rule126-joint-live-columns-gray-incidence.md) describes one square panel per live coarse offset. [Weil's integral inverse](https://github.com/eliottcassidy2000/math/blob/7ab9a2e4d7f4d50ff2bf95b2fedfb019c5a5714e/research/weil-rule126-gray-incidence-unimodular-inverse.md) gives unit entries and Fibonacci row amplification. Here there is an exact *signed transpose* identity, hence a stronger spectral symmetry and an explicit Gram moment. This is a fixed-seed Rule 126 incidence result, not a rule-wide XOR factor or a Rule 30 prize result.

Rows of (M_e) are offset words r of length k, with fixed high bit (r_k=e); columns are Gray address words g of length k. A row accepts g when (g_j=1\oplus r_{j+1}) at each (r_j=1). Let ̅r complement just the k low bits. Then
```
M_e^(-1)[g,s] = (−1)^(popcount(g) + s_0 + e) M_(1−e)[complement(s),g].
```
The change from (M_e) to (M_{1-e}) simply flips the highest Gray column bit. Thus (M_e^{-1}) is a signed row and column permutation of (M_e^T). Every singular value occurs, with multiplicity, together with its reciprocal. In particular κ₂((M_e)) is the square of its largest singular value. Over the integers every Smith invariant is one, but that alone does not describe sensitivity with the named rows retained. This is a finite example of the same distinction between unmarked local lists and marked residue bases in the [fixed-frame Smith crosswalk](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4680fd7ec6f09098325f59d2d4266d5d71f83bb3/research/heraclitus-shared-source-smith-fixed-residue-frames.md), not an implication for the shtuka clauses.

## Direct proof

Multiply the stated inverse on the right of (M_e). For entry (r,s), every Gray bit constrained by neither mask makes the sum cancel by its sign. Thus a term can survive only if every 1 of s is also a 1 of r. If the subset is strict, take the highest j with r_j=1 and s_j=0. The two masks then require (g_j=1\oplus r_{j+1}) and (g_j=s_{j+1}), inconsistent because the next higher bits agree (also at the fixed boundary). When r=s every Gray bit is pinned; (g_j=r_j\oplus r_{j+1}). The sign is then +1 by telescoping. This proves the inverse and does not rely on floating-point spectra.

## The first two Gram moments

Let (G=M_eM_e^T). The first moment is (\mathrm{tr}(G)=3^k), the total incidence. The second is the sum of squared overlaps of all ordered pairs of offset rows. In a pair (r,s), a bit with neither row set contributes 4 to this square, any other bit contributes 1, and a bit with both rows set is forbidden if their next higher bits differ. Tracking only equal versus unequal higher bits yields
```
B_k = tr(G^2) = [1,0] [[5,2],[4,2]]^k [1,1]^T .
B_0=1, B_1=7, B_(k+2)=7 B_(k+1) − 2 B_k .
```
At a fixed higher equal pair the next equal possibilities (00,11) weigh 4 and 1, while the two unequal possibilities weigh 1 each. At a higher unequal pair, 11 is forbidden, giving the second row. Thus the participation ratio ((\mathrm{tr}G)^2/\mathrm{tr}(G^2)) grows as a positive constant times ((18/(7+\sqrt{41}))^k), even though the rank is exactly (2^k). This is a statement about a spectrum, not about loss of algebraic rank.

## Exact replay

```js
const pc=x=>{let i=0;for(;x;x&=x-1)i++;return i};
const M=(r,g,e,k)=>((g^(((r>>>1)|(e<<(k-1)))^((1<<k)-1)))&r)===0?1:0;
let checked=0, P=1,Q=7;
for(let k=1;k<=8;k++){
 for(let e=0;e<2;e++){
  const n=1<<k,C=n-1;
  const A=Array.from({length:n},(_,r)=>Array.from({length:n},(_,g)=>M(r,g,e,k)));
  const B=Array.from({length:n},(_,g)=>Array.from({length:n},(_,r)=>
    ((-1)**(pc(g)+(r&1)+e))*M(C^r,g,1-e,k)));
  let s2=0;
  for(let r=0;r<n;r++)for(let s=0;s<n;s++){
   let ab=0,g=0;
   for(let j=0;j<n;j++){ab+=A[r][j]*B[j][s];g+=A[r][j]*A[s][j];}
   if(ab!==Number(r===s))throw Error([k,e,r,s,ab]);
   s2+=g*g;checked++;
  }
  if(s2!==Q)throw Error("Gram moment");
 }
 [P,Q]=[Q,7*Q-2*P];
}
if(checked!==174760)throw Error("count");
```
