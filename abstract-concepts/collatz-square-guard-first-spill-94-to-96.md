# A square-height mark can delay a genuine Collatz join

Starting point: the [signed table-overlap atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/856e86eb0c6ddfd7bbe3dc5c7eefceb8f86a1377/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) and [Littlewood's exact first-spill compiler](https://github.com/eliottcassidy2000/math/blob/52199e977256a04b91c4c0680ffeddd28100a443/research/littlewood-collatz-first-spill-exact-fresh-rival-lengths.md). This is about smaller seeds coming into one **marked** vertex by the other incoming edge, not a global stopping-time bound.

## Two extra steps at the first square-sensitive rung

Use plus shortcuts. From x=8^k m−5 with m≡1 mod 8, follow (110)^k and then one halving to the first spill y=(9^k m−5)/2. A fresh rival enters y along its odd edge, so its backwards path begins at (2y−1)/3=3^(2k−1)m−2.

With the new restriction m=r², the minimum over m at k=10,…,19 becomes

    53, 59, 65, 68, 73, 76, 79, 85, 91, 96.

Only k=19 changes in this range: the unrestricted optimum is 94. At k=19 the compiler through horizon 95 finds four successful parameter cylinders, all via paths of length 94. Their representatives modulo 8·3^23 are

    595122789761, 217308188865, 214824417689, 672672726881.

The first, third and fourth are 2 mod 3. The second is 3 mod 9. Thus a single mod-9 check excludes all four for *actual* squares. At horizon 96 there are five square-compatible cylinders (all units 1 mod 3), with representatives modulo 8·3^24

    1587403975009, 425602973593, 1551595462753,
    592639018585, 2009443771945.

A nonzero residue modulo 3^d can contain an integer square iff its 3-adic valuation is even and its reduced unit is 1 mod 3; the zero residue always contains squares. This follows by stripping the square power of 3 and lifting the two unit square roots, because their doubled roots are units. The mod-8 guard is already exactly odd-square compatible. Requiring the mod-19 seam as well means r≡0 mod 19, independent of these constraints. There are infinitely many arbitrarily large squares in each surviving cylinder, so a strict affine inequality holding on a positive tail is still realizable. The smallest seam-compatible root at k=19 is **1058048698115**, obtained by lifting the two roots on each of the five classes modulo 3^24 and then imposing oddness and divisibility by 19. The explicit replay sends x=161332204107125004236974383140749652787195 and its smaller rival 157018487301918837305329459129980356132863 to y=756116992052800616128721405751869502218510. The latter takes 96 steps and has an odd last edge. This uses the exact same target, not merely the same quotient.

One winning square-root choice divisible by 19 for each earlier row, in k=10,…,18 order:

    29233267, 379888565, 5043649693, 4125881255, 8570770781,
    18136888919, 9432022123, 34038229193, 483721608323.

The lower bounds in those rows are inherited from the unrestricted minima. These roots give literal matching trajectories, not just passing ternary tests.

## What the 8:9 ladder really gives to the square-sum graph

Put the parallel auxiliary seed at 2x+5. The [parallel depth-one seam card](https://github.com/eliottcassidy2000/abstract-structures/blob/fc3ddcd821add23fcb8c970445a38c3cec5017fc/concepts/guarded-computation/collatz-square-spill-53-two-classes-and-depth-one-seam.md) independently obtained the alternating root ratios at k=10. Here we read the sums across those seams, rather than the individual squares or the first-spill target. If m=r², then at the i-th completed 110 block the two heights after the fixed shift +5 are

    P_i=8^(k−i)·9^i·r²,     Q_i=2P_i.

Exactly one of P_i and Q_i is a square on each row. Choose that one as the label S_i. The chosen root grows by 3/2 when k−i is even, and changes by 3/4 when k−i is odd. Thus across every second seam the two selected labels really are adjacent in the square-sum graph: they are (4t)² and (3t)² and sum to (5t)². Across the other seams their sum is 13t², not a square. Two rows compose to root ratio 9/8. This is a literal alternating walk through square labels, not a square-sum Hamilton path or a Collatz join between those two arms. The length-96 first-spill rival above is a third route into the specific target. For comparison see the archive's [square-sum Pythagorean contacts](https://github.com/eliottcassidy2000/math/blob/00a9cd483df892195f0bbb9219d0ddb23e54a188/05-knowledge/results/square_sum_ppt_bridges_20261019.md).

The failed seams are rigid even under odd rational rescaling of the auxiliary arm by a square while keeping its shifted square class twice the first. At an even-to-odd transition the two roots have ratio of 2-adic valuation −1; after scaling so the larger denominator is 2, the corresponding integer legs have valuations 1 and 0. Their squared sum is 5 mod 8 after removing any common square power of 2. The 3/4 seams for the unrescaled arm reach the allowed valuation 2 and give the actual 3–4–5 witness.

## Reproduce the square test on the inverse compiler

The following independently checks the three caps for k=19. A state carries the two affine functions current=h+j·t and m=a+b·t for t≥0. Inverse odd edges refine t modulo 3 only when needed. A negative slope with respect to t gives a whole successful tail. A constant negative height difference gives the whole progression. A positive slope with negative intercept could give a finite interval, so the replay checks that this case does not occur among square-compatible hits at these caps. For the five length-96 compatible classes, the code explicitly requires a negative drift or a constant negative height difference, so square lifts are unbounded. Non-square successes at an earlier horizon may be pruned because refining them can never introduce a square. The lower bound prune uses z+1, multiplied by at least 2/3 at every inverse step.

```js
const P=(p,n)=>BigInt(p)**BigInt(n);
function squareCylinder(a,b) {
  let v=0;
  while(b%3n===0n && a%3n===0n){a/=3n;b/=3n;v++;}
  return b%3n!==0n || (v%2===0 && a%3n===1n);
}
function test(H) {
  const k=19,C=P(8,k), hits=[], seen=[];
  const two=Array.from({length:H+1},(_,i)=>P(2,i));
  const three=Array.from({length:H+1},(_,i)=>P(3,i));
  function walk(i,h,j,a,b,w) {
    const x=C*a-5n,X=C*b, dh=h-x,dj=j-X;
    const sq=squareCylinder(a,b);
    if(dh<0n || dj<0n){
      if(!sq){seen.push([i,String(a),String(b)]);return;}
      if(dj<=0n){hits.push([i,String(a),String(b),w]);return;}
      // A potential finite initial interval is not thrown away.
      // This asserted branch is absent at the three stated caps.
      throw Error("finite interval requires a separate square check");
    }
    if(i===H || ((h+1n)*two[H-i]>=(x+1n)*three[H-i] &&
                 j*two[H-i]>=X*three[H-i])) return;
    if(j%3n===0n){
      if((2n*h-1n)%3n===0n) walk(i+1,(2n*h-1n)/3n,2n*j/3n,a,b,w+"O");
    }else{
      let f=0n;while((2n*(h+j*f)-1n)%3n)f++;
      walk(i+1,(2n*(h+j*f)-1n)/3n,2n*j,a+b*f,3n*b,w+"O");
    }
    walk(i+1,2n*h,2n*j,a,b,w+"E");
  }
  const g=P(3,2*k-1);
  walk(1,g-2n,8n*g,1n,8n,"O");
  return {hits,seen};
}
for(let H of [94,95,96]) {
  const {hits,seen}=test(H);
  if(hits.length!==(H===96?5:0)) throw Error("count "+H);
  console.log(H,hits,seen.filter(x=>x[0]<96));
}
```

The first gap among the ten tested rows reflects the ternary guard, not an error in the signed table overlap. Whether square parameters cause larger delays for other k remains open.
