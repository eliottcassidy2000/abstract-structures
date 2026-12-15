# The two-set spectrum narrows a hypothetical 51-pin Moore guard

Use [Kaczynski's corrected 51–56 budget](https://github.com/eliottcassidy2000/math/blob/259dc34fa9e9a65c54fe8fad48dd5f797ecac7d9/research/moore-57-51-pin-bound-repaired-without-girth-seven.md), [the overlap-credit estimate](https://github.com/eliottcassidy2000/math/blob/058e737851d1fb5519b5a13a41dbf2e57c3c6108/research/weil-moore-57-pin-lower-bound-51-overlap.md), and [the two-branch perfect matching](https://github.com/eliottcassidy2000/math/blob/b76408c41295c20f00cd89ff2ebcca69ad14e14d/research/moore-ferrers-two-move-hexagons-from-distance-two-cover.md). The [marked Hodge/Ferrers atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/140cbd49a5f7829ed49b56f76cdb391811acbd68/abstract-concepts/hodge-split-line-ferrers-marked-read-faults-and-odd-index.md) motivates keeping two named sets instead of reducing them to one size. This graph argument uses a hypothetical 3,250-slot guard, not the sextic or a Moore graph construction.

## Keeping the moved set in the Rayleigh test

Let M be the independent set of m moved centers and F the set of f surviving vertices after all pins, with average degree a. By definition there are *no* edges from M to F. The usual one-indicator spectrum estimate for F is a>=f/50−8. Instead use both actual indicators in the positive-semidefinite form

    B=A+8 I−J/50.

The constant eigenvalue of A is 57, and the other eigenvalues of A are 7 and −8, from A²=56I−A+J. Thus B is zero on constants and positive semidefinite. Its compression to the two indicators is

    [ 8m−m²/50       −mf/50             ]
    [ −mf/50         f(a+8)−f²/50      ].

Its determinant is nonnegative. For 0<m<400, dividing gives the sharper exact inequality

    a >= 8f/(400−m)−8.

At m=0 this is the old one-indicator estimate. This gain depends on the missing named block M–F, which would be lost if the same number of deletions were treated as arbitrary observations.

## Conditional feasible profiles at 51 pins

Let k=m+u be the full budget counting u unchanged pins, s the largest number of moved centers sharing one neighbor, and E the overlap charge Σ_x(max(0,|N(x)∩M|−1)). Assume each unchanged pin actually removes a further site; a useless pin is discarded. Then f=3250−58m−u+E. The following necessary conditions make an inexpensive numerical screen:

- Every pair of moved centers has exactly one common neighbor, so E satisfies m(m−1)/s<=E<=binom(m,2). A block of size s and its complement also give E>=s−1+s(m−s), because any other common-neighbor block contains at most one center from the largest one. Each cross pair charges one external center at its unique block.
- A free vertex loses at most one neighbor per pin, hence minimum degree >=57−k. Every overlapped deleted vertex still has at least 57−k neighbors in F, by the same star accounting, now putting its own pinned neighbors in singleton places and using girth five for their other contacts. Counting moved-star incidences from F yields a >=57−m−57u/f+(57−k)E/f.
- The three-path inequality f>=1+a+a(a−1)² uses no triangles, squares, or hexagons, and permits pentagons. For clarity, the path count upper bound is f(f−1−a); the stationary uniform-directed-edge walk and convexity of x log(x−1) give the lower bound fa(a−1)² at minimum degree at least two.
- If a root sees s moved centers, at least 57−k branch hubs remain. Each off-pencil pin removes at most one vertex in each of two *surviving-hub* branches, because the move is not adjacent to the hub and there is a unique common neighbor. An unchanged pin is no worse. Their perfect matching therefore retains at least 56−2(k−s) pairs. If k−s<=27 and at least two hubs survive, two pairs produce a hexagon. In particular s<=23 is necessary at k=51. This is a branch-registration check, not a regularity assumption.

The one-indicator cap 917 can be used as a starting bound; applying the stronger two-indicator inequality together with the others gives the following exact screen, computed by rational integer comparisons (necessary, not sufficient):

| Budget | Number of surviving (m,u,s,E,f) parameter tuples | Allowed (m,u) | s range | f range |
|---:|---:|---|---|---|
|50|0|none|—|—|
|51|481|(51,0)|6–12|673–777|
|52|1,683|(50,2), (51,1), (52,0)|5–13|593–780|

In particular the first remaining budget still must be all moves, but the old maxima 18 for s and 917 for f are now 12 and 777. No tuple in the table is asserted realizable. This does not change the conditional 51–56 repair interval or the open existence question.

## Three unrelated archive lenses

- [Icosahedral path-pair matrices](https://github.com/eliottcassidy2000/math/blob/b1ea84c714e5da417a5b4a0356ec92d12666e7cd/05-knowledge/results/session17_prime_shapes_20261020/F5_PATH_PAIR_ICOSAHEDRON.md): removing two zero-column rows of the marked product gives 576 options; deleting the diagonal gives 600. Here the obstruction similarly depends on an explicitly empty block, not an equal-sized deletion.
- [Cyclotomic 67-gon retraction](https://github.com/eliottcassidy2000/math/blob/4fd2334d2a5b113cda078a544b34b1f5decb3f5f/05-knowledge/results/hexacontaheptagon_cyclotomic_paley_20261129/README.md): a residue map excludes short odd unit cycles in a specific carrier but cannot count the Hamilton cycles of its tournament completion. Our three-path counting excludes hexagons without excluding pentagons.
- [Downward closure of odd-cycle packs](https://github.com/eliottcassidy2000/math/blob/2c751fab2133aa790b534b7dce16621c7707e9cf/04-computation/lean/TournamentH7/TournamentH7/ForbiddenHCounting.lean): the archive's Pascal lower envelope charges all contained subpacks of a named witness. Here every pair of named moved centers charges one common-neighbor block, and that incidence structure is stronger than a global overlap total.

## Exact arithmetic replay

```js
function audit(){
 const out=[];const d=57,n=3250;
 for(let k=50;k<=52;k++){
 let survivors=[];
 for(let m=0;m<=k;m++){const u=k-m;for(let s=m?1:0;s<=m;s++){
 if(m>=2&&s<2)continue;
 if(s>0&&k-s<=27)continue;
 const hi=s&&s===m?m-1:m*(m-1)/2;
 const lo=m<2?0:Math.max(s-1+s*(m-s),Math.ceil(m*(m-1)/s));
 for(let E=lo;E<=hi;E++){const f=n-58*m-u+E;if(f<1||f>917)continue;
 const z=400-m;const den=BigInt(z*f),num=BigInt(Math.max(z*(d-k)*f,z*((d-m)*f-u*d+(d-k)*E),f*(8*f-8*z)));
 if(BigInt(f-1)*den**3n<num*den**2n+num*(num-den)**2n)continue;
 survivors.push({m,u,s,E,f});}}}
 out.push({k,combos:survivors.length,profiles:[...new Set(survivors.map(x=>x.m+"/"+x.u))], ranges:Object.fromEntries(["s","E","f"].map(a=>[a,survivors.length?[Math.min(...survivors.map(x=>x[a])),Math.max(...survivors.map(x=>x[a]))]:[]]))});
 }
 return out;
}
console.log(audit());
```
