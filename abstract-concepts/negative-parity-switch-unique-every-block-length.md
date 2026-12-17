# The negative-parity switch is unique at every length m≥5

The [two-configuration theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/0d384e9509a8022d876592251d0802d70736702c/abstract-concepts/negative-parity-block-exact-fixed-energy-two-configurations.md) reduces the moment maximum to equal weights or one zero. The [large-order result](https://github.com/eliottcassidy2000/math/blob/3ebde5622cc38ba1d330b82bfd746c5f8b7aea5b/research/heraclitus-negative-parity-switch-uniqueness-large-blocks.md) proves one switch eventually. Here there is exactly one strictly positive switch for **every integer m≥5**, proved analytically for m≥12 and by 5,178 exact rational cells for m=5,...,11. Lengths 2 through 4 have no positive switch.

Let x>0 be the common tilt in the equal candidate, c=sqrt(m/(m−1)), t=tanh x, and write its log moment minus the one-zero candidate's as D=A−B, where
```
A=m log cosh x − (m−1) log cosh(cx),
B=−log(1−t^m),         d=m−sqrt(m(m−1)).
```
All derivatives with a prime are in x. The key is not global monotonicity of B'/A', but monotonicity in the only range where D' can fail to be negative.

## A derivative comparison for all lengths

With F(x)=tanh x−x sech² x, differentiation in the scale gives
```
A'(x)=m integral_1^c F(sx) ds/s².
```
Also A'<d, since A'=d tanh x−sqrt(m(m−1))(tanh(cx)−tanh x). On the other side
```
B'=m t^(m−1)(1+t)/Σ_(j=0)^(m−1)t^j,
```
strictly increasing from 0 to 2, because t^(m−1)/Σ t^j is 1/Σ t^(−j). Let t₀ be its unique crossing of d. After t₀ the derivative D' is strictly negative.

Before t₀ we compare elasticities, i.e. derivatives in log t. The elasticity of A' is no larger than that of F. Indeed F'(x)=2x sech² x tanh x and xF''/F'=1+2x/sinh(2x)−2x tanh x strictly decreases. This implies xF'/F decreases: its reciprocal is integral_0^1 F'(xu)/F'(x) du, whose integrand increases in x for 0<u<1 by the preceding logarithmic derivative comparison. Hence the logarithmic derivative of F(sx) in x is at most that of F(x) for s≥1; averaging proves the claim for A', and changing from x to log t multiplies by the same positive factor.

The elasticities admit the explicit bounds
```
E_A(t) ≤ E_F(t)=2t² atanh(t) / [t−(1−t²)atanh(t)],
E_B(t) = m−1−J_m(t)+t/(1+t),
J_m(t)=Σ j t^j / Σ t^j.
```
Both J_m and E_F increase in t: the derivative in log t of either weighted degree mean is its variance, and F as a function of t has the positive series Σ_(j≥1) 2t^(2j+1)/[(2j−1)(2j+1)]. It also follows from that series that E_F≤3 atanh(t)/t.

For m≥12, t₀<1−1/m: at that endpoint B'≥t^(m−1)(1+t)> (1+t)/3>d, using (1−1/m)^(m−1)>e^(-1)>1/3 and d≤d_5<66/125. On 0<t≤t₀ we then have
```
E_F ≤ (3/2) log(2m−1)/(1−1/m) < (m−1)/2 ≤ E_B .
```
The strict middle inequality is 3 log(2m−1)<(m−1)²/m. It holds at 12, and the derivative of the right side exceeds the left derivative thereafter. The last inequality uses J_m≤(m−1)/2.

For the smaller lengths the replay below proves E_F<E_B all the way through rational points past t₀. Thus B'/A' increases strictly until t₀, starting at zero since it is O(x^(m−4)). Consequently D'=A'(1−B'/A') can change sign only once before t₀, from positive to negative, and is negative thereafter. D starts at zero and is positive at small x. At infinity it tends to −infinity because its slope is d−2<0. This proves the unique switch.

## Integer-only cells for m=5,...,11

Use endpoints u/1000 with u in [631,683,722,753,777,798,814] respectively. Each satisfies B'>66/125>d. In cell [(k−1)/1000,k/1000], bound E_B below using J_m at the right endpoint and t/(1+t) at the left. Bound E_F above by using its monotonicity and upper-bounding atanh(k/1000) with the first twenty odd terms plus a geometric tail. This overestimate is monotone in the atanh argument in the displayed formula. No decimal rounding is used.

```js
const D=1000n,J=20n;
let L=1n;
for(let j=0n;j<=J;j++)L*=2n*j+1n;
let nchecks=0;
const U=[631,683,722,753,777,798,814];
for(let i=0;i<U.length;i++){
  const m=BigInt(i+5),u=BigInt(U[i]);
  for(let k=1n;k<=u;k++){
    let S=0n,E=0n;
    for(let j=0n;j<m;j++){
      const z=k**j*D**(m-1n-j); S+=z; E+=j*z;
    }
    if(k===u&&125n*m*k**(m-1n)*(D+k)<=66n*D*S)throw Error("cut");
    let P=0n;
    for(let j=0n;j<J;j++){
      const z=2n*j+1n; P+=L/z*k**z*D**(2n*J-z);
    }
    const R=D*D-k*k;
    const xn=P*R+L/(2n*J+1n)*k**(2n*J+1n)*D, xd=L*D**(2n*J)*R;
    const A=2n*k*k*xn, B=D*k*xd-R*xn;
    const d=D+k-1n, low=((m-1n)*S-E)*d+(k-1n)*S;
    if(B<=0n||low*B<=A*S*d)throw Error("cell "+m+" "+k);
    nchecks++;
  }
}
if(nchecks!==5178)throw Error("count");
```

### Archive transfers

- [The marked Pell orthogonality model](https://github.com/eliottcassidy2000/abstract-structures/blob/91cd60e9e4880ab890e471ec6a12776ca5c38134/abstract-concepts/pell-squareclass-separation-and-random-named-root-chowla.md) separates a random-sign comparison from arithmetic sign determination.
- [Shifted covariance by the exact conductor](https://github.com/eliottcassidy2000/abstract-structures/blob/84f7c6ea3e78455032db05886ef80a7fff39b896/research/grh-exact-conductor-energy-unweighted-tournament-slices.md) keeps named modes before forming a norm. Here keeping the sign of D' makes the extremal transition identifiable rather than just bounding its size.
- [Hard square-complement cutoffs](https://github.com/eliottcassidy2000/math/blob/63b10ecec48548481926665d5c3088f2abd57dc3/research/twin-chowla-cubic-gate-square-complement-four-fifths.md) use different estimates on the two sides of a moving threshold. Here the derivative equality B'=d is the exact division point, not an asymptotic guess.

This closes the remaining finite lengths and the large range together. Neither the negative-parity envelope nor this transition analysis proves the deterministic twin-prime estimate.
