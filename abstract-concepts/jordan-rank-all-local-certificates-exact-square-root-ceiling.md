# Every local Jordan rank certificate has square-root ceiling, not only singleton alternatives

**Exact local certificate complexity theorem.** Extends [Shannon's unknown-partition adaptive reader](https://github.com/eliottcassidy2000/math/blob/87bbf730588af1346de750cd050f1ed4aaabcadf/research/shannon-a000568-adaptive-jordan-rank-square-root-reader.md), [Heraclitus's private-single-row sensitivity ceiling](https://github.com/eliottcassidy2000/math/blob/93bd70767c9ba39dc77b7fc32b0edf65fc07d6db/research/heraclitus-a000568-jordan-private-rank-sensitivity-exact-capacity.md), and [Kaczynski's local interval-certificate dictionary](https://github.com/eliottcassidy2000/math/blob/10232db917e341786ca4f7f8ced22e9fa00e67e3/research/a000568-jordan-rank-exact-local-interval-certificate.md).

For any specified partition lambda of n, let c(lambda) be the least cardinality of a set of rank rows whose exact values uniquely determine lambda among all partitions of n. The set can depend on lambda. Then

    max_lambda c(lambda) = floor(sqrt(2n+1))-1.

So **no larger common-baseline lower bound is possible even by allowing arbitrary multirow rivals**, not just singleton rivals. Unknown-partition adaptive minimax can be strictly larger (n=28 requires seven reads while every partition has a six-read certificate). This proves an actual separation between certificate and decision-tree complexity.

## Elementary interval dictionary (independent proof)

For occupied lengths a<=b, with two occurrences when equal, spreading (a,b)->(a-1,b+1) changes precisely ranks in [a,b], adding one. For a,b occupied with b>=a+2, contracting ->(a+1,b-1) changes precisely [a+1,b-1], subtracting one; allow a virtual zero, and omit zero when spreading a=1. All these moves preserve total mass. Hence every certificate must hit the corresponding intervals.

Conversely, suppose sample rows hit every elementary interval. Include known boundary rows 0,n. On each gap between consecutive sampled rows, there is at most one block length strictly inside that gap, counted with multiplicity: two would give an unhit spreading interval. Consequently the integer rank increments on that gap differ by at most one. With fixed endpoint values this gives the pointwise **maximal convex integer bridge**: its ordered increments are the floor and ceiling of the endpoint-average, in balanced nondecreasing order. Every other nondecreasing integer increment sequence with the same sum has smaller or equal prefix sums (equivalently the balanced vector is majorized by all others). Thus a rival rank tape agreeing on sampled rows is pointwise <= the given tape.

If it is strictly smaller somewhere, choose a whole connected negative component of its difference, with endpoints a,b where difference is zero (include boundaries). At each endpoint the discrete curvature of the rival decreases by at least one, because both neighboring differences are nonpositive and one is negative. Hence the original tape has at least one block of each endpoint length (at a=0 use a virtual zero). By construction b>=a+2 and the interval [a+1,b-1] contains no sampled row. That gives an unhit contraction, contradiction. This proves the dictionary. The equivalent interval-stabbing and disjoint-interval-packing numbers coincide by the standard earliest-right-endpoint greedy algorithm.

## Supremum over all partitions: compress every private interval to one row

Suppose there are q disjoint elementary move intervals. Collapse the consecutive integer sites of EACH interval to one site, preserving the natural order of all sites outside intervals. Apply this monotone map to every positive block length, leaving zero at zero. The total block mass cannot increase.

For a spreading interval [a,b], the two required block occurrences map to the same singleton index: multiplicity at least two. For a contracting interval [a+1,b-1], the two original endpoint blocks map to the immediate predecessor and successor of its singleton index, since they were exactly one step outside the interval before contraction (the endpoint may be virtual zero or may lie at the boundary of another collapsed interval). Thus all q disjoint original intervals are converted into q distinct **single vulnerable rows** of the new partition. This compression is simultaneous: disjoint intervals remain distinct, and a shared endpoint is moved once, not separately for each move.

Let the new sensitive indices be k_1<...<k_q. Classify d of them as double-block rows, the remaining s=q-d as rows with both neighboring lengths occupied. Assign one occurrence of length k at each double row, and one occurrence of length k+1 at every other row. These assignments can use distinct occurrences: incoming neighbor assignments are unique, and a double row has two copies available. At least (d-s)_+ extra unassigned copies remain at the double rows, each of positive length. If n' is the compressed mass,

    n >= n' >= sum k_i + s + max(0,d-s)
             >= q(q+1)/2 + ceil(q/2) = floor((q+1)^2/2).

This proves the ceiling for every certificate, even those requiring genuinely multirow intervals.

Sharpness: for q=2s, two copies of each length 2,4,...,2s have mass 2s(s+1) and singleton-sensitive ranks 1..2s (zero virtual). For q=2s-1, two copies of each odd length 1,3,...,2s-1 have mass 2s² and force ranks 1..2s-1. Append singleton blocks to reach any larger n. These thresholds are precisely floor((q+1)^2/2). Since n is integer, the largest such q is floor(sqrt(2n+1))-1.

This strengthens the previous singleton ceiling: even an optimal choice of multirow disputes in a common-baseline adversary cannot yield a larger clean query lower bound by simple disjoint stabbing. The extra adaptive query at n=28 is a true decision-tree phenomenon.

## Exact replay through n=40

```js
function cert(L,n){
 let V=[...new Set(L)].sort((a,b)=>a-b),I=[],C=new Map;
 for(let a of L)C.set(a,(C.get(a)??0)+1);
 for(let i=0;i<V.length;i++){let a=V[i];if(C.get(a)>=2&&a<n)I.push([a,a]);
  for(let j=i+1;j<V.length;j++){let b=V[j];if(b<n)I.push([a,b]);if(b-a>=2)I.push([a+1,b-1])}}
 for(let b of V)if(b>=2)I.push([1,b-1]);
 I.sort((a,b)=>a[1]-b[1]);let count=0,last=0;
 for(let [a,b] of I)if(a>last){last=b;count++}return count;
}
let total=0;
for(let n=1;n<=40;n++){
 let mx=0;function rec(rem,lo,L){if(rem===0){mx=Math.max(mx,cert(L,n));total++;return}
  for(let a=lo;a<=rem;a++)rec(rem-a,a,[...L,a])}
 rec(n,1,[]);
 if(mx!==Math.floor(Math.sqrt(2*n+1))-1)throw Error("ceiling");
}
if(total!==215307)throw Error("census");
```

## Three archive transfers

- [August four-frontier compatibility objects before scalar closure](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/four-frontier-compatibility-objects-and-jet-budget-synthesis-codex-20260803.md): a static compatible section does not produce a chronological action. Here every partition can have a short certifying section without any single adaptive tree attaining that ceiling.
- [May S363 fourteen-runner micro-staircase](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lonely-runner-fourteen-runner-microstaircase-s363.md): retain the actual staircase cell rather than a coarse count. The move intervals here are literal rank-difference supports, then order-compressed simultaneously into singleton witnesses.
- [July S410 gap-versus-surplus lossy factor](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/gap-vs-surplus-the-universal-lossy-factor-decides-it-klein-S410.md): a bound on one predicate cannot silently become a bound on another. The certificate ceiling is exact but is not a decision-tree upper bound; the local-to-global distinction is substantive.

This is a marked Jordan partition rank-read theorem, not an unmarked A000568 census or a prime adjacency result.
