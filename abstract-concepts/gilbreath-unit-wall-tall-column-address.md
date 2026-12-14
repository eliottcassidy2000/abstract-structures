# A saturated unit wall constrains the address of the rightmost tall seed

Extend [the sporadic-wall uniqueness above the width budget](https://github.com/eliottcassidy2000/math/commit/149f25ff381c0810f2d111b531f838046551fe5e). Take the unit wall and dyadic width d=2^h, with M>=4. Assume full-deadline saturation, so the initial row takes values in {0,M}, and the corner at time d−1 has row (M,1,...,1), by the cited saturation lemma.

Suppose the rightmost M is NOT the leftmost column, and let j be the distance of its immediate right neighbor from the external wall, giving j=0 if the rightmost column itself was M. Everything strictly right of the chosen column is initially zero. The wall is identically one. Thus the binary driver incident to the chosen M has value binom(t,j) mod 2 at time t>=0. This follows by the Pascal recurrence with initial zeros and constant boundary; for j=0 the expression is also valid.

Until the selected value first reaches 1, each driver 1 subtracts exactly one. So reaching the forced corner value 1 by time d−1 requires at least M−1 unit payments among t=0,...,d−2. Lucas gives exactly

    2^(h−popcount(j)) − 1

such payments, since the full dyadic range contains 2^(h−popcount(j)) and the last binary address d−1 always contributes one. Therefore a necessary condition for a non-leftmost rightmost M is

    M <= d / 2^popcount(j).

In particular, if d/2<M<=d then every nontrivial saturated seed must put M in the final column: j=0 is the only option. In the range d/4<M<=d/2 a nontrivial seed can instead have its rightmost M one place left of the wall-distance positions indexed by powers of two. More generally the eligible non-leftmost addresses are bounded by Hamming layers, not just by distance from the wall. This condition is necessary, not a claim that every eligible column extends to a saturated seed.

The same proof with non-dyadic width keeps the exact truncated binomial count instead of its dyadic closed form, whenever the same corner condition holds. This is a synthetic corridor statement and gives no claim about locating a certified binary wall in prime-gap data.
