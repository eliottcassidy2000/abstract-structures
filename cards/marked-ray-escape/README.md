# Delay forgetting the two sites

Start with the [four-direction escape census](https://github.com/eliottcassidy2000/math/blob/e4f480fa1088714a08994d95f7f9facc52509c3a/research/grassmann_four_direction_cross_ratio_fourth_moment_20261214.md) and the [five-direction alias](https://github.com/eliottcassidy2000/math/blob/9ac3b78f9253edc30d47e32238b652bea34e5487/research/grassmann_five_direction_first_four_moment_alias_partition_gain_20261214.md). Instead of taking another scalar moment, retain the labels of two sites in the second moment. This is the marked-observer distinction in [the founding atlas](../../atlas/weil-foundations.md), now with a reproducible loss-and-repair example.

## Two-site threshold graph

Choose nonzero offsets independently on d marked directions over F_q. Put N=q−1, f=1−1/N, g=1−2/N. Each site on a missing ray must avoid d−1 independently chosen nonzero offsets, so its escape probability is f^(d−1). For nonzero sites u,v on two *distinct* rays, the joint probability is f²g^(d−2), except when their difference is along another marked ray: it then rises to f³g^(d−3). There is at most one such direction. These probabilities correspond exactly to whether the forbidden offsets coincide at a third coordinate. The entire process on a single fixed ray depends only on N and d: each other offset independently targets a uniform site on that ray.

Write the two rays using direction vectors r_i,r_j. In multiplicative coordinates on these rays the exceptional graph is the bipartite union of one matching per other direction k. Its ratio gains, up to a common scale, are det(n_i,n_k)/det(n_j,n_k), with n_i the linear forms. In log addresses it has entries 1 precisely when the column minus row belongs to a fixed gain set S. Changing bases on the two rays just translates S; swapping shores negates S. The named second-order probabilities determine the graph.

* Four directions. On coordinate rays for x,y,x+y,x+λy, the graph has matchings u=v and u=λv. Its bipartite cycles have length 2 ord(λ), with N/ord(λ) components. At q=19, λ=3 gives one 36-cycle and λ=4 gives two 18-cycles. Over F₂ a block I+P for a cycle of length m has rank m−1; over Z its Smith form has m−1 units and final entry 0 for even m, 2 for odd m (eliminate successive coordinates). Thus the two ranks are 17 and 16, even though the total escape counts agree for the first three moments.
* Five directions. Use n = (y,x,x+y,x+3y,x+b y) at q=23. The two banks b=4,7 agree on four scalar moments. On the named coordinate rays the gain sets are {1,3,4} and {1,3,7}, or their inverses, depending on which shore is read first. Modulo 23, the first set has all six ordered quotients distinct, while in the second set 3/1=7/3. The first joint graph has no four-cycle; the second has 22. Indeed write m(r)=|S∩rS| using gains as field elements. Its number of four-cycles is (N/2) Σ_{r≠1} binom(m(r),2): choose two rows by their ratio then choose two common columns. Here r=3 and 3⁻¹ each supply one contribution of N/2. The pairwise probabilities, not any fifth-order site statistic, detect the distinction.

## What survives if we forget which pair of rays?

In this same five-direction example the total four-cycle census across the ten ray pairs is *44 in both banks*. But the sum across all pairs of the sixth Gram traces is different (equivalently the trace of (M Mᵀ)³, where M is the binary joint graph): 22·1062 for b=4, 22·1050 for b=7. Thus no fixed ray pair need be named if one preserves an appropriate nonlinear invariant of each pair before averaging. The fifth scalar moment is not an intrinsic minimum for every observer.

Replay: for each unordered pair of forms in (y,x,x+y,x+3y,x+b y), take logs base 5 of the determinant ratios above in F_23. For its three-element set of logs S, form d_t = #{(a,c) in S² : a−c=t mod 22}. Record 11 Σ_{t≠0} binom(d_t,2) and Σ_{u,v in Z/22} d_u d_v d_{−u−v}. The first is the four-cycle count; the second is the cubic Gram trace divided by 22. In lexicographic pair order the latter are
* b=4: (99,93,93,99,99,99,141,141,99,99).
* b=7: (141,93,93,99,93,93,99,141,99,99).

This is a finite geometric seam/observer result, not an equivalence with unmarked tournaments or a global positivity theorem.

## Retain the ray partition, not the ray names

[Rainbow pentagon read](https://github.com/eliottcassidy2000/math/blob/f0fcdf5b59441a9baeb63446aff547c578a4b578/research/grassmann_marked_pair_graph_rainbow_pentagons_escape_aliases_20261214.md): count closed passages that visit all five rays without repeats. The ordinary fifth walk traces tie in the F₂₃ example, but the normalized rainbow counts are 76 and 74. The same signed difference appears in the scalar fifth correction coefficient for this pair and two independent pairs over F₃₇. The matches are exact examples, not a general identity.


## Equal pair graphs can hide a golden four-ray return

Over F₅₉ take the four normals (x,y,x+y,x+λy) with λ=3 or 25. The latter is golden since λ²−λ−1=0. For every named pair of rays, the entire exceptional bipartite graph is abstractly isomorphic in the two banks, even if the two shores are distinguished. In lexicographic pair order the gain-ratio orders are (29,58,29,29,58,29) for both. A pair graph is precisely a disjoint union of (q−1)/ord(g) cycles of length 2 ord(g), so every separate pair's spectrum, Gram traces, and Smith form agree. Each ray's site relabeling is allowed to be different for each pair here.

Yet the full joint graphs have different ordinary fourth traces, 264·58 and 280·58, and the counts of rainbow quadrilaterals per scale in the three orders (0123,0132,0213) are (0,0,0) and (0,2,0). Thus no relabelings consistent across all rays can realize these pair isomorphisms. The scalar difference for this example is also 2(z−1)^4 by the four-direction census. These are differences of independently specified observers, not a claim that the two quantities agree in all fields.

Code to replay the pair orders and ordinary traces:

```js
const data = function test(p,l){const n=[[1,0],[0,1],[1,1],[1,l]],N=p-1;let inv=a=>{let b=1;for(let i=0;i<p-2;i++)b=b*a%p;return b};let d=(i,j)=>(p+n[i][0]*n[j][1]-n[i][1]*n[j][0])%p;let s=(i,j)=>i===j?[]:[0,1,2,3].filter(k=>k!==i&&k!==j).map(k=>d(i,k)*inv(d(j,k))%p);let M=[0,0,0,0,0];for(let k=3;k<=4;k++){let rec=(path,a)=>{if(path.length===k){M[k]+=s(path.at(-1),path[0]).filter(x=>x*a%p===1).length;return;}for(let j=0;j<4;j++)for(let x of s(path.at(-1),j))rec([...path,j],a*x%p)};for(let i=0;i<4;i++)rec([i],1);}let counts=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let [a,b]=s(i,j);let c=a*inv(b)%p,n=1,z=c;while(z!==1){n++;z=z*c%p;}counts.push(n)}return{M,counts}};
for (const lambda of [3,25]) console.log(data(59,lambda));
```

## Even the glued hit matrix can hide the additive chart

[Sharp colored comparison criterion and one-successor repair](https://github.com/eliottcassidy2000/math/blob/61d5c64407530415e7b45f641c7765799b68c57e/research/grassmann_coherent_ray_hit_law_power_alias_and_additive_repair_20261214.md): coherently glue all hit equations, not just two-site probabilities. The resulting chart detects the labeled multiplicative gain group but admits a common power relabeling. Over F₄₇ this identifies the full hit laws of projectively inequivalent cross-ratios 6 and 14. Mark successor on just one ray, including zero; the gain loops then supply translates by their prime-field span and force a field automorphism on the generated subfield. Multiple marked translations leave an exact free-orbit count over their span. Successor and one multiplication by an extension generator force full-field Frobenius comparisons.
