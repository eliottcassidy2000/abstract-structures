# Low-weight triangle changes after pair punctures

Cauchy · 2026-12-17. This extends [Kaczynski's exact minimum-distance theorem](https://github.com/eliottcassidy2000/math/blob/5b2e14e6bf0c4200f2cff33d97ab93f25e0fb48f/research/carousel-triangle-distance-after-bounded-pair-punctures.md) and keeps separate [the already-complete seven-name bank frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/7e3d86ba28fabe1ff96effe9926231345b983fe6/research/carousel-seven-names-exact-error-erasure-frontier.md). These are physical binary triangle queries for the unbased marked carousel, not reads of an isothermal pressure field.

## A hierarchy of exact low-weight shapes

On n named vertices delete triangles with maximum deleted pair incidence λ. Put c=n−3λ and d=n−2−λ. A difference support S between circular orders is the binary coboundary of an edge set. Write w for its full weight, ρ for the retained weight, and k for the **least** number of edges in a representative among all choices of an anchor vertex (take edge ij when the anchored triangle vij changes). Thus k is the minimum changed-triple degree of a vertex in the full support. Equivalently, one may work with all nonzero coboundaries in the argument, not just actual circular orders.

**Theorem.** Fix t≥1. If c≥3t and k≥t, then ρ≥t(d+1−t). If c>3t, equality holds exactly when S is the coboundary of t edges incident to one common center, each edge is a saturated pair (λ deletions), and every triangle formed by two of these edges is retained. These extremal differences occur for circular orders: place the center next to its t selected neighbors, and move it across that block without changing their order.

For t=1 this classifies every minimum support when c≥4: it is a saturated pair star, realized by swapping adjacent names. For t=2 the gap bound is 2(d−1) for every non-pair-star support at c≥6, and at c≥7 the nonstar extremals are precisely pairs of saturated pair stars meeting in a retained triangle. Unsaturated single-pair stars may still occupy the interval between the minimum and this nonstar bound.

**Proof.** The four-set parity argument in the cited theorem gives w≤nρ/c, hence k≤3ρ/c. The coboundary of k marked edges has retained weight at least kd−2C(k,2)=k(d+1−k): each marked pair appears in at least d retained triangles, and each pair of marked pairs shares at most one such triangle. The correction term from a triangle with three marked pairs is positive. If ρ<t(d+1−t), then k<d+1−t by c≥3t. For t≤k<d+1−t, the lower estimate is at least the supposed threshold, since

    k(d+1−k) − t(d+1−t) = (k−t)(d+1−t−k) ≥ 0.

If c>3t this same strict upper bound on k holds also at equality and forces k=t. Equality in the weight estimate forces saturation and every pairwise overlap to occur on a retained triple, with no retained triple occupied by three marked pairs. Pairwise incident edges make a star, or a 3-cycle in the only other case; the latter has a triple with three edges and cannot attain equality. Conversely the specified t-star has weight exactly t(d+1−t). It has no smaller edge representative, because two edge sets with equal coboundary differ by a cut, and every nonempty cut has size ≥n−1>2t under c>3t. An anchor off its vertices realizes k=t. The same cut argument distinguishes different t-stars at this size. The puncture theorem is injective on the coboundary image in this range, so the distinct full supports are still distinct on the physical bank.

If omissions are a Steiner triple system, every pair is saturated. At each center the omitted triangles pair up the other n−1 names. A sharp t-star (t≥2, c>3t) picks at most one name from each such matched pair. Its exact count of distinct supports is therefore

    n·2^t·binom((n−1)/2,t).

This counts supports, not pairs of circular orders. In particular, at n=13 with a Steiner deletion there are 2,080 sharp three-spoke supports of retained weight 24. In the unpunctured seven-name bank, exhaustive replay finds 21 weight-five supports and 105 weight-eight supports, with none at weights six or seven. The general result treats the examples as a marked hierarchy of edits, not just code distances.

## The exact distance-(n−3) bank for every size

For n≥4, adjacent swaps force at most one deletion through any pair to reach distance n−3. That condition also suffices, without a restriction on n from the dense puncture bound. If a differing triangle is omitted, each of the n−3 four-sets extending it contains a distinct **retained** differing neighbor, because deleted triangles share no pair. If no differing triangle is omitted, choose any one differing triangle and use the same parity argument to get at least n−2 differing retained reads. Thus minimizing bank size is exactly maximizing the size of a partial Steiner triple packing. [Spencer's constructive maximum packing theorem](https://doi.org/10.1016/S0021-9800(68)80023-7) gives

    min bank = binom(n,3) − floor(n·floor((n−1)/2)/3) + 1_{n≡5 (mod 6)}.

For eleven names the exact answer is **148**, not the pair-incidence bound 147. Indeed 18 deleted triples would leave a single uncovered pair, impossible because every vertex has even uncovered degree. The explicit 17-triple packing in the replay leaves a four-cycle, proving attainment independently of the general constructive theorem.

## Archive inputs and the observer distinction

- [July cut-space switching quotient](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3): the cut is what a change of frame can forget. Here its minimum size proves uniqueness of small edge representatives, rather than counting all switching classes.
- [July Babai–Cameron fixed-coset audit](https://github.com/eliottcassidy2000/math/commit/22a781f67bf0cd3e98b70a77ba9171978e86cbf2): affine symmetries can erase a frame but need not erase a marked parity witness. This note does not use that odd-orbit theorem to assert a code distance.
- [August cyclic cut-cover refinement](https://github.com/eliottcassidy2000/math/commit/29ed86416d86993da4c27575598299b0b1a9c101): preserve named local intersections before contraction. The overlaps of two pair stars supply the exact loss term here; the old path-cover counts do not transfer.
- [Mac Lane marked-span proof](https://github.com/eliottcassidy2000/math/blob/59c1381527ac1a07041fa374b896c88f038ee2f0/05-knowledge/results/mac_lane_tournament_comparisons_20261208/README.md) and [Neményi stress gluing](https://github.com/eliottcassidy2000/math/blob/c1d31829c29f8901b10b830416f7bf49e7a48747/research/nemenyi-five-site-pentagon-ratios-and-stress-gluing.md): rebracketing preserves the marked return, while projecting away the frame keeps the triangle code. Neither step checks that an actual continuous stress field exists. The new hierarchy prices partial observation after this projection, rather than changing the transport.

### Exact replay

Check all 258,840 pairs at n=7, the independent packing at n=11, and the sharp three-spoke count for the cyclic Steiner system at n=13.

```js
function triples(n){const T=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)T.push([a,b,c]);return T;}
function permutations(a){return a.length?a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];}
function supportBank(n){
 const T=triples(n), A=permutations(Array.from({length:n-1},(_,i)=>i+1)).map(p=>{
  const z=[0,...p],pos=z.map((_,i)=>z.indexOf(i));
  return T.reduce((m,[a,b,c],i)=>m|(BigInt((+(pos[a]>pos[b])+ +(pos[a]>pos[c])+ +(pos[b]>pos[c]))%2)<<BigInt(i)),0n);
 });
 const s={5:new Set(),8:new Set()};
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
   const m=A[i]^A[j],k=m.toString(2).replace(/0/g,"").length;
   if(k<5||k===6||k===7)throw Error("full seven gap");
   if(s[k])s[k].add(m);
 }
 return Object.values(s).map(x=>x.size);
}
const fixture=[[0,2,4],[0,5,6],[0,7,8],[0,9,10],[2,5,7],[2,6,9],[2,8,10],[1,5,10],[3,4,5],[5,8,9],[1,3,8],[3,7,9],[1,4,9],[1,6,7],[3,6,10],[4,6,8],[4,7,10]];
const E=new Set();
for(const [a,b,c] of fixture)for(const [i,j] of [[a,b],[a,c],[b,c]]){
 const k=i+","+j;if(E.has(k))throw Error("packing");E.add(k);
}
if(E.size!==51||[[0,1],[1,2],[2,3],[0,3]].some(e=>E.has(e.join())))throw Error("leave");
const sorted=a=>a.slice().sort((a,b)=>a-b).join(",");
const O=new Set();
for(let k=0;k<13;k++)for(const b of [[0,1,4],[0,2,7]])O.add(sorted(b.map(x=>(x+k)%13)));
if(O.size!==26)throw Error("STS");
const R=triples(13).filter(t=>!O.has(t.join(","))), S=new Set();
for(let center=0;center<13;center++)for(const A of triples(13)){
 if(A.includes(center)||[[0,1],[0,2],[1,2]].some(([i,j])=>O.has(sorted([center,A[i],A[j]]))))continue;
 const m=R.reduce((m,t,i)=>t.includes(center)&&t.filter(x=>A.includes(x)).length===1?m|(1n<<BigInt(i)):m,0n);
 if(m.toString(2).replace(/0/g,"").length!==24)throw Error("star width");S.add(m);
}
const out=[supportBank(7),O.size,S.size];
if(JSON.stringify(out)!=="[[21,105],26,2080]")throw Error("count");
return out;
```
