# The 32-site cut spectrum tracks a separate split-edge budget

Extend the [double-tournament spectrum](https://github.com/eliottcassidy2000/math/blob/9903d14f4c587ac33d171a362673f93b3ce952e9/research/gilbreath_two_sheet_double_tournament_exact_price_spectrum_20261214.md). Call a seed pair split if its plus and minus columns use opposite arrows. Let m count split pairs. Delete the split pairs and orient each other pair in the common direction, making a simple oriented graph H on the five seed labels. If b_i is its outdegree minus indegree, then the combined sheet degree is 4+b_i. Thus the exact cut price is 320+8R with R=max b_i−min b_i. This separates a count of changed placements from the arrangement of the remaining directed edges, even though all folded forms stay fixed.

## Sharp upper envelope for every odd seed order

For t≥5 odd, fix m and let e=binom(t,2)−m. In b_A−b_B a retained edge can contribute at most 2 if it is AB, at most 1 if precisely one endpoint is A or B, and 0 otherwise. The maximum is therefore 0 when e=0 and min(e+1,2t−2) otherwise. To attain it, keep AB, then as many as possible of the 2(t−2) edges incident to exactly one of A,B. Orient them out of A and into B. If more edges are required, put them entirely among the other vertices. This attains the bound regardless of those additional orientations. In particular the exact largest 32-site price is 384 when at most three pairs split, then drops by eight with each additional split until nine have split. All ten split gives price 320.

## Complete refined spectrum at t=5

An exhaustive check of the 3^10=59,049 oriented retained-edge patterns gives these degree ranges:

| Split pairs | Attainable ranges R |
|---:|---|
| 0 | 0,4,6,8 |
| 1–2 | 2,3,4,5,6,7,8 |
| 3 | 0,2,3,4,5,6,7,8 |
| 4 | 0,2,3,4,5,6,7 |
| 5 | 0,2,3,4,5,6 |
| 6 | 0,2,3,4,5 |
| 7 | 0,2,3,4 |
| 8 | 2,3 |
| 9 | 2 |
| 10 | 0 |

The zeros admit a separate proof: balance requires an even degree at every vertex of the retained graph, and every such graph can be oriented around its Euler circuits. Since K₅ has even degrees, this is equivalently that the split-edge graph have even degrees. The possible sizes of even-degree subgraphs of K₅ are 0,3,4,5,6,7,10: triangles, four-cycles, and five-cycles supply the lower cases, and complementation gives their reflected sizes. Sizes 1 and 2 cannot occur because the shortest cycle is length 3. For zero splits, all b_i are even, so no odd range occurs; range 2 would be range 1 in the ordinary tournament score and is impossible.

```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const spectra=Array.from({length:11},()=>new Set());
for(let c=0;c<3**10;c++){
 let q=c,m=0,b=Array(5).fill(0);
 for(const [i,j] of E){const u=q%3;q=Math.floor(q/3);m+=u===1;b[i]+=u-1;b[j]-=u-1;}
 spectra[m].add(Math.max(...b)-Math.min(...b));
}
console.log(spectra.map(s=>[...s].sort((a,b)=>a-b)));
```

This resolves a marked sheet-arrangement question for a symbolic panel, not for the true prime wall. The same edge distinction recalls the four-vertex XOR chart: replacing two physical comparisons by their parity forgets the arrangement which controls the next price.
