# The fault hierarchy of heterogeneous singleton-seam clocks

Extend the [equal-middle-size singleton-seam formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f07a163ef7a28c045d041fb9af3b8a5d050fec19/notes/ramanujan-unequal-complete-clock-all-component-slit-and-fault-hierarchy.md) to an arbitrary cyclic list (1,H_i,1) with each H_i≥2. In the same finite normalized winding code, the exact generalized fault weights in every characteristic are given by **all cheap seams first, then finish the smallest dense blocks first**. This hierarchy recovers the size multiset, but cannot distinguish cyclic order.

Put R=#blocks, A_i=H_i+1 and N=Σ(H_i+2). Block i has A_i+1 vertices and is complete except for its missing terminal-to-terminal edge. The local cost for s extra components is
~~~
f_A(0)=0,   f_A(s)=(A+1)s−s(s+1)/2−1  (1≤s≤A).
~~~
At each positive s the missing edge saves one cut if one terminal is isolated and one maximum component and the remaining singletons are retained; the complete-graph bound proves optimality. The increments are H_i,H_i,H_i−1,…,1.

For k≤R the answer is k, attained only by cutting k links between blocks. For k>R take R plus the prefix of length k−R of the concatenated local increment lists in sorted H_i order (i.e. add the increments of that prefix). This gives one nested optimum for every k, not a claim that all optimal banks are nested.

## Why the greedy sorting is exact

After winding is killed, contract the remaining pieces of each block. The outer-edge skeleton is a forest, hence the component count is the number of cut outer edges plus the sum of the local split counts. Since local increments are at least one, replace as many local splits by outer cuts as possible; the proposed counts can always be realized because at least one outer link is cut. When k≤R and a local split is used, f_A(s)>s so this cannot tie the all-outer bank.

The remaining minimization is over a fixed total number of splits with bounds A_i. With A≤B and pair total S, the sum f_A(s)+f_B(S−s) is discretely concave on its feasible interval, so one of its endpoints minimizes. If S≤A, taking all splits in A wins or ties by comparing slopes. If A<S≤B, filling A first rather than putting all into B changes cost by A(S−B)−1<0. If S>B, both allocations split both blocks and have the same cost: all S splits leave exactly one nonsingleton at either endpoint, of the same size, so the two endpoint retained-edge counts agree. In all cases fill A first. Repeated pair transfers give the sorted prescription.

The fault-weight argument is independent of characteristic. A winding survivor contains a unit circuit. A survivor with winding and k hidden directions has k+1 components, so at least one block must be split with both terminals together. The local optimum in that branch is to isolate core vertices with the terminals still together. Its last split costs at least two, so removing one split and cutting one outer edge decreases cost and hides the same k directions. Thus the optimum can always be taken winding-free, and the weights above apply to all fields.

## What the priced read remembers

The difference list starts with exactly R ones. In the remainder let B_t be the number of increments t≥2. If m_t is the number of blocks of height t,
~~~
B_t = 2m_t + Σ_(H>t) m_H.
~~~
Read descending t to recover the complete size multiset. The hierarchy cannot distinguish permutations of that multiset. The cheapest two-cut **component-size spectrum** can: for total block sizes (4,5,6,7) versus (4,6,5,7), the multisets of smaller components are respectively (4,5,6,7,9,11) and (4,5,6,7,10,11). All six cuts cost two in both examples. The spectrum comes from sums of consecutive blocks and retains some order even though every price agrees.

Archive checks: [necklace metagraphs](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/cyclictriple_composition_20261026/check.py) suggested comparing cyclic presentations of the same block multiset; [odd multiplication-table signs](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/chanpak_mod8_synthesis_span3_20261115/SYNTHESIS.md) suggested testing whether the coefficient field can erase a physically surviving unit; [stationary wedge returning lattices](https://github.com/eliottcassidy2000/math/blob/cc9d904745888477b2fda4e643359dbff51e851d/05-knowledge/results/nemenyi_stationary_wedge_return_lattice_divisibility_20261212.md) suggested extracting multiplicities by descending levels rather than keeping a full ordered profile. These are transfers of questions, not a claim about arithmetic descent or absolute shtukas.

## Exact replay

The code compares with all split allocations by dynamic programming on 9,324 ordered size words, then independently enumerates every edge set on two small boards.

```js
const c=(H,s)=>s?s*(2*H+3-s)/2-1:0;
function theory(H){
 const R=H.length,N=H.reduce((a,h)=>a+h+2,0),D=[0];
 for(let k=1;k<=N;k++){
  let t=Math.max(0,k-R),v=Math.min(k,R);
  for(const h of H.slice().sort((a,b)=>a-b)){const s=Math.min(t,h+1);v+=c(h,s);t-=s;}
  D.push(v);
 }
 return D;
}
function dp(H) {
 const R=H.length,N=H.reduce((a,h)=>a+h+2,0);
 let A=[0];
 for(const h of H){
  const B=Array(A.length+h+1).fill(Infinity);
  for(let j=0;j<A.length;j++)for(let s=0;s<=h+1;s++)B[j+s]=Math.min(B[j+s],A[j]+c(h,s));
  A=B;
 }
 return Array.from({length:N+1},(_,k)=>Math.min(...Array.from({length:Math.min(k,R)+1},(_,j)=>j+(A[k-j]??Infinity))));
}
let checked=0;
function test(H) {
 if(H.length>=2){if(theory(H).join()!==dp(H).join())throw Error("DP");checked++;}
 if(H.length<5)for(let h=2;h<=7;h++)test([...H,h]);
}
test([]);
function brute(H){
 const edges=[], starts=[0];
 for(const h of H)starts.push(starts.at(-1)+h+2);
 for(let i=0;i<H.length;i++){
  const a=starts[i],b=starts[i+1]-1;
  for(let u=a;u<=b;u++)for(let v=u+1;v<=b;v++)if(u!==a||v!==b)edges.push([u,v,0]);
  edges.push([b,(b+1)%starts.at(-1),+(i===H.length-1)]);
 }
 const n=starts.at(-1), D=Array(n+1).fill(Infinity);
 for(let mask=0;mask<2**edges.length;mask++){
  const A=Array.from({length:n},()=>[]),p=Array(n).fill(null);let k=0,w=false,cost=0;
  for(let e=0;e<edges.length;e++)if(mask>>e&1){
   const [u,v,z]=edges[e];A[u].push([v,z]);A[v].push([u,-z]);
  }else cost++;
  for(let i=0;i<n;i++)if(p[i]===null){
   k++;p[i]=0;const q=[i];for(let j=0;j<q.length;j++)for(const [v,z] of A[q[j]]){
    const a=p[q[j]]+z;
    if(p[v]===null){p[v]=a;q.push(v);}else if(p[v]!==a)w=true;
   }
  }
  D[k-Number(w)]=Math.min(D[k-Number(w)],cost);
 }
 if(D.join()!==theory(H).join())throw Error("edge replay");
}
brute([2,3]); brute([2,2,2]);
if(checked!==9324)throw Error("count");
```
