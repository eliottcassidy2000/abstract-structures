# First 25: square-sum seams and a triangular pentagon

Let G_n have vertices 1 through n and join distinct vertices whose sum is a square. The exhaustive replay below counts Hamilton paths up to reversal and retains the endpoints. For n=1 the singleton is counted once; for n=2 through 25, the only nonzero counts are:

| n | count | unordered endpoint pairs |
| --- | ---: | --- |
| 15 | 1 | 8–9 |
| 16 | 1 | 8–16 |
| 17 | 1 | 16–17 |
| 23 | 3 | 18 paired with 2, 9, 22 |
| 25 | 10 | 18 paired with 2, 3, 4, 8, 9, 10, 11, 13, 22, 23; once each |

**Seam test.** In G_25 the neighbors of 25 are 11 and 24. An endpoint 25 would leave a path in G_24, which the exact census rules out. Thus suppressing the internal 25 gives a bijection onto Hamilton paths of G_24 with one extra marked edge {11,24}; every such path uses the new edge. Its endpoints sum to 35, so adding an ordinary square-sum edge is not what happened. Vertex 18 has only neighbor 7 and is the mandatory endpoint. All ten paths include 11–25–24–q (up to reversal); q=1 leads to endpoints {3,8,10,23}, and q=12 leads to {2,4,9,11,13,22}. The two seams compose square reflections R_s(x)=s−x as R_25 R_49 R_36 or R_36 R_49 R_36. They send 11 to 1 and 12 respectively. For G_24, supposing 24 is an endpoint would require a G_23 path ending at 1 or 12; neither occurs. Its internal alternative contracts to {1,12}, and that marked edge admits no Hamilton path in the augmented G_23. This explains why the graph can gain a vertex and lose all Hamilton paths. Neither seam result is an asymptotic square-sum theorem.

**The first odd cycle is a pentagon, and its vertices are the first five triangular numbers.** A bipartition of G_14 is {1,2,4,6,9,11,13} versus {3,5,7,8,10,12,14}; checking the square reflections verifies it. In G_15 the cycle is 1–3–6–10–15–1. For T_j=j(j+1)/2, successive sums are T_j+T_(j+1)=(j+1)^2. The closing edge after an index gap d requires
`(2m-(2n+d+1))(2m+(2n+d+1))=d^2-1`.
At d=2 the only positive factor pair 1·3 gives no n≥1. At d=4, pairs 1·15 and 3·5 give just n=1 among positive starts. For every even d≥4 the pair 1·(d²−1) gives n=(d²−2d−4)/4≥1, yielding a cycle of length d+1 through consecutive triangular numbers. Chords may occur at larger sizes. This explains an actual 3→5 threshold on this carrier, without identifying the infinite graph with a degree-2 Moore graph. Also G_25 contains no triangle: test the triples of distinct sums in {4,9,16,25,36,49} via the recovered vertices (s+t−u)/2, (s+u−t)/2, (t+u−s)/2. Thus triangular-number vertices and graph triangles are different objects.

**Collatz overlay.** Independently, the first ordinary-step strict descent from each seed 1,…,25, recorded as step:landing, is
`– 1:1 6:2 1:2 3:4 1:3 11:5 1:4 3:7 1:5 8:10 1:6 3:10 1:7 11:10 1:8 3:13 1:9 6:11 1:10 3:16 1:11 8:20 1:12 3:19`.
The budgets count different events. The endpoints 8 and 9 of the unique 15-path split into one-step halving and three-step descent. Collatz closure needs both actual prefix parity and return, just as the square-reflection composition needs actual intermediate vertices and not only a product endpoint.

**Three archive comparisons.**
- [October Collatz/frieze prefix carries](https://github.com/eliottcassidy2000/math/blob/f59a7549b08467551bab01b099de3c546d04d1f9/05-knowledge/results/frieze_collatz_reset2_20261007.md): an endpoint matrix cannot certify legal intermediate addresses. A square-sum word can likewise be realized only if every induced vertex is in range and the Hamilton word also avoids repeats; the two licensed seams above satisfy both.
- [Mondrian pinwheel factor pairs](https://github.com/eliottcassidy2000/math/blob/f59a7549b08467551bab01b099de3c546d04d1f9/research/mondrian-pinwheel-rational-factor-pair-classification.md): completing a real layout to a rational one is a square-discriminant condition. Here a locally glued triangular chain closes only if the exact factorization has the parity and positive-start pins.
- [July fixed-offset toothpick ray](https://github.com/eliottcassidy2000/math/blob/f59a7549b08467551bab01b099de3c546d04d1f9/01-canon/theorems/THM-1127-four-comb-toothpick-self-similarity.md): distinguish a one-parameter fixed-offset law from a universal statement. The triangular-chain family certifies each fixed even d explicitly; it does not fill arbitrary square-sum orders.

## Exact enumeration

The recursion tries every unused square-neighbor at each position and accepts only a full path; every nontrivial path is counted in its smaller-endpoint orientation.

```js
const isSquare = x => Number.isInteger(Math.sqrt(x));
function census(n) {
  const a = Array.from({length:n}, (_,i) =>
    Array.from({length:n}, (_,j) => j).filter(j => i!==j && isSquare(i+j+2)));
  const paths = [];
  function walk(p, used) {
    const v=p.at(-1);
    if (p.length===n) {
      if(n===1 || p[0]<v) paths.push(p.map(j=>j+1));
      return;
    }
    for(const j of a[v]) if(!(used&(1<<j))) walk([...p,j],used|(1<<j));
  }
  for(let i=0;i<n;i++) walk([i],1<<i);
  return paths;
}
for(let n=1;n<=25;n++){
  const ps=census(n);
  console.log(n,ps.map(p=>[p[0],p.at(-1)]));
}
const split = {1:[],12:[]};
for(const p0 of census(25)){
  const p=p0[0]===18?p0:[...p0].reverse();
  const i=p.indexOf(24), side=[p[i-1],p[i+1]].find(v=>v!==25);
  split[side].push(p.at(-1));
}
console.log(split);
```
