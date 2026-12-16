# True midpoints of the exact Gilbreath packet: a sharp two-unit repair

In both prime-admissible phases of the [joined cap-18 lift](https://github.com/eliottcassidy2000/abstract-structures/blob/de1347ed7df6bc2edaca1b78a035e008ff91e66a/abstract-concepts/gilbreath-exact-cap-eighteen-four-phase-wheel-tariff.md), almost all the nonflat **true** midpoint probes fail. Among gaps whose adjacent doubled prefix offsets differ, exactly the gaps with offset endpoints (34,70) and (150,174) can have prime true midpoints in arbitrarily large packets. All flat-gap true midpoints can also be prime. The surviving probes can be prescribed independently prime or composite, including simultaneous realization in any fixed packet.

There is a sharp repair: **moving at most two integers from each true midpoint** suffices to give independently prescribable prime/composite probes in *every* gap of either phase. Moving at most one does not even allow a prime in each such midpoint window simultaneously. Neither result fixes the remaining unmarked integers or establishes consecutive-prime realization.

## The sharp obstruction

Write the marked forms as P_j=x+2jA+C_j. The true midpoint is x+(2j+1)A+M_j, where M_j=(C_j+C_(j+1))/2 is an integer. Three consecutive equal-offset marks in either phase force A=0 mod 3 in any packet with all marks greater than 3, since otherwise one would vanish mod 3. The offsets already occupy 0 and 1 mod 3, so x=1 mod 3. A true midpoint is then composite whenever M_j=2 mod 3. The distinct M_j on the nonflat gaps of phase 0 are
`2, 11, 26, 52, 86, 116, 140, 162, 182`.
Phase 4 omits 182 and has the same other values. Only 52 and 162 survive the mod-3 test. Local positive factors for these two together with all flat midpoints follow by setting A=0 mod each testing prime: adding 52 and 162 to the full offset set still does not cover any prime residue field.

For the radius-one lower bound use the gaps with M_j=2 and 11, which exist in both phases. The marked primes force x odd. If A is even, every prime probe must have even offset, so the radius-one window at offset 2 permits only offset 2, killed mod 3. If A is odd, every prime probe must have odd offset, so the radius-one window at offset 11 permits only 11, also killed mod 3. Thus no choice of parity gets both windows.

## Simultaneous construction at radius two

At the above nine nonflat gaps, use the offsets
`0, 10, 24, 52, 84, 114, 142, 160, 184`, respectively; omit the last one in phase 4. At flat gaps keep the exact offset. The shifts are at most two, and all probes lie inside their gaps for A sufficiently large. The union with both phases' marked offsets misses a residue modulo every prime: it has at most 18 distinct integers, so only 2,3,5,7,11,13,17 need checking. These exact residues can be checked by the short replay below.

Choose any subset of these probes to be prime and the rest composite. Neighboring marked forms and these probes have distinct slopes (even for the marks, odd for the probes), and positive local factors for the prime subfamily follow from the union test. To force a probe composite, choose a fresh prime q larger than the number of prime forms. On its zero line mod q, each required prime has exactly one zero to avoid because the slopes are distinct mod q if q is also larger than the maximum slope. Choose an allowed point on the line, then combine the constraints for the composite probes by CRT. The prime forms remain distinct-direction affine forms under substitution and retain all positive local factors. The [Green–Tao theorem](https://annals.math.princeton.edu/2010/171-3/p08) with the [Green–Tao–Ziegler inverse theorem](https://annals.math.princeton.edu/2012/176-2/p11) gives infinitely many pairs (x,A) in growing positive boxes satisfying the prime forms. The forced composites exceed their divisors. The reasoning holds for each fixed packet and specified finite list, with no uniformity claim. It also realizes all permitted true-midpoint labels simply by using offsets 52 and 162 and the flat offsets in place of the repaired bank.

This distinguishes true geometric midpoints from the [earlier left-offset probes](https://github.com/eliottcassidy2000/math/blob/d1f88f921c7e66d8379ab1fa0545471e3de187a6/research/gilbreath-cap-eighteen-affine-prime-composite-probes.md), which retain the left mark's offset and therefore do not encounter the same mod-3 gate.

```js
const B=[0,4,18,34,70,102,130,150,174,190];
const M=B.slice(1).map((x,i)=>(x+B[i])/2);
const V=[0,10,24,52,84,114,142,160,184];
const primes=[2,3,5,7,11,13,17,19];
function passes(C){
 return primes.every(p=>new Set(C.map(c=>c%p)).size<p);
}
if(M.filter(m=>m%3!==2).join()!=="52,162")throw Error("midpoint gate");
if(!passes([...B,52,162]) || !passes([...B,...V]) ||
   V.some((v,i)=>Math.abs(v-M[i])>2))throw Error("repair");
```
