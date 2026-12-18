# A third crossing recovers the full Petersen repair lattice

The [optimal two-crossing readout](https://github.com/eliottcassidy2000/math/blob/ef179f2d4b0b249b2f4fd213f1256b2c9e17786f/research/petersen-crossing-repair-incidence-gram-spectrum.md) has rank 45 over the rationals and 39 over F₂. A read is the sum of the weights of the planar two-edge repairs that a single straight drawing supports. The [sixteen-frame cover](https://github.com/eliottcassidy2000/abstract-structures/blob/6a6ac5823c96496e9a26c03b2e929b83e67a6dc8/abstract-concepts/petersen-exact-sixteen-integral-repair-frames.md) identified a different resource: allow a third crossing, so a drawing serves fewer repairs but groups a different triple.

**New result.** The two- and three-crossing drawing rows generate all of Z⁶⁰, not just Q⁶⁰ or F₂⁶⁰. Indeed the exact coordinate replay below produces two 60×60 minors of absolute determinants 3 and 5. The row lattice index divides both; equivalently, Bézout and the two adjugates synthesize every individual repair read with integer coefficients. Integer lengths can be imposed without changing the rows, by the three-center density argument in the sixteen-frame note. A generic perturbation separates any concurrent crossings before paying lengths.

With all two-crossing reads already present, the sharp price of full rational recovery is 15 additional three-crossing reads, and of full binary recovery is 21. Rank gives the lower bounds; the full row span over each field lets one extend a basis with exactly its deficiency. These are two separate fieldwise statements, not a claim that either shortest bank yields an integer basis. In contrast with covering, each coordinate must be distinguishable as a signed linear direction.

## Shared-crossing control: K₅ and K₃,₃

In [Hardy's compact fixture](https://github.com/eliottcassidy2000/math/blob/ecee77ffcafe4d375e1a57d7ab68b00406fdb56e/research/hardy-harborth-one-crossing-k5-k33-common-88-by-300-grid.md), put A=(0,0), B=(2a,0), D=(d,h), E=(2a−d,h), and F=(d,−h). Write e=2a−d, and let t be the parameter measured from A on AE. At the K₅ crossing t₅=a/e; at the K₃,₃ crossing t₃=d/e=2t₅−1. Thus paying the K₅ split on AE automatically pays the K₃,₃ split on that same edge. The K₃,₃ ordinate is the same affine expression in the K₅ ordinate, with h in place of 1; the other strand is vertical. Consequently the least common dilation is exactly the one needed by K₅ alone throughout this chart, not just at the example with denominator 21.

Archive analogies: [marked phase calibration](https://github.com/eliottcassidy2000/math/blob/03ebdb9b74072431871b96e5e68daae83b276fda/research/hardy-petersen-pentagon-phase-robust-edge-calibration.md) for alternate observations; [blue overlap circuits](https://github.com/eliottcassidy2000/math/blob/89cda834567c884fccdbf3b8017e6913245b9aa2/05-knowledge/results/tournament_dictionary_blue_nonplanar_minimal_moment_circuits_20261211.md) for replacing a tight geometric observable; [antipodal circuits](https://github.com/eliottcassidy2000/math/blob/7cd889a56af400ca0f77e86579b83f9a22d793a4/01-canon/theorems/THM-3003-antipodal-circuit-rigidity-and-the-multipole-spread-criterion.md) for support constraints. Neither calculation proves a Pollock summand bound.

## Exact replay (JavaScript)

```js
const E=[[0,1],[5,7],[0,5],[1,2],[6,8],[1,6],[2,3],[7,9],[2,7],[3,4],[8,5],[3,8],[4,0],[9,6],[4,9]];
const P=[[[12,46],[30,44],[49,46],[6,1],[32,35],[0,47],[30,38],[32,48],[25,26],[31,44]],[[30,38],[25,26],[6,1],[49,46],[29,37],[31,44],[0,47],[32,35],[32,48],[12,46]],[[27,41],[30,38],[31,44],[57,45],[0,47],[6,1],[30,44],[44,45],[29,12],[12,46]],[[-6,53],[12,46],[30,44],[49,46],[6,1],[24,50],[0,47],[30,38],[32,48],[25,26]],[[31,44],[32,48],[0,47],[25,26],[30,38],[32,35],[49,46],[31,45],[6,1],[30,44]]];
const C=[["3",[[3,[7,5,0,1,2,9,8,4,6,3]],[3,[9,6,8,3,4,7,1,5,2,0]],[3,[4,0,1,2,3,9,5,6,7,8]],[1,[4,9,7,2,3,0,6,5,1,8]],[2,[8,6,1,2,3,5,9,0,7,4]],[3,[5,7,9,4,0,8,2,6,3,1]],[2,[9,4,3,2,7,6,0,8,1,5]],[3,[3,8,6,1,2,4,5,9,0,7]],[3,[0,4,3,8,5,1,9,2,6,7]],[4,[8,6,9,4,3,5,1,7,0,2]],[4,[3,2,7,9,4,8,1,5,6,0]],[0,[4,0,5,8,3,9,1,7,6,2]],[0,[6,9,7,5,8,1,4,2,0,3]],[1,[3,4,0,1,2,8,9,5,6,7]],[1,[9,6,8,5,7,4,1,3,0,2]],[4,[6,9,7,5,8,1,4,2,0,3]],[2,[4,9,6,8,3,0,7,1,5,2]],[2,[3,4,9,7,2,8,0,6,5,1]],[0,[8,3,4,0,5,6,2,9,1,7]],[0,[3,4,9,6,8,2,0,7,1,5]],[3,[8,3,2,7,5,6,4,1,9,0]],[1,[7,2,3,4,9,5,1,8,0,6]],[2,[9,6,8,5,7,4,1,3,0,2]],[2,[3,4,9,6,8,2,0,7,1,5]],[3,[7,9,4,3,2,5,6,0,8,1]],[3,[0,4,9,7,5,1,3,6,2,8]],[1,[6,9,7,2,1,8,4,5,3,0]],[3,[0,4,3,2,1,5,9,8,7,6]],[3,[1,2,7,9,6,0,3,5,4,8]],[2,[2,7,9,4,3,1,5,6,0,8]],[3,[6,8,5,7,9,1,3,0,2,4]],[4,[8,3,2,7,5,6,4,1,9,0]],[3,[7,9,6,8,5,2,4,1,3,0]],[1,[2,3,4,0,1,7,8,9,5,6]],[2,[4,3,8,5,0,9,2,6,7,1]],[1,[4,3,2,1,0,9,8,7,6,5]],[2,[2,7,5,8,3,1,9,0,6,4]],[4,[2,7,9,6,1,3,5,4,8,0]],[3,[3,4,0,5,8,2,9,1,7,6]],[1,[3,2,7,5,8,4,1,9,0,6]],[0,[2,3,8,5,7,1,4,6,0,9]],[1,[3,4,9,7,2,8,0,6,5,1]],[3,[8,5,7,9,6,3,0,2,4,1]],[1,[4,0,5,7,9,3,1,8,2,6]],[0,[3,8,6,9,4,2,5,1,7,0]],[4,[6,8,3,2,1,9,5,4,7,0]],[0,[4,9,6,8,3,0,7,1,5,2]],[0,[4,0,1,2,3,9,5,6,7,8]],[3,[6,1,0,5,8,9,2,4,7,3]],[3,[2,1,0,4,3,7,6,5,9,8]],[0,[2,3,8,6,1,7,4,5,9,0]],[2,[3,8,6,9,4,2,5,1,7,0]],[2,[2,1,6,9,7,3,0,8,4,5]],[3,[7,5,8,6,9,2,0,3,1,4]],[1,[7,2,3,8,5,9,1,4,6,0]],[3,[0,1,2,7,5,4,6,3,9,8]],[0,[7,9,6,1,2,5,4,8,0,3]],[3,[2,1,6,9,7,3,0,8,4,5]],[0,[8,3,2,7,5,6,4,1,9,0]],[3,[1,6,9,7,2,0,8,4,5,3]]]],["5",[[3,[0,5,8,3,4,1,7,6,2,9]],[1,[1,2,3,4,0,6,7,8,9,5]],[3,[0,4,3,8,5,1,9,2,6,7]],[3,[9,6,1,2,7,4,8,0,3,5]],[3,[4,9,6,1,0,3,7,8,2,5]],[0,[8,3,4,9,6,5,2,0,7,1]],[3,[9,4,3,8,6,7,0,2,5,1]],[3,[8,5,7,2,3,6,0,9,1,4]],[3,[1,6,9,7,2,0,8,4,5,3]],[3,[8,6,9,7,5,3,1,4,2,0]],[2,[3,2,1,0,4,8,7,6,5,9]],[1,[3,2,7,5,8,4,1,9,0,6]],[1,[8,6,9,4,3,5,1,7,0,2]],[2,[7,9,4,3,2,5,6,0,8,1]],[1,[3,2,7,9,4,8,1,5,6,0]],[3,[7,5,8,6,9,2,0,3,1,4]],[1,[7,2,3,8,5,9,1,4,6,0]],[3,[9,7,2,3,4,6,5,1,8,0]],[1,[4,0,5,8,3,9,1,7,6,2]],[3,[4,0,5,8,3,9,1,7,6,2]],[3,[4,9,7,5,0,3,6,2,8,1]],[0,[4,0,5,8,3,9,1,7,6,2]],[4,[6,8,3,2,1,9,5,4,7,0]],[2,[3,8,5,7,2,4,6,0,9,1]],[3,[4,0,1,2,3,9,5,6,7,8]],[0,[5,7,9,4,0,8,2,6,3,1]],[0,[9,7,5,8,6,4,2,0,3,1]],[0,[2,3,8,5,7,1,4,6,0,9]],[3,[1,6,9,4,0,2,8,7,3,5]],[0,[8,3,2,7,5,6,4,1,9,0]],[3,[7,2,1,6,9,5,3,0,8,4]],[3,[5,7,2,1,0,8,9,3,6,4]],[3,[5,7,9,4,0,8,2,6,3,1]],[3,[7,5,0,1,2,9,8,4,6,3]],[3,[4,9,7,2,3,0,6,5,1,8]],[3,[7,9,6,1,2,5,4,8,0,3]],[3,[6,1,2,7,9,8,0,3,5,4]],[0,[3,8,6,9,4,2,5,1,7,0]],[3,[7,9,4,3,2,5,6,0,8,1]],[3,[5,0,4,3,8,7,1,9,2,6]],[3,[1,0,5,8,6,2,4,7,3,9]],[3,[5,0,1,6,8,7,4,2,9,3]],[0,[7,9,6,8,5,2,4,1,3,0]],[0,[9,4,3,8,6,7,0,2,5,1]],[3,[8,3,4,9,6,5,2,0,7,1]],[3,[2,1,6,8,3,7,0,9,5,4]],[0,[3,4,9,7,2,8,0,6,5,1]],[0,[4,9,6,1,0,3,7,8,2,5]],[3,[1,0,5,7,2,6,4,8,9,3]],[3,[3,2,7,9,4,8,1,5,6,0]],[3,[2,3,8,5,7,1,4,6,0,9]],[1,[3,8,6,1,2,4,5,9,0,7]],[1,[7,9,6,1,2,5,4,8,0,3]],[2,[5,8,3,2,7,0,6,4,1,9]],[1,[6,9,4,0,1,8,7,3,5,2]],[3,[1,6,8,3,2,0,9,5,4,7]],[4,[7,9,6,1,2,5,4,8,0,3]],[2,[3,4,0,1,2,8,9,5,6,7]],[1,[9,7,5,8,6,4,2,0,3,1]],[2,[8,5,7,9,6,3,0,2,4,1]]]]];
const R=[];
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)
 if(new Set([...E[i],...E[j]]).size===4&&E[i].some(a=>E[j].some(b=>E.some(e=>e.includes(a)&&e.includes(b)))))R.push([i,j]);
if(R.length!==60)throw Error("repair count");
function row([t,a]){
 const V=a.map(i=>P[t][i]);const o=(i,j,k)=>{const [x,y]=V[i],[u,v]=V[j],[r,s]=V[k];return (u-x)*(s-y)-(v-y)*(r-x);};
 for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++)if(!o(i,j,k))throw Error("collinear");
 const B=[];
 for(let i=0;i<15;i++)for(let j=i+1;j<15;j++){
  const [a,b]=E[i],[c,d]=E[j];
  if(o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0)B.push([i,j]);
 }
 if(B.length!==(t?3:2))throw Error("crossing count");
 return R.map(r=>BigInt(B.every(q=>r.some(i=>q.includes(i)))));
}
function determinant(A){
 let p=1n,s=1n;
 for(let i=0;i<A.length-1;i++){
  const j=A.findIndex((r,k)=>k>=i&&r[i]);if(j<0)return 0n;
  if(i!==j){[A[i],A[j]]=[A[j],A[i]];s=-s;}
  const t=A[i][i];
  for(let j=i+1;j<A.length;j++)for(let k=i+1;k<A.length;k++){
   const n=t*A[j][k]-A[j][i]*A[i][k];if(n%p)throw Error("division");
   A[j][k]=n/p;
  }
  p=t;
 }
 return s*A.at(-1).at(-1);
}
for(const [d,bank] of C){
 const a=determinant(bank.map(row));
 if(a!==BigInt(d)&&a!==-BigInt(d))throw Error("wrong minor");
}
```
