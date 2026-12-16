# The exterior sign Gram forces every clean cross sign

This is conditional on a balanced marked compression of a hypothetical Moore(57,2), in the setup of the [4-by-3,5,7 exclusions](https://github.com/eliottcassidy2000/math/blob/39265a1f19785dcbf134b04a4ce88691aa7af1ac/research/fermat-moore57-four-shore-odd-carry-sylvester-veto.md) and the [4-by-9 leakage lift](https://github.com/eliottcassidy2000/math/blob/03f6d4733cf9854f488974664e2c05e052ef4873/research/moore57-four-by-nine-mod343-leakage-lift-exclusion.md). It eliminates enumeration of clean **cross** signs in a connected bipartite mixed component, not enumeration of the same-shore matrices or the actual mixed numerators.

## The exterior gives a rectangle checksum modulo four

Let the scaled internal matrix have blocks 7S,Y,Yᵀ,7T, with S,T the clean sign matrices on the two shores. Let V be the unscaled rectangle from the component to its exterior. Its entries are all ±1, because the mixed support is a component. The exterior Gram VVᵀ contributes minus the cross block of A+A²: no cross pair has a common mixed target, so its leakage is zero. Consequently
```
(VVᵀ)_cross = −(Y+SY+YT)/7.
```
All these entries have the same parity, namely the exterior cardinality mod 2. Their alternating sum on any 2-by-2 rectangle is a dot product of two differences of sign rows and is therefore 0 mod 4. Both statements include an empty exterior, with zero Gram.

Write S=J−I+2S' and T=J−I+2T'; let d_i,e_j be the parities of the numbers of negative off-diagonal entries in the respective rows. First reduce the equation mod 2. The double difference of the terms JY+YJ vanishes, so the parity array of Y must be additive: Y_ij=p_i+q_j mod 2. This can be tested before filling anything, since a clean entry has odd parity whatever its sign.

Next reduce mod 4. Using the additive parity in S'Y and YT', the only potentially nonadditive contributions of their doubled terms are 2d_i q_j and 2p_i e_j. Thus the corrected array
```
Y_ij − 2(d_i q_j + p_i e_j)   mod 4
```
has zero double difference: it is R_i+C_j over Z/4. Assign one row potential zero and propagate through the known mixed entries on a spanning tree. Cycles check consistency; connectedness determines every potential up to the irrelevant shift. At an unmarked cross position, the resulting odd residue determines the clean sign uniquely, since −7≡1 and +7≡3. This works for arbitrary bipartite mixed-component size and either carry branch. It is a necessary reconstruction, not a sufficient Moore extension; the integer transport and mod-343 tests still matter.

## Finite replay on the independent 4×7 bank

The published Sylvester kernel has just one normalized sign pair. Its 24 zero-carry and 42 nonzero-carry mixed rectangles previously generated 3,072 and 5,376 clean fills, with 240 and 420 passing the pair route. The mod-four rule leaves just **12 and 18** fills respectively before that route, and **zero** after it. Thus on this already excluded support one no longer needs a mod-101 or mod-103 Gram test. The new utility is the no-branch clean fill rule for larger supports such as 4×11.

```js

function force(Y,S,T,marked){
 const m=Y.length,n=Y[0].length,mod=x=>x&3;
 // Clean entries have parity one regardless of sign.
 const U=Y.map((r,i)=>r.map((v,j)=>marked[i][j]?(v&1):1));
 const p=U.map(r=>r[0]),q=U[0].map(v=>(v-U[0][0])&1);
 if(U.some((r,i)=>r.some((v,j)=>v!==(p[i]^q[j]))))return null;
 const d=S.map(r=>r.filter(v=>v===-1).length&1),e=T.map(r=>r.filter(v=>v===-1).length&1);
 const off=(i,j)=>2*(d[i]*q[j]+p[i]*e[j]);
 const R=Array(m).fill(null),C=Array(n).fill(null);R[0]=0;
 let change=true;while(change){change=false;for(let i=0;i<m;i++)for(let j=0;j<n;j++)if(marked[i][j]){
  const v=mod(Y[i][j]-off(i,j));
  if(R[i]!==null&&C[j]!==null){if(mod(R[i]+C[j])!==v)return null;}
  else if(R[i]!==null){C[j]=mod(v-R[i]);change=true;}
  else if(C[j]!==null){R[i]=mod(v-C[j]);change=true;}
 }}
 if(R.includes(null)||C.includes(null))throw Error("connected support required");
 const out=Y.map(r=>r.slice());
 for(let i=0;i<m;i++)for(let j=0;j<n;j++)if(!marked[i][j]){
  const x=mod(R[i]+C[j]+off(i,j));if(!(x&1))return null;out[i][j]=x===1?-7:7;
 }
 return out;
}
const a=4,b=7,mask=261895;
const E=[[0,0],[0,1],...Array.from({length:5},(_,j)=>[1,j+2]),...Array.from({length:7},(_,j)=>[2,j]),...Array.from({length:7},(_,j)=>[3,j])];
const marked=Array.from({length:a},(_,i)=>Array.from({length:b},(_,j)=>E.some(([k,l])=>i===k&&j===l)));
let bit=0;function make(n){const D=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)D[i][j]=D[j][i]=i===0||(mask>>bit++&1)?1:-1;return D;}
const S=make(a),T=make(b),m=x=>(x%7+7)%7;
const memo=[];
for(const carry of [0,1]){
 let pre=0,post=0,kept=0;
 for(let s=0;s<7;s++)for(let t=0;t<7;t++){
  let x=[-s-5*t,-6*s-2*t,...Array(5).fill(-4*s-6*t),-6*s,-s,...Array(5).fill(-s-6*t),-s,s,...Array(4).fill(-6*t),t].map(m);
  if(!(carry?x.slice(0,7):x).every(Boolean))continue;
  kept++;const Y=Array.from({length:a},()=>Array(b).fill(0));
  E.forEach(([i,j],k)=>{const z=x[k];Y[i][j]=(z&1)===(k<7||!carry?1:0)?z:z-7;});
  const y=force(Y,S,T,marked);if(!y)continue;
  pre++;
  const route=y[0].reduce((r,v,j)=>r+v*y[1][j]/7,0);
  if(!m(route))post++;
 }
 memo.push([kept,pre,post].join("/"));
}
if(memo.join()!=="24/12/0,42/18/0")throw Error(memo);
```

## Three archive connections

- [Thirteen-sheet Lonely Runner edge cover](https://github.com/eliottcassidy2000/math/blob/faf8aed29e8de51b354d1103d62f477d9edffea6/01-canon/theorems/THM-792-sporadic-even-max-collar-clock-and-edge-cover.md): top-flank owners are retained as named edges; here cycle consistency likewise needs edge labels, not a cardinality bound.
- [Euler-product deletion budget](https://github.com/eliottcassidy2000/math/blob/faf8aed29e8de51b354d1103d62f477d9edffea6/05-knowledge/results/erdos50_large_prime_tail_product_budget_20261210.md): the stripped prefix retains the same target, instead of choosing a new target after removing factors. Here subtract the known same-shore terms while holding the exterior Gram fixed.
- [Pisano clock decomposition in the three-sixties note](https://github.com/eliottcassidy2000/math/blob/faf8aed29e8de51b354d1103d62f477d9edffea6/07-reflections/the-three-sixties-and-the-erdos-592-dictionary-boxeph-S156.md): the mod-2/mod-5 period is a literal lcm via CRT; here the mod-four sign and mod-seven route are different checkpoints on the same integer fill, not alternative ways to choose it. The other historical analogies in that note are not used.
