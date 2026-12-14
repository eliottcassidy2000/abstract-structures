# Binary zero-clock recognition at 3D/2 digits: a half-integral Kummer gate

Improve the cyclic binary zero-augmentation stopping bound in [the finite recognition theorem](https://github.com/eliottcassidy2000/math/blob/019c0729e008e19d393e2a4ff4b413f093edd5d6/research/rule90_general_prime_clock_frobenius_finite_recognition_20261214.md) and its [ramified trace refinement](https://github.com/eliottcassidy2000/math/blob/c1667d0bafa67d61fa07894d54c25e24958afe3dfc/research/rule90_binary_clock_terminal_precision_ramified_trace_20261214.md). Let D=2^h with h≥2 and work on any unramified coefficient factor O[C_D]. If a zero-augmentation seed has a solution of σ(U)=U² modulo 2^(3D/2), it is the zero seed. This is a sufficient bound in all widths and **exact at D=8**, over every unramified coefficient factor, by Neményi's [literal mod-2048 false lift](https://github.com/eliottcassidy2000/math/blob/945d8143717bc251b118971169e9da7f8b6adfe8/research/nemenyi_rule90_frobenius_precision_exponential_lower_bound_20261214.md). That author also established the eight-clock cutoff by [next-digit enumeration](https://github.com/eliottcassidy2000/math/blob/4cc6f7e834eab4592f5301431e9a8ba1eb43342d/research/nemenyi_rule90_frobenius_precision_exponential_lower_bound_20261214.md#exact-12-digit-stop-on-the-eight-clock). The following proves it without enumeration and gives the general bound analytically.

## Primitive value and a nearby radical

Write r=3D/2, m=D/2, K=Frac(O), and z_j=U(ζ_(2^j)) at compatible roots, including z_0=U(1) and z_1=U(−1). Put z=z_h. The valuation is normalized by v(2)=1. Extend the unramified coefficient Frobenius φ by fixing the compatible roots; this is possible because cyclotomic and unramified parts are disjoint. The equation gives
```
v(z_0)≥r,    z_j²≡φ(z_(j−1)) mod 2^r .
```
The first uses zero augmentation residue: if 0<v(z_0)<r then the two augmentation terms have distinct valuations and their difference cannot vanish mod 2^r. In particular v(z)≥r/D=3/2.

If v(z)≥2 then v(z_j)≥min(r,2^(h−j+1)) by repeated squaring. This makes the original coefficient vector even. To see it explicitly, let U_j be the projection onto the order-2^j clock. Inductively U_j is divisible by 2^(h−j+1). At j=0 this follows from the augmentation. At step j≥1, U_(j−1) gives the pairwise coefficient sums of U_j divisible by 2^(h−j+2). Evaluation at ζ_(2^j) gives the corresponding differences divisible by the same power, since the first half powers of that root form the primitive cyclotomic integral basis over O, and min(r,2^(h−j+1))≥h−j+2. Adding or subtracting the two yields the claimed divisibility of U_j. Thus a nonzero seed would require 3/2≤v(z)<2.

Iterating down to the order-two root gives z^m≡b mod 2^r with b=φ^(h−1)(z_1)∈K. Since m v(z)<r, b is nonzero and has that exact valuation. The ratio b/z^m lies in 1 plus terms of valuation at least r−m v(z)>D/2≥h. Divide its 2-adic logarithm by m and exponentiate; the exponent has valuation >1, so the log and exp are inverse there. Multiplying z by this near-one root gives y∈K(ζ_D) with y^m=b exactly and v(y)=v(z).

## The half-integral gate and the final digit

For any such radical y and any cyclotomic Galois element τ, τ(y)/y is an m-th root of unity. Let c be conjugation on ζ_D (inverse on roots of unity, fixing K). Multiply y by a D-th root of unity to get y′ fixed by c: since c(y)/y∈μ_m, it is a square of a root in μ_D. For each τ the ratio τ(y′)/y′ is in μ_D, and it is c-fixed by commutativity. It is therefore ±1. This implies (y′)²∈K, so v(z)=v(y)∈(1/2)Z. The only remaining valuation is exactly 3/2.

Finally project the original approximate equation onto C₂. Write this projection E+JF, with E=(z_0+z_1)/2 and F=(z_0−z_1)/2. The coefficients of σ on that clock are on the constant rail, so 2EF must be divisible by 2^r. But v(z_1)=m v(z)=r/2, and v(z_0)≥r. Hence
```
v(2EF)=v((z_0²−z_1²)/2)=r−1,
```
a contradiction. The lost digit is forced by a marked odd coefficient on the final two-slot projection, not by losing arbitrary digits in an inverse Fourier transform. The lower bound 3D/2−h from the four-tap construction and this upper bound now differ by at most h digits. The unit branch has its [separate logarithmic stopping law](https://github.com/eliottcassidy2000/abstract-structures/blob/d4fc91efed357947fda66a5dfc4564be7176574a/abstract-concepts/rule90-clock-sharp-unit-frobenius-digits-and-mod4-count.md).

This is a local precision result. It does not supply an ordinary integral operator shared by all clocks, a global shtuka, or a Gilbreath wall-height certificate.

## Three historical transfers

- [Transverse residue sidecars](https://github.com/eliottcassidy2000/math/blob/023ffd60f74f8e53957df9d87e424f863c1a3927/07-reflections/transverse-residue-sidecars-across-lrc-factorial-jacobian-and-dirichlet-frontiers-codex-20260816.md): preserve the last odd coefficient rather than only the quotient values. The scalar valuation alone permits the half-integer candidate that this sidecar excludes.
- [Odd symmetry beyond Sylow](https://github.com/eliottcassidy2000/math/blob/6cdfcfdcf243923208302be9dd8731ef76cd9ca1/05-knowledge/results/odd_symmetry_beyond_sylow_and_affine_circulant_rules_20261019.md): the action of a commuting symmetry on a residual character imposes a stronger compatibility than checking orbit sizes separately. Here conjugation reduces the radical character to signs.
- [Base-14 Kaprekar arc walks](https://github.com/eliottcassidy2000/math/blob/9992fd713eb8696c92884859b690b366c002d149/05-knowledge/results/chanpak_kaprekar_decimal_20261123/BASE14-CYCLES.md): a necessary terminal step can force extra cost even when an earlier scalar height is exactly attained. Here the last two-slot step, not the primitive height alone, rejects the false lift.

The replay independently checks the eight-slot lower witness and the numeric valuation budgets; the upper bound is the proof above.
```js
const val=x=>{if(!x)return Infinity;let n=0;while(!(x&1n)){x>>=1n;n++;}return n;};
const V=[17,74,1,198,1311,330,1711,454].map(BigInt);
function residual(U){const D=U.length,A=Array(D).fill(0n);for(let i=0;i<D;i++){
 A[2*i%D]+=U[i];for(let j=0;j<D;j++)A[(i+j)%D]-=U[i]*U[j];}return A;}
if(Math.min(...residual(V).map(val))!==11)throw Error("eight-clock lower");
for(let h=2;h<=20;h++){
 const D=2**h,r=3*D/2;
 if(D/2<h)throw Error("logarithm safety");
 for(let j=1;j<=h;j++){
  if(Math.min(r,2**(h-j+1))<h-j+2)throw Error("gluing budget");
 }
 if(Math.min(r,2*3*D/4)-2!==r-2)throw Error("parity gap");
}
console.log("literal lower witness and twenty-level valuation budget");
```
