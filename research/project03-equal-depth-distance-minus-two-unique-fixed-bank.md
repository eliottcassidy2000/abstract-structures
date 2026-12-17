# Equal-depth CRT trees: the unique unrestricted fixed bank at distance D−2

Use the physical projective cylinder-product test model in [the full distance law](https://github.com/eliottcassidy2000/abstract-structures/blob/ce7156c1ff51de40098729c98db636c32038fa2e/research/project03-projective-gate-erasure-and-full-distance-laws.md). Take r≥2 distinct primes p_i, all with the same depth k≥1. Each factor's root is at depth zero; its leaves at depth k represent the projective directions mod p_i^k. A gate is a product of one cylinder per factor, including root cylinders to mean no restriction. The full-bank distance is D=2(k+1)^(r−1). At target **D−2**, do not require the proper gates to be retained.

**The unique smallest bank takes exactly the gates with at least one leaf and at least one nonleaf coordinate.** In particular it drops every full-modulus singleton and every product entirely of nonleaf cylinders. If factor i has L_i leaves and G_i total tree nodes, the exact budget is
```
∏ G_i − ∏(G_i−L_i) − ∏ L_i,
L_i=(p_i+1)p_i^(k−1), G_i=1+(p_i+1)(p_i^k−1)/(p_i−1).
```
This gives 7 gates mod 6 at distance 2, 78 mod 36 at distance 4, 67 mod 30 at distance 6, and 3990 mod 900 at distance 16. It is an unrestricted fixed no-reread result at full coefficient height, not an adaptive budget or a statement about the Lean ray.

## Keeping only gates with a leaf preserves maximum distance

Call a product active if it has any leaf coordinate. At each ray x, the active positive gates are the products of ancestors of x_1,…,x_r in which at least one chosen depth equals k. Their number is (k+1)^r−k^r. For distinct rays x,y, their shared positives come from the ancestor prefixes of depths a_i≤k, and a_i≤k−1 in some changed coordinate. Increasing any a_i can only increase their intersection of active gates. Thus the largest possible intersection is attained by a sister pair in one coordinate, with all other coordinates equal. Such a pair is separated by exactly 2(k+1)^(r−1) active gates, since it can differ only on gates querying a leaf in the changed coordinate. So active gates alone attain D. Removing the full singletons reduces the distance by exactly two for every distinct pair.

## A line bound counts physically deleted gates, not simply rays

Write V=∏ L_i. Fix i, fix all other leaf coordinates, and fix an i-parent. Its b sister rays are a line. For a ray x on it let u_x be the number of omitted gates that contain x and query a leaf in coordinate i. Across a pair x,y on the line, the erased distinguishing gates are exactly u_x+u_y: coarser coordinates in i have identical incidence and a leaf query in i cannot contain both. Because this pair started at distance D, the budget forces u_x+u_y≤2. Summing over unordered pairs gives Σ u_x≤b, even for b=2. At b≥3 equality forces u_x=1 at every ray: each pair inequality must be an equality.

Let s(g) count the leaf coordinates of a gate g and w(g) count the rays it contains. Each omitted active gate is counted s(g)w(g) times in the sums over all r families of lines. Consequently
```
Σ_(omitted active g) s(g)w(g) ≤ rV.
```
Every nonleaf cylinder contains at least two leaves, so for s≥1
`s(g)w(g)≥s·2^(r−s)≥r`.
The second inequality is strict for s<r unless r=2 and s=1. (Put t=r−s≥1 and use 2^t≥1+t; equality needs t=1 and s=1.) Hence at most V active gates can be omitted. The proposed bank omits exactly those many, plus every inactive gate, proving optimality.

## The binary equality exception cannot produce another bank

An optimal bank must saturate every line bound and must omit only active gates with s(g)w(g)=r, along with all inactive gates. For r≥3 this permits active omissions only at full singletons. For r=2 the only nonsingleton exception is a two-leaf binary parent product with an odd-prime leaf. It does not occur for k=1, because even the root of the projective binary factor already has three children. At k≥2, suppose such a gate is omitted. At both of its rays the odd-coordinate line has at least three siblings; saturation there gives u_x=1, so the omitted parent gate already exhausts the allowed count and neither ray's singleton is omitted. But in their binary line (which consists of these two rays) only singleton omissions are possible contributors: every exceptional gate is nonleaf in the binary coordinate. This leaves sum zero, contradicting saturation at two. The optimal omissions are therefore unique in all cases.

## Dictionary, checks, and scope

Gauss's [D−1 singleton thinning](https://github.com/eliottcassidy2000/abstract-structures/blob/1a83de95f5bf918995ee953ce16529b409a8c9b4/research/project03-near-maximal-singleton-deletion-hamming-blocks.md) uses an independent set with all proper gates present. One further unit of distance loss changes the right counting object: use a **weighted line incidence** on arbitrary cylinder gates. At the Gilbreath span-106 certificate the related question counts erased prime guards at every hole they divide; here we instead **debit lost separators** across every sibling line the gate touches. Neither model permits replacing physical gates by repeated abstract copies. The atlas's exact/noisy trace distinction is the reason to preserve the cylinder supports when passing from distance to bank size.

Three archive draws: [March tournament contraction](https://github.com/eliottcassidy2000/math/blob/956c5ae844bde86d3deaab9bed1bea4ef0e55635/03-artifacts/drafts/ocf-contraction-approach.md) motivates testing the local contrast relative to the contracted sibling structure rather than treating the aggregate path count as a decoder; [July anchored cubic spectrum](https://github.com/eliottcassidy2000/math/blob/133bd12f3ff05224b6b06fa2f62a7855239be43a/01-canon/theorems/THM-2517-cubic-anchored-spectrum-flt3-and-three-time-boolean-lift.md) supplies a named coordinate witness argument, but its cubing and arithmetic obstruction do not transfer; [December missing-row anticodes](https://github.com/eliottcassidy2000/math/blob/a95de40e427e21bf63571704c118795fb1b1f066/research/weil-gilbreath-one-missing-row-all-loss-budgets-anticode.md) count actual remaining incidences, but their hyperplane multisets permit repetitions that these gates forbid. Their incidence differs from the present coordinate lines. Equal depths are used when comparing the active pair distances and pricing a gate along every coordinate family. This proof does not cover unequal depths, a height constraint, or the new complementary adaptive erasure constructions.

The following finite check independently evaluates the distance of the construction from the common-depth labels. The optimality and uniqueness are the line proof above.
```js
const times=(a,b)=>a*b, prod=x=>x.reduce(times,1);
function check(ps,k,scan=true){
 const len=ps.map(p=>(p+1)*p**(k-1)), g=ps.map(p=>1+(p+1)*(p**k-1)/(p-1));
 const expected=prod(g)-prod(g.map((v,i)=>v-len[i]))-prod(len), D=2*(k+1)**(ps.length-1);
 const rays=len.reduce((s,n)=>s.flatMap(row=>Array.from({length:n},(_,i)=>[...row,i])),[[]]);
 const labels=rays.map(row=>row.map((x,i)=>Array.from({length:k+1},(_,j)=>j===0?0:Math.floor(x/ps[i]**(k-j)))));
 const per=(k+1)**ps.length-k**ps.length-1;
 let d=Infinity;for(let i=0;i<rays.length;i++)for(let j=0;j<i;j++){
   const limit=labels[i].map((x,t)=>x.reduce((z,v,h)=>v===labels[j][t][h]?h:z,0));
   const both=prod(limit.map(v=>v+1))-prod(limit.map(v=>Math.min(v+1,k)));
   d=Math.min(d,2*(per-both));
 }
 if(d!==D-2)throw Error("distance");
 return [ps,k,prod(g),expected,D,d,rays.length*(rays.length-1)/2];
}
for (const [p,k] of [[[2,3],1],[[2,3],2],[[2,3,5],1],[[2,3,5],2],[[3,5],3],[[2,3,5,7],1]]) console.log(check(p,k));
```
