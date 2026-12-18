# The chord radical changes the exact exponential-spoke fault budget

Read the [original Long–Le Blanc proof on Hexagon](https://hexagonmath.org/abs/2612.03322v1), §§1–4, and start from the [rational spoke fault budget](./exponential-integral-spoke-register-fault-budget.md). The new input is the field of the weights. The square radical √2 in the [outer chord](./chorded-cap-determinant-occupancy-triangle-balance.md) and the golden radical √5 give the same clean budget at 1440, but different one-lie budgets. This is a comparison of permitted arithmetic coefficients, not a statement that the actual geometry assigns weights in those fields.

For m spokes, let the weights be in a fixed number field K⊂C and fix the sum of the weights (equivalently work modulo uniform shifts). Use the distinct monomial reads r=1,…,m−1 from the rational model. The analytic factor for read r is J_r(z) times W(ζ_m^r); the transfer theorem ensures this read distinguishes the indicated field evaluation at every nonzero algebraic evaluation parameter, even with the permitted additive algebraic-rate endpoint exponentials. The strict degree bound in the source is why the read at r=m is excluded.

## Exact field and fault criterion

The nontrivial roots partition into K-conjugacy orbits, or equivalently the root sets of the irreducible factors of (X^m−1)/(X−1) over K. A read belongs to exactly one orbit. Over K all reads of an orbit vanish simultaneously. Conversely, Chinese remaindering over K[X] produces a weight difference supported on any one orbit and zero at X=1, so it preserves the fixed total. Thus the minimum Hamming separation of two allowed weight vectors equals the least number of selected reads in any uncalibrated orbit. For real K the witness can also be a difference of two nonnegative vectors by adding the same sufficiently large positive rational constant to their entries.

Consequently for t wrong reads and e flagged erasures, the exact fixed bank size is (2t+e+1) times the number of uncalibrated orbits, provided each such orbit contains at least 2t+e+1 distinct roots. The size obstruction proves impossibility without the stipulated calibrations. No numerical stability or bound for finite-bit analog observations is claimed.

For order d|m, the number of orbits is [K∩Q(ζ_d):Q] and each has size φ(d)/[K∩Q(ζ_d):Q], since Q(ζ_d)/Q is Galois and its automorphisms over the intersection give the restriction of Gal(K(ζ_d)/K). The √2 field splits exactly orders divisible by 8, and the √5 field exactly orders divisible by 5. One elementary check: both are quadratic subfields at conductors 8 and 5 respectively, and Q(ζ_c)∩Q(ζ_d)=Q(ζ_gcd(c,d)). The compositum Q(√2,√5) also has √10 as a third quadratic subfield, of conductor 40, so its degree of intersection is the product of the two individual degrees. Here the conductor-40 fact follows from the primitive product of the two quadratic characters of coprime conductors; alternatively, Q(√10) has discriminant 40.

## Exact budgets

Entries below are **clean / one wrong**. For the second number, calibrate exactly the orbits of size 1 or 2 first; if these orbits are not preknown, the one-wrong problem is impossible with distinct monomial reads.

| m | Q | Q(√2) | Q(√5) | Q(√2,√5) |
| ---: | ---: | ---: | ---: | ---: |
| 24 | 7 / 9 | 9 / 9 | 7 / 9 | 9 / 9 |
| 25 | 2 / 6 | 2 / 6 | 4 / 6 | 4 / 6 |
| 144 | 14 / 30 | 20 / 42 | 14 / 30 | 20 / 42 |
| 1440 | 35 / 93 | 53 / 141 | 53 / 135 | 80 / 210 |

At 25 over Q(√5), the two order-5 orbits each have only two rows. Without calibrating them, the one-lie recovery that worked over Q is now impossible. At 1440 the two quadratic fields both add eighteen clean orbits, but only √5 creates four additional size-two orbits: orders 5 and 10 split, while over √2 only order 8 splits into two size-two orbits. The additional orbit totals are equal; the low-orbit census is the part that distinguishes them. This is the exact sense in which the same nominal read budget can mask different fault tolerance.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function budgets(m,use2,use5){
 const sizes=[];
 for(let d=2;d<=m;d++)if(m%d===0){
  const phi=Array.from({length:d},(_,j)=>j).filter(j=>gcd(j,d)===1).length;
  const k=(use2&&d%8===0?2:1)*(use5&&d%5===0?2:1);
  for(let i=0;i<k;i++)sizes.push(phi/k);
 }
 return [sizes.length,3*sizes.filter(s=>s>=3).length];
}
for(const m of [24,25,144,1440])console.log(m,[[0,0],[1,0],[0,1],[1,1]].map(f=>budgets(m,...f)));
```
