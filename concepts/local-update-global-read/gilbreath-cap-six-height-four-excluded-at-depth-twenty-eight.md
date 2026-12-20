# Cap six: height four disappears by depth 28 without a named Euler condition

For any block of 30 consecutive odd primes, all gaps at most 12, the apex at depth 28 of its half-gap difference triangle is at most 3. Consequently any longer such run has a whole row bounded by 3 by depth 28. This neither proves binary cooling at that depth nor treats unbounded gaps. [Littlewood's mod-15 result](https://github.com/eliottcassidy2000/math/blob/196765339d74eacf4507e876af4ad38078d6b731/research/littlewood-gilbreath-cap-six-extreme-cooling-mod-fifteen.md) precludes height at least 5 earlier; the following certificate handles height 4 by retaining only high ancestors.

If a child has height at least 4 and both parents lie in [0,6], exactly one parent has height at least 4. At the top-word level a candidate of length d+1 therefore extends a known depth-(d−1) high word on the left or right by one half-gap. Admissibility (missing a residue at each tested prime) passes to every subword because translation of its offsets preserves the property. By induction the following short replay exhausts all high words on the wheel through 17; it checks no labeled Euler condition. Every real prime window starting above 17 is admissible on this wheel. For starts 3,5,7,11,13,17 the first 30 odd primes starting there always include a gap 14, so none is an exception.

```js
let hot=[[4],[5],[6]], counts=[];
function admissible(a) {
  for(const p of [3,5,7,11,13,17]) {
    let x=0, residues=new Set([0]);
    for(const v of a) { x+=v; residues.add(x%p); }
    if(residues.size===p) return false;
  }
  return true;
}
function apex(a) {
  let b=a.slice();
  for(let k=b.length-1;k>0;k--)
    for(let i=0;i<k;i++) b[i]=Math.abs(b[i+1]-b[i]);
  return b[0];
}
for(let d=1;d<=28;d++){
  let keep=new Map();
  for(const w of hot)for(let v=1;v<=6;v++)for(const a of [[v,...w],[...w,v]])
    if(apex(a)>=4&&admissible(a)) keep.set(a.join(""),a);
  hot=[...keep.values()]; counts.push(hot.length);
}
if(counts.join()!= "6,8,18,18,24,40,76,80,46,66,94,140,96,140,202,144,78,80,118,68,60,70,42,34,24,12,10,0") throw Error(counts);
```

The depth-27 cutoff is sharp **among admissible templates**. Half-gaps `5454543216545612343212345454` give height 4. The 29 offsets have distinct-residue counts 2,4,6,10,12,16,18,20,22 at the odd primes through 29 (all are even, and larger primes cannot be covered by 29 points). Its span is 204. Guarding the finitely many unmarked intervening sites by distinct primes larger than the span and applying the prime-tuples conjecture would give actual consecutive-prime realizations; this note makes no unconditional realization claim. Using just the wheel through 13 leaves two reflected words at depth 28, so 17 genuinely contributes to this choice of consecutive small primes.

The ancestor recursion doesn't require the high ancestor be at a fixed horizontal address. This is a collection of branch-local certificates, not the earlier [all-shadow Euler pilot](https://github.com/eliottcassidy2000/abstract-structures/blob/f36b61c2576a2d88d82669f19c9ff683627726b8/concepts/local-update-global-read/gilbreath-cap-six-all-shadow-wheel19-pilot.md).
