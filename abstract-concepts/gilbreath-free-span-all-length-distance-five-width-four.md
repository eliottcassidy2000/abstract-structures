# Trusted-span distance five at every L≥6, sharp width four

For L≥6 half-gaps, exact trusted total span, and unrestricted positive tapes, distance-five correction (e.g. two arbitrary lies) has exact fixed cost ceil(5L/2) and exact maximum paid length four. They can be attained simultaneously. This is a general construction following the [actual-prime 5–11 table](https://github.com/eliottcassidy2000/math/blob/19ca2ef8946f2751912c5067fdec432aec9f4b00/research/fermat-gilbreath-all-fixed-fault-frontiers-five-through-eleven-gaps.md), not a proof of actual-prime necessity at all longer lengths.

Use [Weil's all-length cubic bank](https://github.com/eliottcassidy2000/math/blob/ccd134338d6ea05b6e9ba1f907ae68550aff78b2/research/weil-gilbreath-trusted-span-all-length-short-interval-optimum.md), which uses only lengths 1–2 and costs ceil(3L/2). Add one spanning Hamilton cycle after fusion of 0,L, using only physical lengths 3 and 4. Its L reads are distinct from the cubic bank and it contributes at least two crossing reads to every nontrivial cut. Thus the union has cut distance at least five.

A seed physical path begins at 0, ends at L with penultimate L−3, visits each site exactly once, and uses jumps 3–4. Delete only the terminal endpoint and append L,L+3,L+6,L+2,L+5,L+1,L+4,L+7 in that order. This visits each new site once, preserves jumps 3–4, and ends again with penultimate newL−3. The length grows by seven. The following seven seeds cover all residue classes and hence every L≥18, as well as 7,14,15,16:
```js
const seeds={"7":[0,3,6,2,5,1,4,7],"15":[0,3,7,4,1,5,2,6,9,13,10,14,11,8,12,15],"16":[0,3,7,10,14,11,15,12,8,4,1,5,2,6,9,13,16],"18":[0,3,7,10,14,17,13,16,12,9,6,2,5,1,4,8,11,15,18],"19":[0,3,7,10,6,2,5,1,4,8,11,15,18,14,17,13,9,12,16,19],"20":[0,3,6,2,5,1,4,8,11,7,10,13,9,12,16,19,15,18,14,17,20],"24":[0,3,6,2,5,1,4,8,12,9,13,16,20,23,19,22,18,15,11,7,10,14,17,21,24]};
for(let [k,v] of Object.entries(seeds)){
 const L=+k;
 if(v.length!==L+1||new Set(v).size!==L+1||Math.min(...v)!==0||Math.max(...v)!==L||v[0]!==0||v.at(-1)!==L||v.at(-2)!==L-3||v.slice(1).some((x,i)=>![3,4].includes(Math.abs(x-v[i]))))throw Error('seed');
}
```
For the remaining L=6,...,11 use the pinned finite certificates in Fermat's theorem. The three new exceptional lengths 12,13,17 have these explicit graphs; the replay verifies all cuts, with 0 and L fused.
```js
const special=[{"L":12,"E":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5],[3,4],[3,6],[4,8],[5,7],[5,8],[5,9],[6,7],[6,8],[6,9],[6,10],[7,9],[7,10],[7,11],[8,10],[8,11],[9,10],[9,11],[10,11],[11,12]]},{"L":13,"E":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5],[3,4],[3,5],[4,6],[5,6],[5,7],[6,7],[6,8],[6,10],[7,9],[7,10],[7,11],[8,9],[8,10],[8,11],[8,12],[9,11],[9,12],[9,13],[10,11],[10,12],[11,12],[12,13]]},{"L":17,"E":[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[2,5],[3,4],[3,5],[4,6],[5,6],[5,7],[6,7],[6,8],[6,9],[7,8],[7,9],[7,10],[8,9],[8,10],[8,11],[9,10],[9,11],[10,12],[10,14],[11,13],[11,14],[11,15],[12,13],[12,14],[12,15],[12,16],[13,15],[13,16],[13,17],[14,15],[14,16],[15,16],[16,17]]}];
for(let {L,E} of special){
 if(E.length!==Math.ceil(5*L/2)||Math.max(...E.map(([a,b])=>b-a))!==4)throw Error('size/width');
 for(let s=1;s<1<<(L-1);s++){
  let h=i=>i===0||i===L?0:(s>>(i-1))&1;
  if(E.filter(([a,b])=>h(a)!==h(b)).length<5)throw Error('cut');
 }
}
```
The unrestricted singleton-cut perturbation forces degree at least five at all L contracted vertices, and site 1 has at most four possible incident reads at maximum width three. This pays both lower bounds without assuming reconstruction of the full tape. The known saturated case L=5 uses a different budget.

Three archive transfers: [cyclic-temperature coordinates](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/coordinates-for-the-continuum-cyclic-temperature-and-the-cycle-spectrum-boxeph-S199.md) suggests a composable carrier instead of enumerating arbitrarily large graphs; [merged-metagraph eigenvectors](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/eigenvalues-of-the-merged-metagraph.md) suggests keeping independent spanning structures rather than a single spectral scalar; [the mixed Catalan narrow-cell closure](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/jc2-catalan-mixed-thickening-degree-six-exact-closure-20260818.md) suggests explicitly closing the exceptional finite sizes. This is a proof about fixed interior observers, not Gilbreath's leading wall.
