# Coherent refinement of the spherical memory, and the midpoint obstruction

Read against Griff Gurwell’s [Golden Geodesic preprint shared in Slack](https://maithindustries.slack.com/files/U0CQYJ5AA2Z/F0CTSTTMV5J/golden_geodesic_spherical_computer_integrated.pdf), particularly sections 2, 6 and 7. The paper gives a fivefold-equivariant bridge write on the fine mesh at frequency 120. A different question is whether *every* intermediate geodesic subdivision can keep its entire binary cycle state when more detail is introduced. The [archive’s fivefold boundary work](https://github.com/eliottcassidy2000/math/blob/b6f5132fef41f37535a65d4ff2c69369eccf72f8/05-knowledge/results/fivefold_boundary_20261018g.md) and [Petersen suppression work](https://github.com/eliottcassidy2000/math/blob/31b2eb1caf1e510da80d2477b06b557cd2888118/05-knowledge/results/petersen_frieze_345_20261206/README.md) suggest retaining seam incidence, not just coarse counts.

Let Q_f be the antipodal quotient of the usual class-I frequency-f icosahedral subdivision. The subdivision chain map S from Q_f to Q_(kf) replaces each cell by all its small cells, over F₂. A reverse map P is called carried if each fine simplex maps into the smallest old simplex that contains it. A carried reverse is local on old faces and respects marked seams.

**Refinement theorem.** If k is odd, there is a carried augmented chain retraction PS=id, equivariant under every symmetry of the triangulation inherited from the icosahedron. For every k, there is one equivariant under the paper’s fivefold rotation. Conversely, if k is even, no carried augmented retraction can commute with a symmetry that swaps the endpoints of an old edge while preserving the edge. In particular the full icosahedral symmetry with antipodes retained is unavailable for even k.

## A local rule, and where symmetry breaks

For odd k, label a fine vertex by its integer barycentric coordinates in its smallest old carrier. On an old edge choose the larger-coordinate endpoint; there is no tie. In an old face choose the unique coordinate maximum, the unique *unpaired* vertex when exactly two maxima tie, or the sum of all three vertices when all tie. Every output has odd augmentation. This respects every permutation of the carrier vertices. For each fine edge, add the two endpoint outputs: the result is zero or a pair of old vertices, so choose zero or the edge between them. For a fine triangle, the mapped boundary is zero or its old triangle’s boundary, so choose zero or that old triangle. These rules commute with boundaries and with symmetries. On old vertices PS=id, and then on old edges and faces because each indicated carrier has no nonzero top-dimensional cycle. This also works on the sphere before passing to antipodal orbits.

For even k the midpoint of a swapped old edge is fixed. Its P-image would be a chain supported on its two exchanged endpoints. Any invariant such chain has augmentation zero, contradiction. The base sphere has that half-turn. On finer levels the full symmetry including antipodes also contains the reflection across the median of a parent face; it swaps the endpoints with barycentric triples (1,0,f−1) and (0,1,f−1), which form an old edge.

For the fivefold retraction at **every** k, first choose any carried augmented retraction on the quotient by breaking ties consistently and extending over edges and faces by the same boundary rule. Average the five conjugates under the rotation. Over F₂, five copies of the identity add to the identity, so PS=id survives, as do carriage and augmentation. A deterministic hierarchy takes products of these one-step maps: reverse across levels is exact composition, with no claim that direct one-step rounding at the product frequency is the identical map.

## What recurses

The chain maps are inverse on homology: on every coarse face the fine carrier is a triangulated disk (with the corresponding interval or point on seams), so SP and the identity are chain homotopic by filling their differences within carriers. In particular the sheet-change bit on Q_f and Q_(kf) agrees under S and P.

On binary cycle states the splitting is exact:
```
Z₁(Q_(kf)) = S Z₁(Q_f) ⊕ ker(P|Z₁).
dim ker(P|Z₁) = 10 f²(k²−1).
```
The new degrees of freedom can be refreshed inside old faces. Indeed any cycle z in the kernel is a boundary ∂b. Replace b by b−SPb; its boundary remains z, because ∂Pb=Pz=0. Now b lies in ker P on face chains. That kernel splits by old face, with inactive fine faces as singleton generators and pairs of active fine faces as the even-parity generators. Their boundaries are independent of the old register in the sense of the displayed direct sum. This is a concrete recursion: lift the old state, choose fresh detail from the kernel, and recover the old cycle by P. It does not assert the paper’s privacy threshold for this different refresh rule, or that the minimum physical read or write costs follow from the splitting.

## Replay

The local odd-factor rule and PS=id were verified for all odd k≤51, covering 23,426 fine triangles and all permutations of each parent barycentric chart.
```js
const verify=()=>{
 const pp=(v,k)=>{const mx=Math.max(...v),s=v.map((x,i)=>x===mx?i:-1).filter(i=>i>=0);
  if(s.length===1)return 1<<s[0];if(s.length===2)return 7^(1<<s[0])^(1<<s[1]);return 7;};
 const ep=(u,v,k)=>{const d=pp(u,k)^pp(v,k);if(d===0)return 0;if(![3,5,6].includes(d))throw Error('edge mark');return 1<<[3,5,6].indexOf(d);};
 const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],push=(x,p)=>p.reduce((a,j,i)=>a+((x>>j&1)<<i),0);
 let checked=0;
 for(let k=1;k<=51;k+=2){
  const v=(i,j)=>[i,j,k-i-j],coarse=[3,5,6];let face=0,bd=[0,0,0];
  function tri(a,b,c){let e=ep(a,b,k)^ep(b,c,k)^ep(c,a,k);if(e!==0&&e!==7)throw Error('face');face^=+(e===7);checked++;}
  for(let i=0;i<=k;i++)for(let j=0;j<=k-i;j++){
    const a=v(i,j);
    for(const p of perm){if(pp(p.map(t=>a[t]),k)!==push(pp(a,k),p))throw Error('equiv');}
    if(i+j<k)tri(a,v(i+1,j),v(i,j+1));
    if(i+j+1<k)tri(v(i+1,j),v(i,j+1),v(i+1,j+1));
  }
  for(let j=0;j<k;j++){
   bd[0]^=ep(v(j,k-j),v(j+1,k-j-1),k);
   bd[1]^=ep(v(j,0),v(j+1,0),k);
   bd[2]^=ep(v(0,j),v(0,j+1),k);
  }
  if(String(bd)!=='1,2,4'||face!==1)throw Error('retraction');
 }
 return checked;
};
if(verify()!==23426)throw Error("subdivision replay");
```
