# Even the full fence inventory can hide the weight-three join

The [optimal-tree factorization](https://github.com/eliottcassidy2000/math/blob/fefad9ee11bf2bc8f1390f56d278574f3f95af43/research/gilbreath-minimum-fence-spanning-tree-count-and-seam-law.md) makes the full 24-vertex transposition chart and the [weight-three choice](https://github.com/eliottcassidy2000/math/blob/6568c50c61d9da46db22d4d8c01a2d6b4b9590c4/research/euler-gilbreath-minimum-fence-high-edit-inventory-law.md) independent. The latter contributes either {29,61,67} or {29,67,71}, of probabilities 1/3 and 2/3. Neither the single-prime laws nor the [joint nested law](https://github.com/eliottcassidy2000/math/blob/b5a24992cb7701c148bca1ae6a65ac26ac161b4b/research/shannon-gilbreath-full-permutation-fence-tree-young-marks.md) answers whether the **exact total named-prime edit counts**, pooled over all weights, recover that choice.

They do not. Fix the identity assignment v in the full chart on primes 41,53,61,71, and take any spanning tree S of the chart with v deleted. In one optimal full tree add v by the swap (41,71) and use the high contribution with 61. In the other add v by (41,61) and use the high contribution with 71. The two full inventories agree coordinate by coordinate; every other Kruskal factor can stay fixed. Replacing pivot 41 by 53 gives a second disjoint set of paired outcomes.

In fact, under the uniform optimal-tree law, every prediction of the weight-three choice from the full inventory has error at least **13711477/339738624** (about 4.04%). Fix S and all other factors. In each of the two pairs an observer misses at least the smaller prior mass, equal to the other-factor mass times 1/(3 τ(G)). Sum over τ(G-v) choices and the two pivot pairs. The bound is 2τ(G-v)/(3τ(G)); this is a lower bound, not the optimal Bayes error. The same argument works for any independent pair of choices where changing the heavy factor replaces a token and a common-pivot leaf swap in the light factor replaces it back.

Exact counts, by integer cofactors on the full and vertex-deleted transposition graph:
```js
const perm = a => a.length ? a.flatMap((x,i) =>
  perm(a.filter((_,j)=>i!==j)).map(v=>[x,...v])) : [[]];
const V=perm([41,53,61,71]);
function tau(V){
  const L=V.map(()=>V.map(()=>0n));
  for(let i=0;i<V.length;i++)for(let j=0;j<i;j++)
    if(V[i].filter((x,k)=>x!==V[j][k]).length===2){
      L[i][i]++;L[j][j]++;L[i][j]--;L[j][i]--;
    }
  const M=L.slice(0,-1).map(v=>v.slice(0,-1));
  let d=1n;
  for(let k=0;k<M.length-1;k++){
    const v=M[k][k];
    for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)
      M[i][j]=(v*M[i][j]-M[i][k]*M[k][j])/d;
    d=v;
  }
  return M.at(-1).at(-1);
}
if(tau(V)!==22799473113563136n || tau(V.slice(1))!==1380242467848192n)
  throw Error("tree cofactors");
```

Three archive comparisons:
- [Spectral projections of the arc-flip hypercube](https://github.com/eliottcassidy2000/math/blob/2c2e4917d0f26d05404960fe766560bafb23385f/05-knowledge/results/spectral_projections_s191.out): dropping the weight of a move loses a direction, just as throwing away a Walsh degree loses its modes. This leaf witness proves loss directly, without assuming a quotient is lumpable.
- [Induced tournament face decks](https://github.com/eliottcassidy2000/math/blob/dc94746b6bab8afdbeea8289f1eeff4f1d250d9c/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md): a labeled higher deck can be double-counted onto lower faces. Here recording (weight, prime) projects onto prime counts; one weight-three coordinate, namely prime 61, already repairs this loss.
- [Syracuse frequency-one renewal](https://github.com/eliottcassidy2000/math/blob/07556da4787b7605016682334d57622e008178b6/01-canon/theorems/THM-4519-frequency-one-coefficient-carries-the-renewal-series.md): keeping the renewal level separates contributions that otherwise arrive in the same coefficient. The elementary edit analogue is to give weight-three and weight-two contributions separate polynomial variables before pooling.

This is a finite obstruction about optimal CRT composite fences, not a result about occurrence of the protected primes or a proof of Gilbreath.
