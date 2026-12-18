# Optimal finite multiface cap when character orders may be mixed

The [single-order finite-cap theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/ea8557379b812d3d344c21a81a4838f9134cb187/abstract-concepts/gilbreath-multiface-ramified-sensor-exact-cap.md) has a mixed-order counterpart. Fix a total clock L≥2, allowing any number of auxiliary characters of orders dividing L. Each character must kill the unpinned support primes. For the common all-minimal face and full drift cap, at most **two** auxiliary primes attain the best possible first-alias height. The only intrinsic loss is when the *prime 2 itself* is pinned and 8 divides L.

Let D_0 be the all-minimal drift and p_min the least pinned prime. The maximal first-alias log-height above log D_0 is
```
L log(p_min)     except if 2 is pinned and 8 divides L,
(L/2) log(2)    in that exceptional case.
```
Below the displayed threshold the same joint equality bit works for every drift. At the threshold an axis drift necessarily has the same readings as D_0. This result is about physical auxiliary-prime reads of restricted orders, followed by one output bit, not about reading the full residue modulo each auxiliary prime.

## Matching upper and lower bounds

Each pinned coordinate has order dividing L in any bank, so its L-th power already aliases. If 2 is pinned and v_2(L)≥3, every allowed character order with full two-adic valuation contains the quadratic relation √2 (discriminant 8). It must send 2 to an even character exponent. All other character orders divide L/2. Hence the joint order at 2 divides L/2, no matter how many auxiliary primes are used. This gives both necessary bounds.

Write L=2^a u with u odd. Select one character of order 2^a and one of order u, omitting a factor if it is 1. Prescribe the **same integral coefficients** in both: 1 on every pin, except use 2 on the prime 2 when a≥3; use zero on all unpinned primes. At odd order every coefficient vector is realizable. At pure two-power order the only potential positive supported quadratic field has discriminant supported just at 2, so is Q(√2), present exactly at a≥3. The coefficient vector respects it. Kummer selection and Chebotarev therefore supply both auxiliary primes.

The bit tests whether both normalized reports equal their baseline. By the Chinese remainder theorem this is one test that the sum of the positive coefficient weights of the pinned increments is zero mod L. Every nonface alias has coefficient sum at least L. Its log-height price is at least L times the smallest ratio log p/coefficient, attained by a single axis since each coefficient is 1 or 2 and divides L. This exactly matches the upper bounds. The [mixed-order kernel theorem](https://github.com/eliottcassidy2000/math/blob/23bae6b34d01ea4afaec10ac89ea9a99c132ecdc/research/riemann-gilbreath-kummer-mixed-order-bank-repairs-quadratic-loss.md) describes recovery of the *whole register*; the two primes here suffice to decide the all-minimal face without recovering that register.

## When one prime suffices

If 2 is pinned and 8 divides L, one order-L character already attains the optimal half-cap: use coefficient 2 on every pin, which satisfies every quadratic relation. In all other cases attaining the full cap with one prime forces order L (a proper divisor is at most L/2 and would alias on the cheapest pinned axis). Apply the single-order theorem at m=L: at odd L one prime always suffices; at even L it suffices precisely when the projected relation space has no odd support wholly on pinned primes smaller than p_min². This is the sharp one-versus-two threshold, since the pure-factor construction always gives two.

For support {2,3,5}, pins {2,3}, and L=12, the single-order cap has first alias D/D_0=729. The mixed bank has first alias D/D_0=4096. It can use Q=13 at order 3 and Q=101 at order 4: the characters of 2 and 3 agree, with values 3 and 10 respectively, of those exact orders, and 5 has character 1 in both. Even unlimited auxiliary reads cannot repair the intrinsic 2-loss at L=24 when 2 stays pinned. These are properties of allowable smooth drift marks, not of actual prime runs.
