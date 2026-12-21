# Exact continuous lower obstruction at 21/25

The same grid dimensions and integer comparison as the [83/100 replay](https://github.com/eliottcassidy2000/abstract-structures/blob/3ae52e086d635ce517ac0775af843d17a15363fd/abstract-concepts/collatz-dyadic-obstruction-through-eighty-three-hundredths.md) work at **b=21/25=0.84**, including equality, and by monotonicity for all smaller positive intercepts. The rate lower bound remains **0.96591**. Here there are **312,606** states, the starting level is **6882/8192**, and the minimum slack in the exact integer inequality is **723,217,126**, attained at level 6883. Combined with [Lagrange's 101/100 bound](https://github.com/eliottcassidy2000/math/blob/1fa4f07b9be7e8bd3cfc5a8fc2f651da88d39c9a/research/lagrange-collatz-continuous-intercept-101-over-100.md) this gives **0.84 < b_crit ≤ 1.01** for the continuous certificate, not for individual positive integer orbits.

Use the fixed verifier linked from the preceding card:
```js
const check84=verify(84,100,8192,37,2300,193182,100000,false);
if(check84.states!==312606||check84.min!=="723217126"||check84.arg!==6883||check84.start!==6882)
 throw Error(JSON.stringify(check84));
```
