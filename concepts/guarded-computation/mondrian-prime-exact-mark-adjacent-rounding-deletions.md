# Which Mondrian valuation marks make the two deletions touch?

Continue the [29-mark two-deletion law](https://github.com/eliottcassidy2000/math/blob/659f81e75d0c653e77940661b19f1e9e4d9b0ed3/research/mondrian-prime-frontier-two-deletion-rounding-law.md) for the eventual gap-24 frontier of the fixed 24-tile pattern. Units are physical side length divided by 24. Write A=672, B=275, signed gap d=A u−B v=±1. Fix prime p>24 and exact v_p(u)=e≥1; then v_p(v)=0 automatically. Put P=p^e and let r be the least positive inverse of A P mod B. Put D=|B−2r|, and write g for the gap between the two marks in the same weaker period, h for the gap across periods. Then

    M=A B P,    g=A P D + s,    h=M−g,
    s=1 if r<B/2, and −1 otherwise.

**Criterion.** The two deleted marks are adjacent across g iff p divides D, across h iff p divides B−D, and separated otherwise. At most one test can hold.

**Proof.** For the weaker condition P|u, write u=P x. The two signs have x=B j+r (positive) and x=B j+B−r (negative), with shorter-side marks A P x−1 and A P x respectively. They are ordered by x and form cyclic gaps g,h. Among p successive j for each sign, exactly one has p|x, so exact valuation removes these two marks. A pair of adjacent marks can be deleted together exactly when the difference of their x's is 0 mod p: then the unique p|x on either rail is adjacent to the other. The two candidate differences are D and B−D. This also works over the cyclic boundary; p does not divide B. Since forbidden shapes remove at most finitely many scales along these two gap-one lines, they do not change the eventual periodic law.

**Distribution.** In the separated case the gaps are g and h with multiplicity p−2 apiece, and M twice. In the adjacent-through-g case the gaps are g (p−1), h (p−2), and g+2h once; exchange g,h in the other case. In particular the mean rounding loss is higher than the separated formula with the same g,h by h²/(pM) when the middle gap is g, and by g²/(pM) when it is h. This follows by subtracting the squared gap sums and dividing by twice the circle length pM. At p=31,e=1 the exceptional gap is 7,582,849 in normalized units; at p=47 it is 15,886,751.

## Complete prime/exponent classification

For e=1, precisely **31 and 47** give adjacent deletions. For any exponent the only primes and residue classes of e are:
- 29: e=4,9 mod 10 (through g)
- 31: e=1,3 mod 5 (through h)
- 41: e=3,7 mod 10 (through h)
- 47: e=1,10 mod 20 (through g)
- 61: e=8 mod 10 (through g)
- 67: e=10 mod 20 (through h)
- 127: e=13 mod 20 (through g)
- 163: e=5 mod 20 (through g)
- 179: e=6 mod 10 (through g)

No p>275 can divide either positive difference, and the finite residue check below covers all remaining primes and all exponents. The result classifies rounding *after* the gap-one frontier wins; it does not assert a uniform crossover budget. As a sample distinction, 29 has separated deletions at e=1 but adjacent deletions at e=4.

## Three archive connections

[Centered carrier blocker cycles](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1240-centered-carrier-spoke-blocker-cycle.md) suggest keeping the order of the two blockers on the carrier, not just their count. The [Gaussian Smith scan](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/affine_smith_gaussian_rank_scan_hermite_decoder_20261210.md) suggests replacing a single averaged read by a distribution sensitive to which modes survived, here the whole circular-gap law rather than density. The [Bernoulli denominator control](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/bernoulli_42_and_padic_pole_correction_20260825.py) similarly asks for an exact prime divisibility test on a bounded integer, but with p−1 dividing the index rather than p dividing a spacing. None of the three is an identification of the underlying objects.

```js
const A=672,B=275,rows=[];
for(let p=25;p<=275;p++){
  if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
  let P=p%B,e=1,hit=[];
  do {
    let r=1;while(A*P*r%B!==1)r++;
    const D=Math.abs(B-2*r);
    if(D%p===0)hit.push([e,"g"]);
    if((B-D)%p===0)hit.push([e,"h"]);
    e++;P=P*p%B;
  }while(P!==p%B);
  if(hit.length)rows.push([p,e-1,hit]);
}
const want=[[29,10,[[4,"g"],[9,"g"]]],[31,5,[[1,"h"],[3,"h"]]],
  [41,10,[[3,"h"],[7,"h"]]],[47,20,[[1,"g"],[10,"g"]]],
  [61,10,[[8,"g"]]],[67,20,[[10,"h"]]],[127,20,[[13,"g"]]],
  [163,20,[[5,"g"]]],[179,10,[[6,"g"]]]];
if(JSON.stringify(rows)!==JSON.stringify(want))throw Error(JSON.stringify(rows));
```
