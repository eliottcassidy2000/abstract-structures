# Seven-name cubic slab: a prism, a shorter projective tower, and an overlap floor

Start with [Erdős's exact seven-name gauge](https://github.com/eliottcassidy2000/math/blob/05f379c39d52f3c03b850ef7134b8d886143ef7b/research/erdos-seven-name-cubic-gauge-disjoint-trade.md) Q=f^(1 6)+(g-f), on the five-of-ten slice. The interchangeable-name classes are one unused triple and seven singletons, and this relation is also intrinsic to the projective gauge.

## A prism detects the support symmetry

The two-element subsets of the support can be evaluated by adjoining all three unused names. Exactly nine are positive:
    02 03 04 24 25 35 36 46 56.
No permutation reverses Q: it would preserve the unused triple and have to exchange 9 positive pairs with 12 negative pairs. The positive graph is an isolated vertex 1 plus a triangular prism: triangles 024 and 356, matching 03,25,46.

For triples containing 1, the other two names form the positive pairs
    02 03 23 04 25 45 36 46 56.
Inside the triangles these distinguish 0 and 6, respectively, as the vertices incident with both positive intra-triangle edges. A prism symmetry preserving both shores now fixes the marked vertices, their distinct partners, and the last matched edge. Thus the support stabilizer has size at most two. The permutation (0 6)(2 5)(3 4) preserves the full gauge, as one checks by evaluating the 112 feasible support masks. Hence the full stabilizer is S3 × C2. Allowing geometric opposition adds an independent central C2, since no coordinate permutation reverses the sign.

For a complete S3 factor and V=(C2)^r, ordinary Aut(S3 × V) = S3 × (V ⋊ GL(V)). Indeed V is the characteristic center; the action on the quotient is inner, and a lift differs from the identity by a shear from the sign character to V. For r=1 the type repeats and is not complete. For r=2, AGL(2,2) acts faithfully on four points, has order 24, and is S4. Thus the projective seven-name tower first completes at rung one, at S3 × S4. The product is complete: the two factors are directly indecomposable and nonisomorphic centerless complete groups. Alternatively, an automorphism of the product sends the commuting factors to commuting normal subgroups in each projection. The normal subgroups of S3 and S4 are nested and proper normal subgroups cannot together generate either group. The other image therefore centralizes the entire quotient factor and vanishes. Compare the [six-name towers](https://github.com/eliottcassidy2000/abstract-structures/blob/5d6cb64c20020478ddd6a4eeb4dd474a3f0b0f33/concepts/curvature-and-duality/six-name-cubic-positive-projective-full-slab-towers.md): the same two-bit register terminates earlier when the unused shore is a triple instead of a quartet. The support and projective stabilizers are not the automorphism groups of the underlying unmarked tournament.

## Two external exchanges never add independently

Take any of the 840 normalized six-name seed gauges, indexed by a simple 2-factor G on six names and a pentagon H on five (the sixth is named 0). Use two distinct unused names, 6 and 7, and arbitrary internal names i and j, possibly equal. Put delta_i=f^((i 6))-f and delta_j=f^((j 7))-f. On every cell in their common support, both changes equal -2f. Therefore f+delta_i+delta_j equals -3f there and cannot be Boolean. The exact overlap minimum is **8 cells** (complement pairs counted twice); maximum 60. This checks all 840*36 choices. Adding any other separate signed flip of the original seed cannot cure such an overlap, as it too would be -2f when nonzero. This excludes the direct disjoint-additive extension of this recipe to two fresh names, not interacting corrections or eight-name gauges by other methods.

```js
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const X=Array.from({length:1024},(_,x)=>x).filter(x=>pc(x)===5);
const sw=(x,a,b)=>(((x>>a)^(x>>b))&1)?x^((1<<a)|(1<<b)):x;
function read(x,G,H){
 x&=63;const k=pc(x);
 if(k>3)return -read(x^63,G,H);
 if(!k)return -5;
 if(k===1)return -1;
 if(k===2)return G.has(x)?-1:1;
 return x&1?(H.has(x^1)?1:-1):(H.has((x^63)^1)?-1:1);
}
const G0=new Set([3,6,12,24,33,48]), H0=new Set([6,12,24,34,48]),
 J0=new Set([6,20,24,34,40]);
const Q=x=>read(sw(x,1,6),G0,H0)+read(x,G0,J0)-read(x,G0,H0);
const rho=x=>sw(sw(sw(x,0,6),2,5),3,4);
if(!X.every(x=>Q(x)===Q(rho(x))))throw Error('reflection');
const eq=[];
for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)
 if(X.every(x=>Q(x)===Q(sw(x,i,j))))eq.push([i,j]);
if(JSON.stringify(eq)!=='[[7,8],[7,9],[8,9]]')throw Error('support');
const E=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const graphs=[];
function pick(i,g,d){
 if(g.length===6){graphs.push(new Set(g));return}
 for(let t=i;t<E.length;t++){
  const [a,b]=E[t];if(d[a]<2&&d[b]<2){
   d[a]++;d[b]++;pick(t+1,[...g,(1<<a)|(1<<b)],d);d[a]--;d[b]--;
  }
 }
}
pick(0,[],Array(6).fill(0));
let pent=[];
function go(p,r){
 if(!r.length){
  if(p[1]<p[4])pent.push(new Set(p.map((x,i)=>(1<<x)|(1<<p[(i+1)%5]))));
  return;
 }
 for(const t of r)go([...p,t],r.filter(x=>x!==t));
}
go([1],[2,3,4,5]);
const idx=new Map(X.map((x,i)=>[x,i]));
const maps=[6,7].map(t=>Array.from({length:6},(_,i)=>X.map(x=>idx.get(sw(x,i,t)))));
let min=252,max=0;
for(const G of graphs)for(const H of pent){
 const v=X.map(x=>read(x,G,H));
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  let n=0;
  for(let t=0;t<X.length;t++)
   if(v[t]!==v[maps[0][i][t]]&&v[t]!==v[maps[1][j][t]])n++;
  min=Math.min(min,n);max=Math.max(max,n);
 }
}
if(graphs.length!==70||pent.length!==12||min!==8||max!==60)throw Error('census');
```

## Archive cross-checks

- [Ternary tree integral seam](https://github.com/eliottcassidy2000/math/blob/ffb363dbab64a686527d582c8dc3cbdb640638a2/research/euler-ternary-midpoint-tree-integral-seam.md): the two contrast coordinates cannot be varied independently over the integers. The common residue there is a linear obstruction; here the common support is the nonlinear obstruction.
- [Rule 90 tetrahedral carry overlaps](https://github.com/eliottcassidy2000/math/blob/ffb363dbab64a686527d582c8dc3cbdb640638a2/research/heraclitus_rule90_tetrahedral_carry_pair_and_triple_overlap_20261215.md): reference arcs distinguish individual occupations from XOR differences. A binary overlay cancels mutual hits; our integer overlay makes the same hits exactly where the Boolean law fails.
- [Cyclic tournament Cayley derivative](https://github.com/eliottcassidy2000/math/blob/ffb363dbab64a686527d582c8dc3cbdb640638a2/01-canon/theorems/THM-2532-cyclic-tournament-cayley-algebra-and-chi7-even-quotient.md): the converse-even quotient forgets the sheet; similarly the prism suppresses the opposition bit, but the distinction is detected by the ordinary tower.
