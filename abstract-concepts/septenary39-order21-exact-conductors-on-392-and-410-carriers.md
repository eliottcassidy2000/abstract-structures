# Exact nonnegative normalizer scale semigroups on the 410- and 392-row Fano carriers

The named [target-specific carriers](https://github.com/eliottcassidy2000/math/blob/0c9f2a7768158a8971ace5d8bd5fd9d37ce59efd/research/septenary39-target-specific-carrier-392-and-first-seed-twelve.md) have positive seeds at 12 and 16 and signed scale-one corrections. Under order-21 Singer-normalizer symmetry, allowing repeated rows, their first scales in residue order modulo their seed are:

| Carrier | Modulus | Residue minima |
|---|---:|---|
| 410 rows | 12 | 0,49,38,39,16,41,42,19,20,33,46,23 |
| 392 rows | 16 | 0,305,258,131,84,309,262,135,120,313,266,219,60,317,270,159 |

A scale is attainable precisely when it is at least its listed residue minimum. Adding the seed proves sufficiency, and ascending exact enumeration proves that no smaller member of the corresponding residue class works. The last missing scales are **37** and **301**, so the first consecutive tails start at **38** and **302**. The first odd scales are **19** and **131**. The unique minimal generator lists (discard any value expressible as a sum of earlier generators) are [12,16,19,20,23,33,41] and [16,60,84,131,135,159,258,305,309,313,317].

## Exact computation

Use the [bounded normalizer method](https://github.com/eliottcassidy2000/abstract-structures/blob/f84455cfe846c8c7b3449195e7f559400812b179/abstract-concepts/septenary39-normalizer-positive-minimum-on-490-row-pools.md). The two carriers give 26 and 24 orbit coefficients. Their upper bounds are at most twice the candidate scale, hence below the modulus 1009 throughout (up to 317). Gaussian elimination enumerates just the free coordinates within exact bounds; suffix residue sets prune only impossible branches and every accepted lift is checked after expanding its orbits against all 1,225 marked transport cells. The scan used 203 and 157,154 recursive nodes. Scope: fixed supports and this subgroup only. This does not bound unrestricted width 39 nor the first asymmetric positive scales on either support.

## Archive transfers

- [Hurwitz–Markov–Pell cannonball](https://github.com/eliottcassidy2000/math/blob/ddbf1758aca015e90d65d3832e2d98413f37763b/07-reflections/lrc14-hurwitz-markov-pell-cannonball-codex-s243.md): an intermediate coordinate is not identified by its outer numbers; here each residue needs its own least attainable scale, not just the seed and signed gcd.
- [Schur-triple inverse](https://github.com/eliottcassidy2000/math/blob/9581dc0c5f88a993cfa3d4589de91173442da9e3/01-canon/theorems/THM-730-schur-triple-inverse-AP-maximizes-additive-triples.md): the extremal additive structure only becomes visible once the actual sum relation is retained. Here the generator lists are derived by testing decompositions, not by treating every residue minimum as a new generator.
- [Petersen via the reduced pentagon](https://github.com/eliottcassidy2000/math/blob/b75f4939293794c04521a88a0dd4b620621f034a/04-computation/experiments/kuratowski_petersen_20261018/petersen_mod2_and_unit_sum.out): check the named incidence again after expanding the representation; here every accepted orbit solution is lifted and verified on the full triple table.

## Replay

Use the bounded normalizer note setup through the definitions of B, TT and XX. Use its bound function with the starting cap 500 replaced by 1008. Then:

```js
const sets=[
[12,["1342756","2143576","1234657","1235476","1254637","1275463","1367452"]],
[16,["2143576","1234657","1275463","1543276","1237654","1247356","1256437","1367452"]]];
const report=sets.map(([seed,K])=>{
const P=new Set(K.flatMap(k=>GA.map(g=>act([...k].map(Number),g).join(""))));
const U=B.map((_,i)=>i).filter(i=>P.has(B[i].key));
const found=new Map([[0,[0,[]]]]);let nodes=0;
for(let d=1;d<=317&&found.size<seed;d++)if(!found.has(d%seed)){
const r=bound(U,d);nodes+=r.nodes;
if(r.sol)found.set(d%seed,[d,r.sol]);}
for(const [d,sol] of found.values()){const cnt=Array(1225).fill(0);for(const [key,w] of sol)for(const q of B.find(x=>x.key===key).orbit){if(!P.has(q.join('')))throw Error('out of support');for(const i of cells(q))cnt[i]+=w;}if(cnt.some((v,i)=>v!==d*desired[i]))throw Error('full transport mismatch');}
return {seed,rows:P.size,cols:U.length,nodes,apery:[...found].sort((a,b)=>a[0]-b[0])};});
console.log(report.map(a=>a.apery.map(x=>x[1][0])));
```
