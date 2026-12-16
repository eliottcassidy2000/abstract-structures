# Moore-57: the two shores of a double star must balance

**Conditional on a degree-57 diameter-two Moore graph.** For a balanced 28|28 mark on its rooted branches with all mixed exchange counts even, no nonstar tree on at most eleven vertices can be a connected component of the mixed-matching support. The last small-tree survivor of the named-route congruences is a double star with 7 and 1 leaves. It fails the exact Gram commutator. Under the same parity hypothesis, the combined commutator, carry and sibling-degree screen permits no double star on fewer than 14 branches; at 14 its only candidate has 7 and 5 leaves. These are obstructions to support components, not a Moore-57 nonexistence proof.

Use the [named route parity](https://github.com/eliottcassidy2000/math/blob/c2e73812bb507ea7e15faadbc14a67eca8dd4000/research/moore57-four-branch-mixed-path-parity-veto.md), the [two-carry law](https://github.com/eliottcassidy2000/math/blob/4e9fe245e817e5e810066aab472bf02dec2ceedb/research/moore57-balanced-matchings-two-carry-parity-gate.md), and the [double-star center-pair congruence](https://github.com/eliottcassidy2000/math/blob/1adf599e635f60ba0ea5e35b4f4d1050f804c0b7/research/moore57-no-star-forest-mixed-support.md). The neighboring [atlas projector card](https://github.com/eliottcassidy2000/abstract-structures/blob/ca51ab156e3989db12475dbac5062d6c80eb4b46/abstract-concepts/moore57-three-branch-conjugate-cancellation-floor-forty-four.md) keeps leakage modes distinct from sign letters. Here the additional marks are the two named sibling sets.

## The local leaf rule

Let A be the signed compression and G=56I−A−A² the leakage Gram. Clean correlations are ±1; mixed correlations in a tree component can all be made positive by flipping vertex sign lines. Any mixed tree component with fewer than 57 branches has connected far graph for the two-carry test **if the whole mixed graph is disconnected**, which is automatic in that situation. Tree-component mixed edges lie in no triangle. The second carry uses the hypothesis that all mixed exchange counts are even; this hypothesis is automatic if the whole mixed support is triangle-free and has connected far graph. The unconditional-in-the-mark Gram inequalities below require neither that hypothesis nor the carry.

In the even-count case the two-carry theorem makes each tree correlation equal to a/7, a in {1,3,5}. All leaf correlations in a nonstar tree component have the same absolute value, without using carry. For siblings the only nonclean route between them is via their common parent; its correlation must be ±1 since the other 55 terms sum to an odd integer. Their transported signs agree after the positive normalization. For different parents, only the two routes through those parents are nonclean, and their two magnitudes are strictly less than one. Their signed sum must be an even integer, hence zero, giving equal incident magnitudes.

For any pair with no common tree neighbor the rational correlation identity reduces, in the even-count case, to the sum of the direct mixed numerator plus the signed numerators of the one-mixed routes being zero mod 7. Enumerating these finite gates on each unlabeled tree leaves only the stated 7+1 double star among nonstars through eleven vertices. The replay constructs trees by adding a leaf and identifying rooted parenthesis forms. This is a necessary-test census, not a census of actual completions.

## Two exact diagonal equations

Let the adjacent centers be b,c with k and l positive leaves. Orient all mixed correlations positively as above; write α for the common leaf correlation, β for the center-edge correlation, γ=1−α² and η=1−β². For each pair of opposite leaves the two exceptional routes cancel. Thus every left leaf has one common clean sign u to c and every right leaf sign −u to b.

In the plane spanned by the normalized sum of left leaves and the coordinate c, the Gram block has diagonals kγ and lγ+η and off-diagonal √k h_L. Here h_L is the inner product of the common left-leaf leakage at b with the center-c leakage at b. This plane is G-invariant: the Gram block on the other side uses the right-leaf sum and b, sibling differences lie in the kernel, and all external components have disjoint mixed targets. The projection of A onto this plane has diagonal entries A_L,0 and off-diagonal √k u, where A_L is the average signed row sum inside the left sibling set. Since AG=GA and this plane reduces G, their compressed matrices commute. Likewise for the other plane. The two off-diagonal equations are
```
A_L h_L = u ((k−l)γ−η),
A_R h_R = −u ((l−k)γ−η).
```
No modular hypotheses were used. For k≥l, Cauchy gives |h_R|≤√(γη) and |A_R|≤l−1, so with x=√(η/γ)>0,
```
k−l+x² ≤ (l−1)x,   hence  k−l ≤ (l−1)²/4.
```
In particular a one-leaf shore is impossible, eliminating the last small-tree candidate under the carry hypothesis. It is also impossible for a spanning double star, independently of any far graph hypothesis.

## The integer refinement (even-count case)

Let α=a/7 and β=t/7, a,t in {1,3,5}. The center-pair condition is t+(k−l)au=0 mod 7. For a left leaf, compare it with b: the nonclean terms are the direct α, one α for each clean sibling sign with that sign, and βu. Combining with the center-pair condition gives 2r≡l mod 7 for its number r of negative sibling signs. The right side gives 2r'≡k. The *sum* of those degrees on each side is even, since each is a degree sum of a simple undirected graph. The left signed average equals k−1−2(sum of its negative degrees)/k; similarly for the right.

For the pair left leaf and c, one two-mixed route has correlation αβ+h_L, the l one-mixed routes have signed total αq with q≡l mod 2, and the other 55−l clean terms sum to an integer of that parity. Thus 49h_L≡7−at mod 14 (α has odd numerator). Likewise for h_R. Now apply the two equations with integer numerators and Cauchy. Through all nonspanning component sizes there are 78 ordered size pairs k≥l that survive these necessary gates; the sole pair k+l<15 is (7,5), with (a,t,u)=(1,5,+1). This does not assert actual realizability of that remaining component.

## Replay

```js
function type(N){const f=(x,p)=>'('+N[x].filter(v=>v!==p).map(v=>f(v,x)).sort().join('')+')';return N.map((_,i)=>f(i,-1)).sort()[0];}
function screen(N){
 const n=N.length, edges=[],cleans=[], tests=[], leaf=[], eid=Array.from({length:n},()=>Array(n).fill(-1)),cid=Array.from({length:n},()=>Array(n).fill(-1));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  if(N[a].includes(b)){eid[a][b]=eid[b][a]=edges.length;if(N[a].length===1||N[b].length===1)leaf.push(edges.length);edges.push([a,b]);}
  else{cid[a][b]=cid[b][a]=cleans.length;cleans.push([a,b]);}
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  if(N[a].some(c=>N[b].includes(c)))continue;
  let terms=[];for(const z of N[a])if(z!==b)terms.push([eid[a][z],cid[z][b]]);for(const z of N[b])if(z!==a)terms.push([eid[b][z],cid[z][a]]);
  tests.push([eid[a][b],terms]);
 }
 const q=edges.length,fixed=new Set(leaf), rest=edges.map((_,i)=>i).filter(i=>!fixed.has(i)), vals=[];
 for(let u of [1,3,5])for(let z=0;z<3**rest.length;z++){
  const x=Array(q).fill(u);let v=z;for(let i of rest){x[i]=2*(v%3)+1;v=Math.floor(v/3)}
  if(tests.every(([i,t])=>{const a=t.map(([e])=>x[e]);let s=new Set([i<0?0:x[i]]);for(let k of a)s=new Set([...s].flatMap(z=>[(z+k+7)%7,(z-k+7)%7]));return s.has(0)})) vals.push(x);
 }

 const wins=[];
 for(const x of vals){
  const use=Array(cleans.length).fill(0);for(const [i,t] of tests)for(const [e,c] of t)use[c]++;
  const order=cleans.map((_,i)=>i).filter(i=>use[i]).sort((a,b)=>use[b]-use[a]);
  const s=new Int8Array(cleans.length);
  const go=k=>{
   if(!tests.every(([i,t])=>{let Z=1<<(i<0?0:x[i]); for(const [e,c] of t){let a=x[e], z=s[c]; if(z>=0) var P=((Z<<a)|(Z>>(7-a)))&127;else var P=0;if(z<=0)P|=((Z>>(a))|(Z<<(7-a)))&127; Z=P;}return Z&1;}))return false;
   if(k===order.length)return true;
   const a=order[k];s[a]=1;if(go(k+1))return true;s[a]=-1;if(go(k+1))return true;s[a]=0;return false;
  }; if(go(0))wins.push([...x]);
 }
 return [N.map(x=>x.length).sort((a,b)=>a-b).join(''),edges,wins,vals.length];
}

let T=new Map([['()', [[]]]]), survivors=[], counts=[];
for(let n=2;n<=11;n++){
 const R=new Map;
 for(const G of T.values())for(let i=0;i<G.length;i++){
  const N=G.map(a=>a.slice());N[i].push(N.length);N.push([i]);R.set(type(N),N);
 }
 T=R;if(n<4)continue;counts.push(T.size);
 for(const [k,N] of T){
  if(N.some(v=>v.length===n-1))continue;
  const [d,e,w]=screen(N);if(w.length)survivors.push([n,d,w]);
 }
}
if(String(counts)!=='2,3,6,11,23,47,106,235')throw Error(counts);
if(JSON.stringify(survivors)!=='[[10,"1111111128",[[1,1,1,1,1,1,1,1,1],[3,3,3,3,3,3,3,3,3],[5,5,5,5,5,5,5,5,5]]]]')throw Error(JSON.stringify(survivors));


function allowed(k,l,a,t,u){
 const g=49-a*a,h=49-t*t,R=[];
 function shore(n,m,sign){
  const residue=(4*m)%7;
  if(residue>=n)return false;
  const max=residue+7*Math.floor((n-1-residue)/7);
  for(let sum=n*residue;sum<=n*max;sum+=7)if(sum%2===0){
   const avg=n*(n-1)-2*sum; const rhs=n*sign*((n-m)*g-h);
   for(let H=-Math.floor(Math.sqrt(g*h));H*H<=g*h;H++){
    if((H+a*t-7)%14===0&&avg*H===rhs)return true;
   }
  }
  return false;
 }
 return shore(k,l,u)&&shore(l,k,-u);
}
const hit=[];
for(let l=1;l<=27;l++)for(let k=l;k+l<=54;k++){
 let w=[];for(let a of [1,3,5])for(let t of [1,3,5])for(let u of [-1,1])
  if((t+(k-l)*a*u)%7===0&&allowed(k,l,a,t,u))w.push([a,t,u]);
 if(w.length)hit.push([k,l,w]);
}
if(hit.length!==78||JSON.stringify(hit.filter(x=>x[0]+x[1]<15))!=='[[7,5,[[1,5,1]]]]')throw Error(JSON.stringify(hit));
```

## Addendum: remove the global even-count hypothesis for these exclusions

For an isolated tree component of size less than 57, the first carry makes every exchange count *in that component* even, regardless of odd counts elsewhere. Indeed the far graph is connected (different components are all joined in it), and no tree edge belongs to a triangle. For i,j inside the tree with no common mixed neighbor, every route stays clean or has just one mixed step; every route leaving the component is clean on both legs. Hence reduction mod four uses only those even counts in the component. With y_e=e/2 mod 2, and d_i the sum of its incident y, it yields
```
y_ij + d_i + d_j = 0 mod 2
```
(take y_ij=0 on nonedges). The local binary replay below finds that for nonstar trees of size four through eleven only the double stars (2,2), (4,2), (4,4), (6,2) can have a nonzero digit. The others have every tree exchange a multiple of four, so the original mod-7 search applies unchanged.

For any double star, the far comparisons of opposite leaves give one common digit on *all* leaf edges. A leaf–center comparison forces that center's incident digit sum zero; the center pair then forces its own edge digit zero. Nonzero leaf digit therefore requires both shores even. In that case α has numerator 0,2,4,6 over 7, and β has numerator 1,3,5. If α=0 the center equation has just β and an integer, impossible. Equal shores are likewise impossible by the center mod-7 equation (both signs u and −u are established now that α>0). The unequal cases (4,2), (6,2) fail the Gram inequality. For all double stars under 14 the only extra even-shore possibility is (6,4); use a∈{2,4,6}, t∈{1,3,5} in the integer refinement above. Its congruence for 49h remains valid since both shore sizes are even, making q even. No triple survives, as verified below.

**Thus the nonstar tree component exclusion through 11, and the first double-star candidate (7,5) at 14, do not require all exchange counts in the whole support to be even.** The reported 78-profile larger-size total above is only for the original all-even screen.

```js
{let T=new Map([["()",[[]]]]);
for(let n=2;n<=11;n++){
 const R=new Map;
 for(const G of T.values())for(let i=0;i<G.length;i++){const N=G.map(a=>a.slice());N[i].push(N.length);N.push([i]);R.set(type(N),N);}T=R;
 let cand=[];
 for(const [k,N] of T){
   const E=[];for(let a=0;a<n;a++)for(const b of N[a])if(a<b)E.push([a,b]);
   const Q=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!N[a].some(v=>N[b].includes(v))){
    let c=0;for(let i=0;i<E.length;i++){const [s,t]=E[i];if(s===a||s===b||t===a||t===b)c^=1<<i;}Q.push(c);
   }
   let w=[];for(let z=1;z<2**E.length;z++)if(Q.every(q=>!((q&z).toString(2).split('1').length-1&1)))w.push(z);
   if(w.length&&!N.some(v=>v.length===n-1)){const D=N.filter(v=>v.length>1).map(v=>v.length-1).sort((a,b)=>b-a);if(D.length!==2||D.some(x=>x%2))throw Error(k);cand.push(D);}
 }const expected={6:'2,2',8:'4,2',10:'4,4;6,2'};if(n>=4&&cand.map(x=>String(x)).sort().join(';')!==(expected[n]??''))throw Error(JSON.stringify({n,cand}));
}}
for(const a of [2,4,6])for(const t of [1,3,5])for(const u of [-1,1])
 if((t+2*a*u)%7===0&&allowed(6,4,a,t,u))throw Error('even-leaf carry survived');
```

## Stronger addendum: neither 7+5 nor 8+7 occurs

The preceding Cauchy filter drops actual sign information. If the two unit signs at the middle branch have positive correlations α=a/7 and β=t/7 to its mark, their disagreement sets against that mark have respective sizes 14−2a and 14−2t. The size of their intersection is between zero and the smaller size (the two sizes sum to at most 28). Equivalently the actual route correlation lies in [α+β−1,1−|α−β|]. In particular the retained scaled inner product H=49h satisfies
```
−(7−a)(7−t) ≤ H ≤ 49−7|a−t|−at .
```
For 7+5 only (a,t,u)=(1,5,+1) passed Cauchy. Every right sibling has negative degree zero, giving signed average 4 and forcing H_R=30. Actual overlap caps H_R at 16. Thus 7+5 is impossible.

For 8+7, only a=t and u=−1 pass. Every left negative degree is 0 or 7. If one degree is 7 it is adjacent to every other vertex, ruling out any zero. Thus A_L=±7, and the commutator forces H_L=0 since (k−l)γ=η. But 49h_L≡7−a² mod 14 cannot vanish for a=1,3,5. Hence **the double star must have at least 19 branches**; first profile not excluded is (9,8) with a=t=3,u=−1. The replay below checks every smaller shore pair as well as the even-leaf second-carry case. This replaces the weaker 14-branch threshold above.

For 9+8 the short shore has negative degree one at all vertices, forcing H_R=−16. For an opposite-leaf sign matrix, let q be the sum along a right leaf's nine entries. Its equation against the opposite center gives (3q−1)/7 even, so q=−9 or 5: each column has 0 or 7 positive entries. The same equation on a left leaf says (9+H_L+21q)/49 is odd, where q is its eight-entry row sum. The feasible H_L=−16,−2,12,26,40 give respectively 3,5,{0,7},2,4 positives per row. Comparing the total to a multiple of seven forces H_L=12. The positive part is therefore K_(7,7), or K_(8,8) minus a matching, with remaining rows or columns zero.

There is also a spectral obligation on the outside support: the two rational Gram eigenvalues of the 9+8 component are 324/49 and 396/49, each simple; the other positive pair is (360±8√57)/49. The two rational values have nonsquare discriminants 225−4λ. Both must be repeated in the rest of the support, since a rational G-eigenspace for nonsquare discriminant has even dimension by the conjugate pair of A-eigenvalues. In particular all other components cannot be stars or isolates: their positive Gram eigenvalues in the even-carry case are k(49−a²)/49 (a=1,3,5), none giving 324 or 396. Without assuming even everywhere, a star's mixed exchange is individually even by the first carry (its edges lie on no triangles), so a can be any integer 0..6. The only ways to get 324 or 396 from that list require more than the 38 permitted outside vertices, or fail integrality: a=5 yields neither, a=6 gives neither, a=4 gives 396=12·33, which must be considered if its second digit is odd. Consequently the unconditional outside obligation is the repeated eigenvalues; exclusion of a wholly star outside support already follows from the value 324 (none of 49,48,45,40,33,24,13 divides 324).

```js
{
function allowed(k,l,a,t,u){
 const g=49-a*a,h=49-t*t,R=[];
 function shore(n,m,sign){
  const residue=(4*m)%7;
  if(residue>=n)return false;
  const max=residue+7*Math.floor((n-1-residue)/7);
  for(let sum=n*residue;sum<=n*max;sum+=7)if(sum%2===0){
   const avg=n*(n-1)-2*sum; const rhs=n*sign*((n-m)*g-h);
   for(let H=-(7-a)*(7-t);H<=49-7*Math.abs(a-t)-a*t;H++){
    if((H+a*t-7)%14===0&&avg*H===rhs)return true;
   }
  }
  return false;
 }
 return shore(k,l,u)&&shore(l,k,-u);
}

const rows=[];
for(let l=1;l<=8;l++)for(let k=l;k+l<=17;k++)for(const a of [1,2,3,4,5,6]){
 if(a%2===0&&(k%2||l%2))continue;
 for(const t of [1,3,5])for(const u of [-1,1])
  if((t+(k-l)*a*u)%7===0&&allowed(k,l,a,t,u))rows.push([k,l,a,t,u]);
}
if(JSON.stringify(rows)!=='[[8,7,1,1,-1],[8,7,3,3,-1],[8,7,5,5,-1],[9,8,3,3,-1]]')throw Error(JSON.stringify(rows));}
```
