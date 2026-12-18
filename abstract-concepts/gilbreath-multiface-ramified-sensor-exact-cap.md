# The exact finite cap for a ramified multiface sensor

The [equal-phase multiface bit](https://github.com/eliottcassidy2000/abstract-structures/blob/53133be3ad1c467aef771816360d91b1fddd5465/abstract-concepts/gilbreath-one-auxiliary-bit-sharp-multiface-cap.md) can fail when cyclotomic quadratic relations force some pinned coordinate even. Allowing unequal phases restores a sharp optimal cap. The answer needs only a binary linear system and the ordered weights log p, not an optimization over the auxiliary primes or over the positive exponent vectors.

Let P be the support, I the nonempty set of pins, m≥2 an even character order, and D_0 the all-minimal drift. Consider drifts D=D_0∏p^(x_p), x_p≥0. Require that the sensor kill each unpinned coordinate and distinguish the target x_i=0 for all i in I from its complement using one auxiliary m-character. Let R be the binary space of [quadratic relations](https://github.com/eliottcassidy2000/math/blob/645173cd8e90934dd90e3029de60ea9addb4af41/research/gilbreath-signed-shell-even-kummer-exact-obstruction.md), and R_I its projection to the pinned coordinates. Write p_min=min I. If R_I contains an odd-weight word, let p_* be the smallest possible largest prime in the support of such a word. Otherwise p_*=infinity.

The largest possible first-alias log-height, measured from D_0, is exactly
```
m · min(log p_min, (log p_*)/2).
```
Thus any strictly lower full cap admits an exact bit, and at equality every such auxiliary character already has a false positive. The assertion deliberately requires unpinned coordinates to be killed; a sensor allowed to use them at a bounded cap is a different problem.

## Why coefficients 1 and 2 suffice

Write the character exponents relative to an m-th root of unity as v_i mod m. By the quadratic relation test their parity vector b must lie in R_I^⊥, and every such vector is realizable by an auxiliary prime.

A repeated increment on coordinate i alone aliases after ord(v_i) steps. This order is at most m for b_i=1 and at most m/2 for b_i=0. Therefore the best possible log-height at a given parity assignment is at most m times the least of the costs log p at odd coordinates and (log p)/2 at even coordinates. The bound is attained simultaneously by choosing v_i=1 at an odd coordinate and 2 at an even coordinate. These positive integer representatives force an alias to have total coefficient weight at least m, so no mixed positive exponent vector can alias below the least ratio bound; an axis vector attains it. When m=2 the coefficient 2 is literally zero modulo m but the same positive-representative argument gives its correct one-step alias. The decision bit is equality to the report of D_0.

## Ordered linear algebra

A proposed least cost τ≤log p_min requires odd parity on every pin with (log p)/2<τ; other pins may have either parity. Setting those required coordinates to one is consistent with R_I^⊥ iff every word of R_I supported entirely on the required coordinates has even weight. This is the ordinary orthogonal-complement condition for a coordinate projection. The first failing requirement therefore comes from the odd word having the smallest largest prime p_*. The strict inequality in the list of required coordinates ensures the endpoint τ=min(log p_min,(log p_*)/2) is attainable.

## Example

At support {2,3,5}, pins {2,3} and m=12, the only nonzero quadratic relation is {3}. The optimal coefficients are 1 at 2 and 2 at 3. An explicit auxiliary prime is Q=8269: the character of 2 is 2366 of order 12, that of 3 is its square 8112, and that of 5 is 1. Trial division through 90 and modular powers verify this. The first alias is D_0·3^6=D_0·729. Using coefficient two at both pins would already alias at D_0·2^6=D_0·64; requiring common primitive coefficients is impossible. In contrast the {3,7}, order-42 relation has even weight on both pins, so their joint reader loses no order.

This keeps the exact marked face under a physical height cap; it does not assert that an admissible wheel phase is realized by actual consecutive primes.
