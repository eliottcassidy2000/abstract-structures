# Sharp fault budgets for the balanced Petersen tile readout

The [second six-label chart](https://github.com/eliottcassidy2000/math/blob/95b9f40e61ec3e00cc49d8fb94007bd64a0a0b61/research/petersen-checkerboard-tile-graph-is-second-line-k6.md) identifies the 15 balanced tile weights as the vertices of L(K6), and each chosen repair reads the sum of the two incident weights. Weights can be arbitrary rationals. If there are e erased reads at known locations and t wrong reads at unknown locations, put d=e+2t+1. The sharp minimum number of distinct reads is

| d | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Reads | 15 | 16 | 23 | 30 | 38 | 45 | 53 | 60 |

No bank works for d>8. In particular 16 is sharp for one erasure and 23 is sharp for one unknown wrong answer.

**Lower bound.** For arbitrary errors and erasures, codewords must differ in at least d positions: otherwise an erasure set can hide up to e differences and the remaining differences can be split between two error sets of size at most t, producing one common report. Conversely distance at least d rules out that ambiguity. Deleting any d−1 coordinates must therefore leave an injective map, so at least 14+d coordinates are needed. A change concentrated at vertex v affects exactly its incident reads; every vertex must have degree at least d. Thus at least ceil(15d/2) reads are needed, and d≤8.

**Upper bound.** Each bank below has the larger of the two lower bounds. It also has all nontrivial cuts of size at least d and needs at least d edge deletions before it becomes bipartite. The latter number is the number of edges minus its maximum cut. The replay checks these two facts over all cuts, exactly, for each bank. After removal of at most d−1 edges, the retained graph is connected and has an odd cycle. A vector in the kernel must alternate signs along edges, so the odd cycle forces it to vanish on that cycle and hence everywhere. This proves the required distance. It also gives a decoder: discard any candidate error positions, reconstruct from the surviving equations, and retain the unique output within the allowed disagreement budget.

The complete second six-label graph has eight neighbors at each vertex; the optimal banks need not be the same nested sequence. The result does not apply to arbitrary unbalanced drawing weights or replace the 65-weight atlas for all minimal repairs.

Archive parallels: [moving elliptic palettes](https://github.com/eliottcassidy2000/math/blob/2d009221c70a07885111cc90bafa5a286292f05d/05-knowledge/results/kaczynski_elliptic_moving_palette_hypergraph_covers_20261211.md) distinguish alternative options from mandatory reads; [Petersen integer-flow exits](https://github.com/eliottcassidy2000/math/blob/e2d995a66342d88d6bd15a1e2916586cd614891a/05-knowledge/results/petersen_kuratowski_flow_triangles_20261128/README.md) illustrate why a surviving cycle matters beyond connectivity; [eight-plane Hodge reductions](https://github.com/eliottcassidy2000/math/blob/c1d8acdbc868506b37e0d0ed8710b2d132cadf8d/research/hodge-eight-plane-upstream-handoff.md) give a contrasting example of rank exclusion that depends on the specified columns. None is used as a conjectural premise.

## Exact certificate

```js
const V=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V.push([i,j]);
const E=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)if(V[i].some(x=>V[j].includes(x)))E.push([i,j]);
const C=[[4,9,10,17,23,28,33,36,42,43,44,45,46,49,58],[1,4,9,10,17,23,28,33,36,42,43,44,45,46,49,58],[0,1,7,10,14,16,17,20,21,22,25,30,33,34,39,41,44,46,48,49,53,55,58],[0,2,3,6,9,11,13,15,17,19,20,21,27,28,30,31,33,37,38,41,44,45,47,48,50,53,54,55,56,57],[0,2,3,6,7,10,11,12,13,15,17,18,19,20,23,24,25,26,27,29,30,31,34,35,36,37,39,42,44,45,47,48,49,51,53,55,57,59],[2,3,4,5,6,7,9,10,11,12,13,14,15,16,17,18,19,20,21,22,25,26,27,30,31,32,33,37,39,40,42,43,44,45,46,48,49,51,52,53,54,56,57,58,59],[0,1,2,3,4,5,7,8,9,10,11,12,14,15,16,17,18,19,22,23,24,25,26,27,28,29,30,31,32,33,34,36,37,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,59],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59]];
for(let i=0;i<C.length;i++){
 const d=i+1,S=C[i].map(j=>E[j]),m=Math.max(14+d,Math.ceil(15*d/2));
 if(S.length!==m||new Set(C[i]).size!==m||S.some(e=>!e))throw Error("size");
 let lo=Infinity,hi=0;
 for(let a=1;a<1<<14;a++){
  let k=0;for(const [x,y] of S)if(((a>>x)^(a>>y))&1)k++;
  lo=Math.min(lo,k);hi=Math.max(hi,k);
 }
 if(lo<d||m-hi<d)throw Error("distance certificate");
}
```
