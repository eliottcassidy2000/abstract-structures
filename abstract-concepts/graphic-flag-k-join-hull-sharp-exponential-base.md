# Bounded graphic joins have a base-two cut budget

Let D_k(G;F) be the minimum coordinate-hull dimension for the graphic flags L_uv=F(e_u−e_v) in the sum-zero space W, requiring that the named sum of every set of at most k edge lines be exactly the intersection of W with the ambient named coordinate sum. For 1≤k≤n−2, the [previous random isolating-cut bound](https://github.com/eliottcassidy2000/math/blob/fb0751d28ad571887a04af5bb4cadd185491e854/research/riemann-graphic-flags-weak-versus-named-sum-hull.md) uses O(k 4^k log(n+1)) extra coordinates. A smaller bank, **the same over every field**, gives
```
D_k(G;F) ≤ n + O(k 2^k log(n+1)).
```
For a complete graph, any coordinate hull, even one using arbitrary linear functionals rather than cuts, satisfies
```
D_k(K_n;F) ≥ max{ n, 2^(k+1)−1, (2^(k−1)−1) · s(n−k) },
```
where s(m) is the least integer b with binomial(b,floor(b/2))≥m. This pins down the exponential base, and gives a matching logarithmic dependence when the exponential term dominates the n-coordinate baseline, up to the factor k in the upper bound. It recovers the exact exponential endpoint at k=n−2 by using all cuts for the upper bound.

## Save the factor 2^k by asking for spanning, not isolation

Use ordinary coordinates, then append random cut coordinates x↦sum(x_v : v in S), with independent fair vertex bits. Mark an edge on exactly those coordinates where its edge difference is nonzero. Fix one selected edge set E of size ≤k, with v incident vertices and c components on those vertices. The ordinary coordinates restrict x to its incident vertices. The original line sum consists precisely of such x with sum zero on each component (edge differences of a spanning tree generate the sum-zero space in that component).

A random cut is constant on the c components with probability 2^(c−v)≥2^(−k), since their spanning forest uses v−c≤k edges. Exactly these cut coordinates vanish on the whole selected line sum. Given constancy, the induced component vector is a uniform Boolean vector in {0,1}^c. We only need these vectors to span *together* with the all-ones vector, which already annihilates x by the sum-zero equation. As long as the current span is proper, any supporting hyperplane excludes at least half of the Boolean vectors: fix every bit but one with a nonzero coefficient. Hence each random cut raises rank with conditional probability at least 2^(−k−1) until completion, over any fixed field. A binomial lower-tail bound gives failure probability at most 2^k exp(−M·2^(−k−2)) after M independent cuts (couple to Bernoulli successes at the lower probability and apply Markov to 2^(−successes)). Union over all ≤k-edge sets, at most (k+1)n^(2k).

To get a single cut bank for all fields, also union over Q and every prime p≤max(2,k^(k/2)). There are exp(O(k log(n+1))) total tests. This finite characteristic list suffices: if a c-by-c integer minor is nonzero over Q, a prime killing it is at most c^(c/2) by the determinant row-norm bound, and c≤k. Higher prime characteristics and extensions of the tested prime fields preserve full rank. Taking M=ceil(32·2^k k log(n+1)) makes the union bound smaller than one. Positive characteristics cannot simply be ignored: the all-ones row together with the four rows of J₄−I₄ extended by a zero fifth column has determinant of magnitude 3, so it distinguishes all totals over Q and F₂ but not F₃. This is a cut bank on five disjoint two-vertex components, with leaking totals (1,1,1,1,2) mod 3.

## Two lower certificates

An ambient coordinate is a linear functional on W, written as vertex labels modulo adding a constant. A coordinate outside an ambient named edge sum must give equal labels at the two endpoints of each selected edge. For two disjoint nonempty parts A,B in the complete graph, choose spanning trees on each. If the hull preserves their named sum, some omitted coordinate must distinguish the vector e_u−e_v, u in A and v in B. It must therefore be constant separately on A and B, with distinct constants.

* Fix k+2 vertices. Their 2^(k+1)−1 nontrivial unordered splits all cost precisely k tree edges, counting a singleton tree as having no edges. A coordinate can witness at most one of these splits, giving the exponential lower bound.
* Fix just k vertices and a nontrivial split A|B of them, with a fixed order for its two blocks. For each ordered pair of distinct outside vertices u,v, demand the split (A∪{u})|(B∪{v}); this still costs precisely k edges. Only coordinates already labeling A,B by distinct constants a_i,b_i can help. Code an outside vertex by the set of these coordinates where its label is a_i. The demand for (u,v) forces a coordinate in u's code but not v's, and the reverse demand forces the reverse difference. Thus the n−k outside codes are pairwise incomparable. For b coordinates the largest such family has size binomial(b,floor(b/2)): a random permutation chain visits a specified set of size j with probability 1/binomial(b,j) and hits at most one member of an incomparable family. Different unordered core splits use disjoint coordinate sets, giving the third lower bound.

The elementary weak-hull cost n for K_n (n≥3) is separate. None of the arguments uses tournament arc directions. The result is a finite ordinary graphic model and does not construct any arithmetic gluing.

## Three archive checks

* [May self-flip versus self-converse](https://github.com/eliottcassidy2000/math/blob/956cc30d71e7eb15e010a782a40e3a45ee571ffe/05-knowledge/results/sf_selfflip_analysis.out): two symmetries acting on the same tiling need not require the same retained data. Here preserving each edge and preserving its named sums are strictly different requirements.
* [August cusp strict transform](https://github.com/eliottcassidy2000/math/blob/6e2a2bfc47d70881158543b95fdca24bd87a1345/04-computation/jacobian_target_graph_cusp_strict_transform_kps_s188.py): the denominator on a chart is load-bearing. The analogous cheap falsifier here is reduction at a prime dividing the chosen minor, not just a Q-rank check.
* [November affine Burnside sidecar](https://github.com/eliottcassidy2000/math/blob/42969527beaf822d126efe2632ed8ba3eca429fb/05-knowledge/results/session250_sixteen_20261110/orbits/AFFINE_BURNSIDE_BOUNDARY.md): quotient data can lose a marked stabilizer. In the hull, restricting a cut to a named core is the sidecar that makes witness coordinates for different splits disjoint.

## Exact small characteristic check
```js

function det(A){
 if(!A.length)return 1;
 let z=0;for(let j=0;j<A.length;j++)if(A[0][j])z+=(j&1?-1:1)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));
 return z;
}
function replay(){
 const M=[];
 for(let n=1;n<=4;n++){
  let d=0;
  for(let z=0;z<2**(n*n);z++){
   const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(z>>(n*i+j))&1));
   d=Math.max(d,Math.abs(det(A)));
  }
  M.push(d);
 }
 const A=[[1,1,1,1,1], ...[0,1,2,3].map(i=>Array.from({length:5},(_,j)=>+(j<4&&j!==i)))];
 const x=[1,1,1,1,2];
 return [M,Math.abs(det(A)),A.map(r=>r.reduce((s,v,j)=>s+v*x[j],0)%3)];
}

if(JSON.stringify(replay())!=="[[1,1,2,3],3,[0,0,0,0,0]]")throw Error("characteristic check");
```
