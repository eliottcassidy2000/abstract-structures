# A single Gold32 interval forces the whole convex hull

The [minimal isometric bridge register](https://github.com/eliottcassidy2000/math/blob/a6884d2b0b5cd0805273769d138170e8b6f134da/research/elliptic-gold32-minimal-geodesic-bridge-register.md) keeps a shortest path between every pair, not every shortest path. In fact one pair of *optimal* endpoints forces every missing vertex of the ambient geodesic convex hull.

Use labels A,B,C,D,E,F for 340,543,1564,782,603,1865, respectively. The chart-57 bank (and the chart-56 core with its fixed singleton removed) contains the orders [AB]CD[EF], [ACD][BEF], and ACBD[EF]; brackets permit all permutations. These are 4+36+2 orders. Every one has A,C,D preceding E,F. Conversely the optimal orders BACDEF and DCAFEB agree on exactly those six comparisons: all nine others are reversed. In the adjacent-transposition permutohedron, distance is the number of reversed comparisons, and u is in the interval between s and t exactly when it respects every comparison on which they agree. Therefore this single interval is the set defined by those six inequalities. The six inequalities are also convex (no geodesic may flip a comparison its endpoints agree on). So the interval is exactly the full convex hull. Its 72 orders come from independently ordering A,C,D and E,F in a five-letter concatenation, then freely inserting B: 3!·2!·6. The bank omits 30 of these.

At chart 55, append opposing tail orders GH and HG to the same endpoints. The constraints put the tail after the core and impose no relative order on G,H. Hence the hull is the core hull times an edge: 144 vertices rather than the 84-vertex bank. At chart 56 the fixed singleton means the hull count remains 72.

## Path mass as a stricter test than distance

For the stated core antipodes the distance is 9 in both environments. Restricting to the tiny bank keeps exactly **140 of 471** shortest paths. The recurrence in the replay counts paths toward the target in decreasing distance; no relaxed-score model is assumed for the ambient count. At chart 55 the opposite tail orientation supplies a single independent move, which can be inserted in any of ten places, so these counts become 1,400 and 4,710. These are ambient-path counts, not path counts for the larger first-relaxation graph. The test separates shortest-path existence, path mass, and closure under all shortest paths.

## Transfer tests

- [Frieze/carry archive](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md): traces forget an extension coordinate. Here the shortest distance similarly forgets the route count; retain the directed target-layer adjacency, not just the layer index, and the recurrence recovers it.
- [Pair-contraction archive](https://github.com/eliottcassidy2000/math/blob/8bfa4ef372426a2b87c81acc5673ee1cb80bdd7e/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/cube_transfer.py): route positions for the independent tail flip give an exact shuffle factor, much as independent coordinate choices contribute the binomial multiplicities in its cell count. If a relaxed rule couples the tail to a core comparison, this factor is a falsifiable first check.
- [Toothpick symmetry correction](https://github.com/eliottcassidy2000/math/blob/e30c89e9fcdcec937dd5d2a816491254a266edec/05-knowledge/results/session149_tournament_spectrum_20261103/toothpick/CORRECTION.md): swapping names G and H preserves the unmarked bank, but exchanges the two ordered antipodal lifts. The factor ten counts interleavings for *fixed opposite tail states*, not a bijection of fixed points or an orbit-size argument.

For Gilbreath, a concrete related observer test is a single unequal adjacent swap in an interior half-gap bit row. Over F₂ the changed input is a translated 1+X. After depth d, its difference is a translated (1+X)^(d+1), of weight 2^popcount(d+1) before boundary clipping. At d=2^k−1 the swap has only two witnesses, although the endpoint gap sum is unchanged. Thus a two-witness parity disruption cannot itself certify that the swapped input is an allowed consecutive-prime block, or that the integer wall behaves the same.

```js
(() => {
const perm = s => s.length ? [...s].flatMap((c,i) =>
  perm(s.slice(0,i)+s.slice(i+1)).map(w=>c+w)) : [""];
const bank = new Set([
  ...perm("AB").flatMap(a=>perm("EF").map(b=>a+"CD"+b)),
  ...perm("ACD").flatMap(a=>perm("BEF").map(b=>a+b)),
  ...perm("EF").map(b=>"ACBD"+b)
]);
const full=perm("ABCDEF"), s="BACDEF", t="DCAFEB";
const dis=(u,v)=>[...u].reduce((n,a,i)=> n+[...u.slice(i+1)]
  .filter(b=>v.indexOf(a)>v.indexOf(b)).length,0);
const nbr = u=>[...u.slice(1)].map((_,i)=>u.slice(0,i)+u[i+1]+u[i]+u.slice(i+2));
const I = full.filter(w=>dis(s,w)+dis(w,t)===dis(s,t));
const dp = S => {
  const seen = new Map([[t,1]]);
  for (const w of [...S].sort((u,v)=>dis(u,t)-dis(v,t))) if(w!==t)
    seen.set(w,nbr(w).filter(v=>dis(v,t)+1===dis(w,t))
      .reduce((sum,v)=>sum+(seen.get(v)||0),0));
  return seen.get(s);
};
const actual=[bank.size,I.length,I.filter(x=>bank.has(x)).length,
  dis(s,t),dp(full),dp(bank)];
if(actual.join()!=="42,72,42,9,471,140") throw Error(actual);
return actual;
})()
```
