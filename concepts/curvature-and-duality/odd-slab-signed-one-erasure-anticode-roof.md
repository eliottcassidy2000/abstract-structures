# Odd slabs with one erasure and unknown calibration: the anticode roof

This extends [Riemann's coordinate-only erasure result](https://github.com/eliottcassidy2000/math/blob/6c934c603c108bd5e1f3498b52fa71ad69b1078a/research/riemann-odd-slab-even-pool-physical-read-budgets.md#exactly-one-announced-erasure-coordinate-only) and [Weil's pair-only cutoff](https://github.com/eliottcassidy2000/math/blob/83020551f8208bdc3c333edbd2845936e9ffeb64/research/weil-petersen-erasure-two-readout-models.md). Here **all even pools** are available, and the global output sign, not a geometric reversal, is unknown.

## An exact anticode reformulation at odd length

Let q be odd and put d=q−1. Every antipodal word pair contains precisely one even-parity word. Use these as representatives and delete the last bit, obtaining a set P in the d-cube. If two projected words are at distance t, their even extensions are at distance t+(t mod 2), and the complementary distance is q−t−(t mod 2). One announced erasure requires both distances at least two. For distinct projected words this is **equivalent to diameter ≤d−2**. The even-pool condition is exactly XOR(P)=0: replacing the chosen representative for any name by its complement toggles all columns, and therefore cannot cancel a nonzero XOR of even words with the odd word of all ones. For a physical realization one also needs nonconstant columns, or needs to fix them via a choice of representatives; the witnesses below have nonconstant columns directly.

By [Kleitman's isodiametric theorem](https://www.sciencedirect.com/science/article/pii/S0021980066800273), at q=2r+1 there can therefore be at most
```
sum_{j=0}^{r-1} C(2r,j) = 2^(2r−1) − C(2r,r)/2
```
hidden names. This is a sharp ceiling for arbitrary Boolean questions, attained by the radius-(r−1) projected ball. For physical even pools that ball itself has XOR zero exactly when C(2r−2,r−2) is even, with r≥2: a column has weight sum_{j=0}^{r−2} C(2r−1,j), whose parity is the last coefficient of the Pascal row of degree 2r−2. In particular the q=7 ceiling of 22 names is attained with physical pools (all seven columns have weight six). The center radius at q=5 gives at most five names, so six names require six reads, already attained by a cycle.

## Even-length missing-two obstruction

At q even, a minimum-distance-two code of size 2^(q−1)−4 projects injectively onto all but four vertices of the (q−1)-cube. If q≥6, that projection is connected: deleting fewer than d vertices cannot disconnect a d-cube. Induct on d along the two layers; if neither layer loses d−1 vertices each is connected and a vertical edge survives, while if one loses all d−1 the other is intact and every remaining vertex in the damaged layer connects vertically. Adjacent projected words must lift to the same **total** parity to avoid distance 1. Thus all words have one parity. Complementation preserves this parity at even q and the antipodal quotient of that parity class is an affine cube of size 2^(q−2). The occupied classes omit two distinct words, so their XOR is nonzero; the even-pool condition requires zero. This excludes q=8 for 62 names even though arbitrary Boolean questions could succeed.

Feedback, in contrast, needs exactly ceil(log₂ n)+2 with unknown calibration. Let the first read be erased for the lower bound and count the 2n remaining possibilities. For the upper bound run Riemann's noiseless signed tree, retrying precisely the erased question with a fresh physical pair that tests the same pool. At each state a useful noiseless question does not repeat a previous successful one, and each pool has several copies, even at the six-name rung.

## Exact small fixed budgets

Ten names take six by the earlier [explicit construction](https://github.com/eliottcassidy2000/abstract-structures/blob/7c4bca6edb695e87bcfc41dd5f016d83c1e476c3/concepts/curvature-and-duality/petersen-slab-parity-proof-and-erasure-banks.md). The bounds above and below give 14,18,22 names in seven reads; 30 in eight; and 62 in nine. For 14, a six-read code would have the even-length missing-two obstruction. For 18 and 22 the ordinary packing bound excludes six. For 30 the seven-read anticode roof is 22. For 62 the eight-read exception applies and shorter banks cannot support 124 signed words. The witnesses are direct and do not classify all even-pool sizes.

```js
const pc=x=>{let n=0;while(x){n++;x&=x-1;}return n;};
const rows=[
[7,[0,2,5,8,10,12,16,18,20,24,32,33,34,36]],
[7,[0,1,2,3,4,5,6,9,12,17,20,24,32,33,34,36,40,48]],
[7,Array.from({length:64},(_,i)=>i).filter(i=>pc(i)<=2)],
[8,[3,5,6,9,10,12,15,18,23,24,27,30,33,34,46,54,58,60,65,68,77,78,80,83,96,99,101,108,113,123]],
[9,[0,1,3,4,5,7,8,9,11,12,13,17,19,21,22,24,25,26,28,32,33,34,38,40,41,42,44,49,50,52,56,64,65,72,73,74,76,80,82,84,96,100,104,112,129,130,131,133,136,137,140,148,161,162,168,192,193,194,196,200,208,224]]
];
for(let [q,A] of rows){
 let B=[...A], top=1<<(q-1), mask=2*top-1;
 if(q%2)B=B.map(x=>x+top*(pc(x)%2));else{B[0]^=mask;B[1]^=mask;}
 let seen=new Set();
 for(let j=0;j<q;j++){
  let col=B.map(x=>x>>j&1),wt=col.reduce((a,b)=>a+b,0);
  if(!wt||wt%2||wt===B.length)throw Error('no physical pool');
  const key=[col.join(''),col.map(b=>b^1).join('')].sort()[0];
  // A repeated logical pool uses another physical edge.
  seen.add(key);
 }
 let C=[...B,...B.map(x=>x^mask)];
 for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)if(pc(C[i]^C[j])<2)throw Error('not one-erasure');
}
```

The [old dyadic half-rails](https://github.com/eliottcassidy2000/math/blob/5da4cc3a7bd465232cb4996ccaf4b751e2d5767b/05-knowledge/results/absolute_dyadic_completion_moore_half_rails_20261209.md) motivate tracking whether a sign involution preserves parity. The [carry cut atlas](https://github.com/eliottcassidy2000/math/blob/12605ae97fc47ff1d7dac4500bb9c981d987e859/05-knowledge/results/scattered_reads_exact_repair_atlas_20261208/ATLAS.md) separates a failed physical site from the logical read it carried, and the [fixed slope Mondrian gaps](https://github.com/eliottcassidy2000/math/blob/12605ae97fc47ff1d7dac4500bb9c981d987e859/research/mondrian-two-prime-rounding-superadditive-merged-gaps.md) give a different exact obstruction caused by deleting several named addresses. None of these is an arithmetic descent assertion.
