# A shared middle gives a fast cap and an exact matrix product

[Atlas: joint height versus independent lifts](https://github.com/eliottcassidy2000/abstract-structures/blob/b3ed2da47bea70df8d6dd243576c5e247bf0e2cb/abstract-concepts/mixed-witt-return-ambiguity-and-joint-height.md) · [Actual shared-middle screen](https://github.com/eliottcassidy2000/math/blob/2eb90ac74c7a161cd93e5e16fa8fa350326448ad/research/gilbreath_shared_middle_two_fold_centered_screen.md).

Consider candidate sets X,Y,Z of three input heights. At a **single** two-fold footprint the right quantity is
`D(x,y,z) = ||x−y|−|z−y|| = min(|x−z|, |2y−x−z|)`.
The identity follows by checking whether y is inside the interval between x and z. The middle height must be the same on the two arms.

## Without intermediate membership checks: two middle probes suffice for the maximum

Fix x,z. Since |2y−x−z| attains its maximum over Y at an endpoint and min with the fixed cap |x−z| is monotone, maximize only at y=min Y and max Y. At a fixed y, define F_A(y)=max distance to A (one of its endpoints) and N_A(y)=nearest distance to A. The exact cap is
`max_(y∈{min Y,max Y}) max(F_X(y)−N_Z(y), F_Z(y)−N_X(y))`.
After sorting the two outer sets, this takes four nearest-neighbor queries; the middle holes cannot affect the cap. They still matter for the support: X={0}, Z={4}, Y={0,4} gives only 4, whereas adding y=2 also gives 0. And intermediate membership filters can forbid endpoint realizations; the displayed cap remains a safe upper bound then, not necessarily exact. At the actual 83–107 fixture X={1}, Y={1,3}, Z={0}, even the unfiltered shared-middle cap is exactly 1.

## With intermediate filters: one Boolean matrix product

Write P(y,l)=1 if a permitted x gives l=|x−y| and l is accepted by the left filter; Q(y,r)=1 for the right analog. Then the **exact** locally compatible pair table is the Boolean product PᵀQ, and the admissible final heights are its occupied diagonals(r−l), folded by absolute value and intersected with the final height filter. This is a literal matrix action on a **marked shared input**. A naive outer product of pooled left and right supports forgets y and can invent differences. Ordinary nonnegative integer multiplication also works; subtraction or mod-two multiplication does not in general (multiple common middle witnesses can cancel mod two). For height cap H, forming the two matrices and reading their product diagonals cost O(H²); the one product gives an O(H^ω) arithmetic bound for the exact local update instead of O(H³) enumeration.

A practical bitset variant fixes y, sets a mask for all allowed right heights r and its reversal about H, and for each allowed l ORs the original mask shifted right by l and its reversal shifted right by H−l. The two shifts output r−l for r≥l and l−r for r≤l. This uses at most O(H²) word-vector shifts rather than enumerating all triples. Neither representation imposes global consistency among *different* footprints.

## Replay

10,000 deterministic small triples of sets checked the exact unfiltered maximum and the exact bitset support against explicit triples, alternating whether intermediate filters were active. These are checks of local calculations, not an infinite prime statement.

```js
function cap(X,Y,Z){
 let max=0;
 for(const y of [Y[0],Y.at(-1)]){
  const far=A=>Math.max(Math.abs(y-A[0]),Math.abs(y-A.at(-1)));
  const near=A=>Math.min(...A.map(x=>Math.abs(x-y)));
  max=Math.max(max,far(X)-near(Z),far(Z)-near(X));
 }
 return max;
}
function support(X,Y,Z,H,L=null,R=null){
 let out=0n;
 for(const y of Y){let v=0n,w=0n;
  for(const z of Z){const b=Math.abs(z-y);if(R&&!R.has(b))continue;v|=1n<<BigInt(b);w|=1n<<BigInt(H-b);}
  for(const x of X){let a=Math.abs(x-y);if(!L||L.has(a))out|=(v>>BigInt(a))|(w>>BigInt(H-a));}
 }
 return out;
}
let s=757;
const R=n=>(s=(Math.imul(s,1664525)+1013904223)>>>8)%n;
for(let i=0;i<10000;i++){
 let A=Array.from({length:5},()=>new Set(Array.from({length:1+R(10)},()=>R(17))));
 let [X,Y,Z]=A.slice(0,3).map(x=>[...x].sort((a,b)=>a-b)),L=i%2?A[3]:null,Q=i%2?A[4]:null;
 let m=0,z=0n;
 for(const x of X)for(const y of Y)for(const r of Z){
   let l=Math.abs(x-y),h=Math.abs(r-y),d=Math.abs(l-h);
   m=Math.max(m,d);
   if((!L||L.has(l))&&(!Q||Q.has(h)))z|=1n<<BigInt(d);
 }
 if(cap(X,Y,Z)!==m||z!==support(X,Y,Z,16,L,Q))throw Error(i);
}
```
