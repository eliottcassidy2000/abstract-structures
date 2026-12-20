# An interior dyadic coordinate has two different one-sided exponents

For one coordinate of the [tilted carry measure](https://github.com/eliottcassidy2000/math/blob/cfd7b199ddde9e83f72ea62b818c5a15ee5e12b8/research/gauss-gilbreath-carry-budget-spatial-fractal-law.md), take any interior dyadic point x. At sufficiently fine dyadic scale r, the measures of the two adjacent intervals obey
```
 μ([x,x+2^(-r)))  ~ C+ (2/λ)^r;
 μ((x−2^(-r),x))  ~ C− (max(1,2z)/λ)^r              if z ≠ 1/2,
                    C− r λ^(-r)                    if z = 1/2.
```
The constants are positive and may depend on x and z. Thus the right exponent is always log₂(λ/2), as at [an outer edge](https://github.com/eliottcassidy2000/abstract-structures/blob/5fca3280dbf1d88b95dbc6a3e8872a99a48ae5a5/abstract-concepts/gilbreath-triangular-carry-fractal-edge-and-corner-laws.md); the left exponent has a transition at tilt z=1/2, i.e. carry density (1−3/√17)/2. They are distinct for every subcritical tilt. The endpoint x=1 is different: approaching from the left has exact strip mass λ^(−r), independent of which side of the transition z lies.

**Proof.** Fixing an individual coordinate digit to 0 or 1 gives restricted forward matrices
```
 M0=[[2,0],[1,z]],    M1=[[1,z],[0,2z]].
```
If x has minimal dyadic denominator 2^s, the right interval's high s digits are the binary word for x, ending in 1, and the rest are zeros. The left interval uses the predecessor word ending in 0, followed by ones. Let V+ and V− be the respective prefix vectors obtained by acting on the final carry vector e0 with those s digit matrices in reverse order. These vectors are nonnegative and nonzero. The last digit in the right prefix ensures V+ has positive first component; the last digit in the left prefix ensures V− has positive second component. With ℓ the positive left Perron vector of T, the two masses are proportional to λ^(−r)ℓ M0^(r−s)V+ and λ^(−r)ℓ M1^(r−s)V−. The triangular matrices give the stated dominant powers, and at 2z=1 the nonzero upper diagonal of M1 yields its linear Jordan factor. For x=1 there is no prefix and M1^r e0=e0. Nonatomicity follows, for example, from a uniformly positive probability of each next bit in either carry state.

These are one-sided coordinate masses of the register measure, rather than the full two-dimensional dimension or a statement about consecutive primes.
