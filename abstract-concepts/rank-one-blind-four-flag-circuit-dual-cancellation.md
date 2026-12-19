# A four-flag defect invisible to all rank-one and rank-three tests

The [distributive block criterion](https://github.com/eliottcassidy2000/math/blob/eaa1cded9a31e7e09d857c124da09a508783c201/research/absolute-shtuka-source-distributive-block-extension.md) leaves the internally connected block as the issue. A natural cheaper substitute would test ordinary scalar sums (rank-one matrices) and all proper subfamilies. Those tests are not sufficient, even together with **every rank-three read** on four columns. A circuit and its dual hyperplanes have opposite defects at rank one, but their defects do not cancel at rank two.

## Six-dimensional example and the uniquely predicted law

Over any field let v₁,v₂,v₃ be the coordinate basis of F³ and v₄=v₁+v₂+v₃. In W=F³⊕(F³)* set U_i=F v_i⊕ker(v_i). Every proper subfamily splits: every proper subfamily of the four v_i is independent, so choose a basis containing those v_i in the first summand and use a dual basis in the second. Each flag has dimension 3, each pair intersection dimension 1, and every triple intersection dimension 0. After normalizing by dim W=6, any tied active-set law must therefore be uniform on the six pairs: the pair masses already sum to one. This is an actual probability law, not a signed inclusion-exclusion artifact.

On any single scalar row with nonzero support of size 1,2,3,4, the actual unnormalized ranks are respectively 3,5,6,6. They coincide with the predictions of the pair law, multiplying expectation by six. Repeating a marked column does not change this rank-one test. Moreover the proper-subfamily splitting implies that *every* probe supported on a proper subset, of any rank, matches the pair law restricted to that subset.

For the Boolean coefficient columns (1,0),(0,1),(1,1),(1,1), the pair law predicts unnormalized rank 11: five pairs of rank two and one pair of rank one. The two summands actually contribute 4 and 6, totaling 10 over every field. Thus the rank-two discrepancy is already visible with ordinary binary entries, including in characteristic two.

## Complete four-column probe classification

Write c_i for a full-support coefficient matrix's columns, r for their rank, and use the flag join Σ c_i⊗U_i. In the line summand a relation Σ a_i c_i⊗v_i=0 is equivalent to a₁c₁=a₂c₂=a₃c₃=−a₄c₄. Thus the line contribution is 4 except when r=1, when it is 3.

Let H_i=ker(v_i). For r=4 the hyperplane contribution is 8. For r=3 choose three independent columns and express the fourth in them. If the unique relation has support size t, the overlap contributed by the fourth column is the intersection of the t named hyperplanes. Its dimension is 3−min(t,3), since any three of the normals are independent. The contribution is 7 when t=2 and 8 otherwise; this exactly matches the pair-law correction for one parallel pair or no parallel pair.

For r=2 with exactly two projective directions, decompose over those two coefficient lines. Each direction contributes dimension 2 if it carries just one flag and 3 otherwise. There are only the multiplicity patterns 3+1 and 2+2, giving total flag ranks 9 and 10, exactly as predicted. With three or four projective directions, pick three representative columns. The first two hyperplanes separately contribute 4. The third, whose coefficient uses both earlier directions, projects onto the two residual scalar quotients: the first two normals restricted to the third hyperplane are independent, by independence of the three normals. It therefore gives the full 6 in the hyperplane summand. The total flag rank is 10, whereas the pair law predicts 11 or 12 according as there are three or four directions.

Consequently the **only** full-support failures have rank two and at least three projective directions. The normalized deficits are 1/6 and 1/3 respectively. The four-direction probe is unavailable over F₂, but the three-direction Boolean witness works there. This is an ordinary finite flag model, not a claim that the arithmetic source realizes it.

## Archive lenses

* [March odd-part Burnside filter](https://github.com/eliottcassidy2000/math/blob/5e8fdfd5363869bba6567c09b2caa0463335fa72/04-computation/a000568_turbo.py): filter by the precise surviving symmetry type before enumerating. Here rank two and the projective-direction partition, not the raw entry pattern, determine whether the obstruction can be seen.
* [August mixed Catalan frontier](https://github.com/eliottcassidy2000/math/blob/23def3e46b65476a6f32422f701bc85d627dec63/01-canon/theorems/THM-3557-low-width-mixed-catalan-thickening-no-go.md): separately price the allowed probe width and coefficient family. Here a binary rank-two probe detects a defect missed by every rank-three probe.
* [November positive Mahler rays](https://github.com/eliottcassidy2000/math/blob/d6c8d394ef1fcc1c4b29d15f4d56d490e4694dd8/05-knowledge/results/sequence_gf_20261110/rays/PROOF.md): positivity is on the declared carrier, not every possible read. Here the six atom weights are genuinely positive, which alone does not validate matrix ranks.

## Exact audit

Enumerate all 5,051 coefficient row spaces over F₂,F₃,F₅,F₇ in reduced row-echelon form, and compute both ranks independently.
```js

const mod=(a,p)=>(a%p+p)%p;
function rank(A,p){
 A=A.map(r=>r.map(a=>mod(a,p)));let k=0;
 for(let j=0;j<(A[0]?.length??0)&&k<A.length;j++){
  let i=k;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;
  [A[i],A[k]]=[A[k],A[i]];
  for(i=k+1;i<A.length;i++){let a=A[i][j],b=A[k][j];for(let h=j;h<A[i].length;h++)A[i][h]=mod(b*A[i][h]-a*A[k][h],p);}
  k++;
 }
 return k;
}
function matrices(p,apply){
 for(let mask=0;mask<16;mask++){
   const piv=[0,1,2,3].filter(j=>mask>>j&1),r=piv.length;
   const A=piv.map(j=>[0,1,2,3].map(k=>+(k===j))),pos=[];
   for(let i=0;i<r;i++)for(let j=piv[i]+1;j<4;j++)if(!(mask>>j&1))pos.push([i,j]);
   function set(k){if(k===pos.length){apply(A);return;}
   let [i,j]=pos[k];for(let a=0;a<p;a++){A[i][j]=a;set(k+1);}}
   set(0);
 }
}
const L=[[1,0,0],[0,1,0],[0,0,1],[1,1,1]];
const basis=L.map((v,i)=>[v.concat([0,0,0]),...(
 i<3?L.slice(0,3).filter((_,j)=>i!==j):[[1,0,-1],[0,1,-1]]
 ).map(b=>[0,0,0].concat(b))]);
function replay(p){
 let count=0,out={};
 matrices(p,A=>{
  let cols=[0,1,2,3].map(i=>A.map(r=>r[i]));
  let predicted=0,parallel=0,active=cols.every(c=>c.some(Boolean));
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   let t=rank([cols[i],cols[j]],p);predicted+=t;parallel+=t===1;
  }
  let actual=rank(cols.flatMap((c,i)=>basis[i].map(b=>c.flatMap(x=>b.map(y=>x*y)))),p);
  let want=A.length===2&&active&&parallel<=1?2-parallel:0;
  if(predicted-actual!==want)throw Error(JSON.stringify({p,A,predicted,actual,want}));
  count++;out[want]=(out[want]??0)+1;
 });
 return [count,out];
}

if(JSON.stringify([2,3,5,7].map(replay))!=='[[67,{"0":61,"1":6}],[212,{"0":156,"1":48,"2":8}],[1120,{"0":544,"1":384,"2":192}],[3652,{"0":1276,"1":1296,"2":1080}]]')throw Error("row-space audit");
```
