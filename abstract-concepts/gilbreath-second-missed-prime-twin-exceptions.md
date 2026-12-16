# When the second missed prime shortens the Gilbreath tail

Take the [cap-18 phase-zero prefix](https://github.com/eliottcassidy2000/math/blob/4ea6c8b5110dc92e6ac44853f75d294fb5796072/research/fermat-gilbreath-period-eight-sharp-fourteen-and-prime-wheel-eighteen.md) with half-offsets fⱼ=ja+Cⱼ, C=(0,0,2,9,17,17,35,35,…). Suppose 15 divides a, so the least odd prime q not dividing a is at least 7. The [fixed-shift horizon formula](https://github.com/eliottcassidy2000/abstract-structures/blob/cebaa439a75831718ba8feb13332231ba7772cb0/abstract-concepts/gilbreath-first-missing-prime-and-exact-tail-horizon.md) admits an exact list of when a larger prime takes over.

**The first missed prime gives the local gap horizon except at three twin-prime pairs.** A larger prime shortens it by exactly one gap if q and p occur in the table, a is in the listed class modulo p, and a avoids all five rational residues −7, −35/4, −11, −13, −18 modulo q.

| First missed q | Larger prime p | Class of a modulo p |
|---:|---:|---:|
| 11 | 13 | 1 |
| 17 | 19 | 1 |
| 29 | 31 | 18 |

For example a=105 reaches 14 locally admissible gaps, one fewer than the mod-11 allowance of 15. All three rows are attainable by CRT.

## Proof
For an odd prime p not dividing a, let s be the first positive integer for which f₆−sa is absent from the seven marked residues. The best forbidden residue is this missing one: the tail first encounters it at forward step p−s. Thus the number of gaps allowed is Hₚ=p+5−s. An odd p dividing a does not obstruct: the set {0,2,9,17,35} misses a class at 3 and 5 by inspection and has fewer than p classes for p≥7. Mod 2 permits every odd start in physical coordinates. For a finite horizon the residue choices combine by CRT.

For p≥7, backward step s<p hits the head iff a solves one of the six equations (6−j−s)a=Cⱼ−35 modulo p, for 0≤j<6. Denote this solution set by Sₛ. The rational S₁ has five distinct values, S₁∩S₂={−35/4}, and −35/4 is not in S₃. These statements reduce modulo every prime above 142: denominators are at most 5 and the required cross-products of two different fractions differ by at most 142 in absolute value. Zero coefficients in the first three steps have right sides with all prime factors at most 11. The replay checks all primes up to 142, including the exact seven exceptions with s≥4; the largest s is 5 at p=71, a≡9.

Hence p≥q+4 never strictly improves q’s cutoff. At p=q+2 a strict improvement requires s(p)≥4. Of the seven exceptions only 13,19,31 have a prime two below, and at each s(p)=4. The strict improvement is then exactly one gap and requires s(q)=1, the five rational exclusions in the statement.

This classifies local admissibility, not actual prime occurrence or a proof of Gilbreath.

```js
const C=[0,0,2,9,17,17,35], exceptions=[];
for(let p=7;p<=142;p++) {
 if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(d=>p%d===0))continue;
 for(let a=1;a<p;a++){
  const E=C.map((c,j)=>(c+j*a)%p);
  if(new Set(E).size===p)throw Error("inadmissible head");
  let s=1;while(E.includes((E[6]-s*a%p+p)%p))s++;
  if(s>=4)exceptions.push([p,a,s]);
 }
}
if(JSON.stringify(exceptions)!==JSON.stringify([[13,1,4],[19,1,4],[29,18,4],[31,18,4],[71,9,5],[97,64,4],[107,18,4]]))throw Error(exceptions);
```
