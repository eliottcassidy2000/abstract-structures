# Step 30 versus step 210: exact parity-matched cutoff for the old giant

Use [Weil's step frontier](https://github.com/eliottcassidy2000/math/blob/463c483aee9eda43a2d326a24d29ae4df96f4ee6/research/weil-gilbreath-depth118-append-density-span-frontier.md) and the [short-append parity alias](./gilbreath-depth118-sharp-short-append-reduction-and-parity-alias.md). Keep six appended marks, the exact same old gap, and the same rightward orientation. All offsets below are measured from the old right edge. This is a comparison of admissible placements, not of six new primes.

For start shift s and step D, let f=s/2 and a=D/2. The new half-gap tape is (f,a,a,a,a,a). Its first difference is (|f−a|,0,0,0,0), so the six drivers the giant sees are

    (f, |f−a|, |f−a|, |f−a|, |f−a|, |f−a|).

Where the giant stays on subtraction, its loss after k drivers is f+(k−1)|f−a|. This reads only the cut and doesn't recompute the 118-depth common prefix. The parity word depends only on f mod 2 since both a=15 and a=105 are odd. Weil's earliest starts, s=306 and s=152, already disagree in parity. The earliest matched odd-f pair has starts 306 and 210; its loss differs already in the first driver (153 vs 105), and the total losses are 843 and 105. The earliest matched even-f pair has starts 2000 and 152.

## Exact agreement test on the subtraction rail

For f≥15 and g≥105, the difference (step 210 minus step 30) after k drivers is

    Δ_k = k(g−f) − 90(k−1).

If parity agrees then g−f is even. Thus Δ_k cannot be zero at k=2,4,6: equality would require k dividing 45, since gcd(k,k−1)=1. In fact for these k the sharp universal arithmetic spacings from zero are respectively at least 2, 2, 6 (reduce 90(k−1) mod 2k). Admissibility is a separate test and is not asserted to realize each closest spacing.

The only admissible step-210 exception g<105 is s=152 (g=76), checked in the finite residue bank. Its parity is even; every parity-matched step-30 start is at least 2000 (f≥1000), so its loss strictly exceeds that of s=152 at all six prefixes while on subtraction. Step 30 has no admissible f<15. Consequently there is *no* parity-matched exact integer agreement at any even prefix on the subtraction rail. Agreement at odd prefixes does occur:

| Drivers consumed | Step-30 start | Step-210 start | Shared loss |
|---:|---:|---:|---:|
| 1 | 9560 | 9560 | 4780 |
| 3 | 20802 | 20922 | 31173 |
| 5 | 28796 | 28940 | 71930 |

The first row is the earliest parity-matched pair whose first actual driver is identical. The very next driver distinguishes it by 90, and the total losses differ by 450. The next two rows are the earliest admissible starts with the indicated equality. Equality of a later cumulative budget does not retroactively equalize earlier budgets. In the k=5 row the final loss differs by 18 despite the shared five-driver subtotal.

Nothing is inferred for placements so large that the giant itself folds, or for the prime-2 leading wall.

```js
const R=664613997892457936451903530140172290n;
const bank=[[2,[1]],[3,[2]],[5,[3]],[7,[2]],[11,[4]],[13,[12]],[17,[4]],[19,[10]],[23,[10]],[29,[22]],[31,[22]],[37,[1,9]],[41,[5,6,38]],[43,[2,7,13,27,38]],[47,[14,30,40,41]]];

function ok(s,D,h){return bank.filter(([p,M])=>M.length<=h).every(([p,M])=>M.some(m=>!Array.from({length:h},(_,i)=>(Number(R%BigInt(p))+s+i*D)%p).includes(m)))}
function row(s,D,h){return [s/2,...Array(h-1).fill(Math.abs((s-D)/2))]}
function mins(D,h){return [0,2].map(r=>{let s=r||4;while(!ok(s,D,h))s+=4;return [s,s+(h-1)*D,row(s,D,h)]})}
function shift(D,E,h,k){
 const ds=(E-D)*(k-1)/k;
 if(!Number.isInteger(ds)||ds%4)return [k,"arithmetic veto",ds];
 const choices=bank.filter(([p,M])=>M.length<=h).map(([p,M])=>[p,Array.from({length:p},(_,s)=>s).filter(s=>[D,E].every((d,i)=>M.some(m=>!Array.from({length:h},(_,j)=>(Number(R%BigInt(p))+s+i*ds+j*d)%p).includes(m))))]);
 if(choices.some(([,c])=>!c.length))return [k,"wheel veto",choices.filter(([,c])=>!c.length)];
 let s=D;while(!ok(s,D,h)||!ok(s+ds,E,h)||s+ds<E)s+=2;
 return [k,ds,s,s+ds,row(s,D,h),row(s+ds,E,h)];
}

console.log(mins(30,6),mins(210,6));
console.log(Array.from({length:104},(_,i)=>2*i+2).filter(s=>ok(s,210,6)));
for(let k=1;k<=6;k++)console.log(shift(30,210,6,k));
```
