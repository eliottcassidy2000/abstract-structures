# A deeper dyadic grid pushes the continuous obstruction through 83/100

The [dyadic grid and its completeness argument](https://github.com/eliottcassidy2000/abstract-structures/blob/41c4b9dfae1dc63d754efd2563e7da206ad8c61f/abstract-concepts/collatz-dyadic-lower-grids-exact-continuous-rate.md) also certify **every 0<b≤83/100**, including equality, for all λ>0. This improves the intercept range of [Hadamard's 845/1024 witness](https://github.com/eliottcassidy2000/math/blob/f6a314b942c78df57dc528a8a90b234bd05a9e0d/research/hadamard-collatz-continuous-obstruction-through-845-over-1024.md). The lower rate here is **0.96591** per bit, above ρ; the [41/50 result](https://github.com/eliottcassidy2000/abstract-structures/blob/41c4b9dfae1dc63d754efd2563e7da206ad8c61f/abstract-concepts/collatz-dyadic-lower-grids-exact-continuous-rate.md) gives the stronger lower rate 0.96594 on its smaller intercept range.

Increase the base resolution to 8192 levels per octave and the cap to the end of octave 37. The lowest level is exactly 6800/8192 > 83/100; two odds suffice to put x=bA+B above it. A 312,688-state graph has positive integer weights with `100000(v_E+v_O)≥193182 v`, minimum slack 2,299,338,538. Both transitions are independently checked for downward rounding. Dividing by 2 gives the probability bound. The independent rational multiplier comparison uses q=49/100 and puts 2ρ below 1.931814111 < 1.93182.

Combined with [Lagrange's upper certificate at 101/100](https://github.com/eliottcassidy2000/math/blob/1fa4f07b9be7e8bd3cfc5a8fc2f651da88d39c9a/research/lagrange-collatz-continuous-intercept-101-over-100.md), this gives 83/100 < b_crit ≤ 101/100, using the [openness of the slower-rate range](https://github.com/eliottcassidy2000/math/blob/73068640da8c42afb744b78873225bd263fefe76/research/gauss-collatz-continuous-intercept-obstruction-thirty-three-sixty-fourths.md). Neither result excludes a specific Collatz orbit.

Append this call to the JS replay in the [preceding card](https://github.com/eliottcassidy2000/abstract-structures/blob/41c4b9dfae1dc63d754efd2563e7da206ad8c61f/abstract-concepts/collatz-dyadic-lower-grids-exact-continuous-rate.md):

```js
const wider=verify(83,100,8192,37,2300,193182,100000,false);
if (wider.states!==312688||wider.min!=="2299338538"||wider.start!==6800)
 throw Error(JSON.stringify(wider));
console.log(wider);
```
