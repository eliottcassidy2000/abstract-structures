# Four-level wheel ceilings: the short-arc permutohedron and the mod-3 cylinder

This extends the [three-wheel signed-triple result](https://github.com/eliottcassidy2000/math/blob/2b8f50c977c5ed2b4df0113d39d9ebb1d74bdc2b/research/ramanujan-gilbreath-three-equispaced-levels-joint-wheel-exact-ceiling.md), with the same meaning of a corridor: sites are 2(Ai+c S_i) for consecutive indices, where S_i takes one of the r consecutive levels 0,…,r−1, and A>(r−1)c. We optimize over invertible wheel shifts and over omitted residues. This is not a consecutive-prime realization.

**Exact four-level examples (c invertible, take c=1):**
* At wheels 3,5,7,11 the maximum is **101** sites. The small wheel produces 40 cylindrical blocked classes in place of an ordinary permutation orbit; another 12 classes are isolated from that cylinder part.
* At wheels 5,7,11,13 the maximum is **4006** sites. The 24 normalized blocked classes lift to an ordinary four-mark permutohedron on a short arc. One optimal lifted set of marks, in wheel order, is (0,−286,−91,−231), whose six pairwise absolute differences sum to 998.

## Exact short-arc geometry for r levels and r primes

Assume every wheel prime p_j≥r and p_j∤Ac. Put M=∏p_j and t_j=c/A mod p_j. Let A_j be the CRT lift with coordinate t_j at p_j and zero at the other primes. Once the omitted residues are fixed, all r choices are blocked together exactly at the r! distinct residues
```
O + Σ_j a_j A_j    with (a_1,...,a_r) a permutation of (0,...,r−1)
```
(up to an overall minus sign from choosing the normalization; the span is unchanged). The omitted residues translate the whole set freely. Suppose its shortest arc has span L<M/3. Inside that arc choose ordinary integer representatives of every vertex. Swapping *adjacent values* at positions i,j is an edge and gives the same oriented small integer d_ij, a lift of A_i−A_j, wherever that swap occurs; uniqueness uses L<M/2. Then d_ij+d_jk=d_ik as integers: the difference is a multiple of M of absolute value at most 3L<M. Thus d_ij=x_i−x_j for ordinary marks x_i. The graph of adjacent-value swaps is connected, so every lifted vertex is one common base plus Σ a_i x_i, obtained by transporting these exact edge differences. By rearrangement the span is
```
L = Σ_(i<j) |x_i−x_j|.
```
Conversely any integer marks with x_i−x_j prescribed to vanish at all primes other than p_i,p_j and to be nonzero at those two give a CRT orbit of this form: at each prime all the other marks agree, and the singled-out mark supplies t_i. If one feasible short arc exists, the optimal span is exactly the minimum of the displayed sum under these modular conditions. This puts the three-level signed X+Y=Z into the same edge dictionary as the six edges of a tetrahedron at four levels. The short-arc hypothesis is essential to the lifting proof; no claim is made that every optimal arc for every wheel list is short.

## The small-prime exception at four levels

When one wheel is 3, that wheel can simultaneously block levels 0 and 3. With the third-wheel residue class fixed to that pair, choose two different primes among the other three to block levels 1 and 2; the third coordinate is free. For 3,5,7,11 these six cylinders count 2(5+7+11)=46 incidences before removing overlaps. An overlap occurs exactly when all three larger primes block 1 or 2, both occurring. There are six such overlap classes, each counted twice, leaving 40. The other two residues at wheel 3 block exactly one of levels 1 and 2; completing with the other three levels yields 2·3!=12 further disjoint classes. This explains why a 24-vertex picture alone misses the first example.

## Exact finite check and sharp witnesses

Set all normalized omitted residues to zero first. Enumerate each nonzero multiplier tuple; at index residue i a wheel of prime p marks every level s with i+t_p s≡0 mod p. Take the union of these masks. All bits set means a blocked residue. The maximal run is the largest cyclic gap between blocked residues minus one. The following independent finite replay scans the masks directly, valid also at p=3.

```js
function ceiling(primes) {
  const r=primes.length, M=primes.reduce((x,y)=>x*y,1), full=(1<<r)-1;
  let best=-1, ties=0, witness=null, choices=0, t=Array(r);
  function walk(j) {
    if(j<r){ for(let a=1;a<primes[j];a++){t[j]=a;walk(j+1);}return; }
    choices++;
    const masks=primes.map((p,k)=>{const a=Array(p).fill(0);
      for(let s=0;s<r;s++)a[(p-(t[k]*s)%p)%p]|=1<<s;
      return a;});
    const bad=[];
    for(let i=0;i<M;i++){let u=0; for(let k=0;k<r;k++)u|=masks[k][i%primes[k]];
      if(u===full)bad.push(i);}
    for(let i=0;i<bad.length;i++){
      const b=(bad[i+1]??bad[0]+M)-bad[i]-1;
      if(b>best){best=b;witness={t:t.slice(),start:bad[i]+1};ties=0;}
    }
  }
  walk(0);
  return {best,witness,choices};
}
const a=ceiling([3,5,7,11]), b=ceiling([5,7,11,13]);
if(a.best!==101||b.best!==4006||a.choices!==480||b.choices!==2880)throw Error("ceiling");
```

For explicit witnesses choose c=1 and A=838, normalized omitted residues (2,3,2,4), at wheels (3,5,7,11). This translates the gap after CRT residue 501 to the initial interval 0–100; index 101 is blocked. For (5,7,11,13) choose A=3571 and omitted residues (4,2,7,5). This translates the gap after residue 410; indices 0–4005 are available and 4006 is blocked. At each site choose the least unblocked level; the chosen A values make the sites increasing.

The [Mac Lane/frieze gluing distinction](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-mac-lane-global-pressure-monodromy.md) suggests checking the triangle closure before gluing the six edge differences; the [Heawood hexagon](https://github.com/eliottcassidy2000/abstract-structures/blob/25e95e9fc285537df6e9de9b2103663e0deedcf2/abstract-concepts/finite-linear-space-hexagon-cut-constant-saturation.md) distinguishes a cycle check from reading the actual edge weights; and the [Witt chart orbit-product](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de0d3455803d4d6e83d5c8b4ef0317011fc61f8c/sources/witt-weight115-orbit-product-balanced-chart-budget.md) gives a separate case where a symmetric orbit is no substitute for the original named caps. The only shared theorem here is the exact attachment of local CRT constraints to the same forbidden site.
