# Three product reads and the mass expose the fourth CRT moment

Extend [Hadamard's third-order mass-marked read](https://github.com/eliottcassidy2000/math/blob/28e73fe4372d2822e65fa117de2ddacff3fcc3ea/research/hadamard-gilbreath-crt-mass-marked-third-moment-envelope.md). On one tail write P_j=∏(1−jx) for j=1,2,4, R=P₂/P₁, H=P₄/P₁, and m=Σx. There is a fourth-order cancellation:
```
F = −32 log P₁ +12 log P₂ −log P₄ −12m
  = −21 log P₁ +12 log R −log H −12m.
```
Terms of degrees one, two and three cancel. The contribution of a slot x is the absolutely convergent series
```
g(x)=Σ_(k≥4) [(2^k−4)(2^k−8)/k] x^k = 24x⁴+O(x⁵).
```
This does not require measuring an additional product at an optimizer: the zero-score equation for the known prefix products C_j gives
```
P₁=1/(4C₁−4C₂R+C₄H).
```
Thus this is a fourth-order consistency constraint on an optimizing tail's existing R,H reads and its mass. Away from zero score the same equality is not available.

## Sharp relaxed bounds with both lower moments marked

Allow 0≤x≤h<1/4 and sample a slot with weight proportional to x. The probability variable X then has mean μ=Σx²/m and second moment ν=Σx³/m. The new read per unit mass is E φ(X), with φ(x)=g(x)/x extended continuously at zero. Its third derivative is positive on the interval, by the positive power series. For 0<μ<h, the exact range in the probability relaxation with those two moments has endpoints
```
lower: (μ/b) φ(b),       b=ν/μ;
upper: [(h−μ)/(h−a)] φ(a) + [(μ−a)/(h−a)] φ(h),
                         a=(hμ−ν)/(h−μ).
```
The lower endpoint corresponds to the two atoms 0 and b; the upper to a and h. The probability weights are nonnegative by μ²≤ν≤hμ. In the zero-variance or endpoint cases use the single atom directly.

For the lower envelope use the quadratic agreeing with φ at zero and agreeing in both value and derivative at b. Its error is nonnegative: the Hermite remainder has the sign of x(x−b)². Therefore its expectation, determined by the first two moments, bounds Eφ from below and is attained by the stated two atoms. For the upper bound interpolate in value and derivative at a and in value at h; the error has the sign of (x−a)²(x−h), giving the other direction. An atom at zero is allowed in the relaxed mass distribution, not claimed to be a genuine selected prime slot.

The formulas are inequalities for the fixed-carrier CRT tail. Marking additional moments does not decide exact branch ties or prime adjacency; it supplies a higher-order compatibility test when bounds on the lower moments are available.
