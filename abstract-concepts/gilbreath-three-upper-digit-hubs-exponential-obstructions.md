# Three upper digit hubs already give exponentially many minimal obstructions

Extend [Shannon's two-upper-hub theorem](https://github.com/eliottcassidy2000/math/blob/02110b4bc92924a327315434866f3f7b08b72daf/research/shannon-digit-two-extra-addresses-four-obstructions-all-dimensions.md). On {0,...,2^m+2}, m>=2, there are at least **9+2^m** inclusion-minimal subsets that need all m+1 physical digits. All are supported on one two-bit core and the individual unit petals outside it. The lower bound is exact in dimensions m=2,3,4 by exhaustive decision trees. No upper bound in higher dimensions is claimed.

## Duplication lemma

Write a candidate as (z,c), with d outer bits z and k core bits c, and impose supp(z)<=1. Let C_0 be the core labels at z=0 and C_i the core labels on petal z=e_i. If a petal type C_i already occurs at least twice, adding a new outer bit with that same petal type preserves whether the input is hard (needs every one of d+k digits).

A nonempty set is full-hard in zero dimensions. Otherwise it is full-hard iff for every bit both sides are nonempty and at least one side is full-hard on the remaining bits. The nonempty requirement matters: a fixed bit can be skipped. If d>=2, querying an outer bit and answering 1 fixes all other outer bits at zero; hence if the set is hard, the zero branch is hard. This proves one direction of the duplication lemma by deleting the added petal. Conversely, suppose the old set is hard. A core-bit query has a hard answer branch by hypothesis; in that branch the same at-least-two original petals remain identical (possibly both empty as types), so induction on total bits applies. For an outer-bit query, the positive branch is nonempty (each outer bit was nonconstant before duplication, and the new one copies a nonempty type). If the queried bit has the duplicated type, deleting it leaves the original family up to relabeling. If it has another type, its zero branch remains hard by induction applied after deletion. This covers every bit and completes the induction. The lemma tests skeleton-supported families, not arbitrary families with higher-weight z.

## Explicit minimal families for three hubs

Use d=m−2 outer bits. The core has the top bit h and two low bits. Represent the lower origin and each petal by a 4-bit mask on the two low bits, in ordinary binary order 0,1,2,3. A separate mask H on {0,1,2} specifies upper addresses at z=0,h=1. All petal labels have h=0, and there are no other points. In the list, O is the lower origin mask.

1. Three stars: (H,O,uniform petal) = (1,7,1), (2,11,2), (4,13,4).
2. Six forks: (H,O)=(3,13),(3,14),(5,11),(5,14),(6,7),(6,14), with every petal mask H.
3. Four uniform triple-hub families: H=7, O in {1,6,10,12}, every petal mask 7.
4. Four families for every nonempty subset I of the d **named** petals: H=7 and (O,T) in {(5,11),(10,11),(3,13),(12,13)}; mask T on I and 7 outside I.

All the displayed families are hard and inclusion-minimal. Check hardness after shrinking each petal multiplicity to min(count,2) by the duplication lemma. For minimality it suffices to check deletion of one vertex. If it modifies a petal of type T, all untouched types can be shrunk to at most two copies and the starting multiplicity of T can be shrunk to at most three (one is modified, two remain). If deleting at the origin, only the bound two is needed. Since the displayed families have at most two initial types, testing all displayed families through d=5 is therefore enough, even after a deletion introduces a new type. Across d=0,...,5 the exact tested list sizes were 13,17,25,41,73,137; all were hard and all their single deletions were nonhard. Named petals make the fourth family yield exactly 4(2^d−1) distinct sets. In total this gives 3+6+4+4(2^d−1)=9+2^m.

### Standalone finite checker for hardness and minimality

```js
function hard(A,bits){
  if(!bits)return A.length===1;
  if(A.length<=1)return false;
  for(let rem=bits;rem;rem&=rem-1){
    let q=rem&-rem;
    let x=A.filter(u=>u&q), y=A.filter(u=>!(u&q));
    if(!x.length||!y.length||(!hard(x,bits^q)&&!hard(y,bits^q)))return false;
  }
  return true;
}
for(let d=0;d<=5;d++){
  const tests=[];
  for(const [H,O,T] of [[1,7,1],[2,11,2],[4,13,4]])tests.push([H,O,...Array(d).fill(T)]);
  for(const [H,O] of [[3,13],[3,14],[5,11],[5,14],[6,7],[6,14]])tests.push([H,O,...Array(d).fill(H)]);
  for(const O of [1,6,10,12])tests.push([7,O,...Array(d).fill(7)]);
  for(let I=1;I<1<<d;I++)for(const [O,T] of [[5,11],[10,11],[3,13],[12,13]])
    tests.push([7,O,...Array.from({length:d},(_,i)=>I>>i&1?T:7)]);
  const h=1<<(d+2), B=2*h-1;
  for(const [H,...R] of tests){
    const A=[];
    for(let c=0;c<3;c++)if(H>>c&1)A.push(h+c);
    for(let j=0;j<R.length;j++)for(let c=0;c<4;c++)if(R[j]>>c&1)
      A.push(c+(j===0?0:1<<(j+1)));
    if(!hard(A,B)||A.some(x=>hard(A.filter(y=>y!==x),B)))throw Error("bad template");
  }
}
```

For independent small-domain exhaustion, index every subset by a word mask, compute D[subset] in increasing numeric order as zero on singleton or empty, and elsewhere as the minimum over splitting bits of 1+max(D[left],D[right]). Check all vertex deletions for minimality. With three extra upper addresses, the respective numbers of hard subsets for m=2,3,4 are 33,226,26,624. With four addresses the respective minimal counts are 32,48,80 and hard counts 101,661,74,576; no higher-dimensional claim for four addresses.

### Three archive comparisons

* [Golay winding resultants](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b): specifying a local diagonal does not fix a global winding class. Here petals with the same number of labels can encode different types; the proof compresses only equality of actual named types.
* [Tripartite inverse crossover](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1): an extra regime changes the form, not only the constant. A third upper hub allows a subset of named petals to choose between two types, unlike the fixed template count for two upper hubs.
* [Guard reset rank](https://github.com/eliottcassidy2000/math/blob/03e5684d45c69867ab28738b3c9d6b5d6ebcbba1/05-knowledge/results/session170_holonomy_homotopy_20261103/guards/NOTE.md): a pointed state retains information lost by the unpointed transfer. Here deleting one vertex creates a distinguished petal, so a two-copy hardness test needs up to a third original copy to check minimality.

These are terminal digit obstructions only. Which ones arise from a common exact Gilbreath driver history is a different reachability problem.
