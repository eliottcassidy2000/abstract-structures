# Quarter-turn marks price parity-preserving Newton repairs

The [odd-payment bound](https://github.com/eliottcassidy2000/math/blob/2b52dbb219fcd881e9ac5e4ff7482166557025d0/research/gilbreath-odd-newton-payment-sharp-parity-support.md) reads the signed switch polynomial at −1. If that read is deliberately made zero, the next root of unity gives a different sharp bound. The result below is about distinct frozen addresses, not a prime-gap realization.

Let P(z)=sum ε_x z^x for ε_x∈{0,−1,1} at distinct nonnegative addresses. Suppose the first r moments (grades 0 to r−1) vanish and the grade-r binomial payment C is nonzero. Require an additional parity condition: P has a root of order at least s at −1, and v₂(C)=s. Factor

    P(z)=(z−1)^r(z+1)^s R(z),   C=2^s R(1).

R has integer coefficients. R(1) is odd, so R(−1) is odd and the root at −1 has order exactly s. Write F for the number of nonzero ε_x.

## General quarter-turn bound

P(i) is a Gaussian integer. R(i) reduces to R(1)=1 modulo (1+i), so exactly one of its two coordinates is odd. Put n=r+s.

- If n is odd, then P(i) is a Gaussian unit times 2^((n−1)/2)(1+i)R(i). Both coordinates after dividing by 2^((n−1)/2) are odd; their absolute values are at least one. The ℓ¹ norm is a lower bound for F, because each input contributes ±1 or ±i. Thus F≥2^((n+1)/2).
- If n is even, put L=2^(n/2). The same argument gives F≥L. If moreover 0≤s<r, then **F≥L+2s**. When both coordinates of P(i)/L are nonzero they have opposite parity, so their ℓ¹ norm is at least three; 3L≥L+2s. When one axis is zero, the corresponding address-parity component is nonempty: if all support had one parity, P(−z)=±P(z) would give equal root orders at ±1, contrary to r>s. Both parity components (P(z)±P(−z))/2 vanish to order at least s at 1. A nonzero such component needs at least 2s flips, by equal cardinality and Newton identities for its moments of grades 1 through s−1. Those flips disappear into the zero axis and are extra to the F≥L already counted on the other axis. For s=0 the extra term is vacuous.

For comparison, at s=0 evaluation at −1 gives the stronger bound F≥2^r from the odd-payment result. This is a different restriction, not a lower bound for arbitrary even payments with no parity marks.

## Exact quartic profile

For r=4 and s from 0 through 4, the minimum F is **16, 8, 12, 16, 16**, respectively. Witnesses:

| s | Add | Drop | Payment |
|---:|---|---|---:|
| 0 | positive signs in product with odd lags 1,3,5,11 | negative signs of the same product | 165 |
| 1 | 0,4,7,11 | 1,2,9,10 | 30 |
| 2 | 0,4,5,11,12,16 | 1,2,6,10,14,15 | 60 |
| 3 | positive signs in product with lags 1,2,6,10 | negative signs of the same product | 120 |
| 4 | positive signs in product with lags 2,6,10,22 | negative signs of the same product | 2640 |

A product is ∏(z^d−1), whose subset sums are different because each lag exceeds the sum of earlier lags. The root order at −1 is the number of even lags and the payment is their full product. For the two explicit rows, direct binomial summation gives moments (0,0,0,0,30) and (0,0,0,0,60); both have zero alternating mass, and the second has zero alternating first moment as well. Its mod-four signed histogram is (4,0,−4,0): eight flips carry the real axis count and four invisible flips pay the imaginary-axis cancellation. The second Hasse derivative at −1 is 80.

For context, [the quartic unit](https://github.com/eliottcassidy2000/math/blob/e2fca3211d07fff82c230e2f66031e4768c182cb/research/gilbreath-odd-quartic-unit-exact-sixteen-flips.md) gives payment one instead of 165 at s=0. The conditional next test is whether a given frozen board permits the two named parity components at compatible centers, not just the modulus of the resulting payment.

## Archive transfers

- [E-game dynamical zeta](https://github.com/eliottcassidy2000/math/blob/4e8f39478a1b5b3cddd3c3374d3512f05324569f/05-knowledge/hypotheses/HYP-9133-egame-dynamical-zeta-gap.md): phases on a circle discern a resonance missed by the radius alone. The present observable is the exact real/imaginary phase histogram at i, not a dynamical zeta pole.
- [Ordinal recontact](https://github.com/eliottcassidy2000/math/blob/6e3f517f196f4748ffa18aa93d7cc17615b2e7cc/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/ORDINAL_RECONTACT_DETERMINANT.md): neutral scalar counts can forget a named endpoint contact; a vanishing imaginary total likewise forgets the nonempty parity component that paid for its cancellation.
- [Dyadic Habiro restriction](https://github.com/eliottcassidy2000/math/blob/4026e7149f63ae4505e80facd8c3e55bc2fd7609/05-knowledge/results/habiro_dyadic_exponent_real_place_dichotomy_20261210.md): evaluations at real and imaginary places have different detection power in that model; the elementary polynomial result here explicitly retains the −1 mark and then refines at i. It transports no claim about global shtukas.
