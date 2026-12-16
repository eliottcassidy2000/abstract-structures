# Inverse-difference ramps repair a prime wheel without moving deep marks

**Carrier.** An integer difference triangle with a repeated source prefix and a marked comparison below row one.

**Move.** Add a nonnegative linear ramp to the source row. With weakly nonnegative first comparisons, the ramp adds a constant to the entire first row and disappears in the second row. Deep comparison signs are unchanged. Prefix sums of the source become a quadratic polynomial plus a short exceptional tail.

**Why it works.** A constant source shift leaves an arithmetic progression of offsets, so a long prefix can force vanishing slope at every small prime, imposing a primorial condition. A nonzero source ramp replaces that progression with a quadratic image of size at most (p+1)/2. A tail of at most k exceptional offsets cannot fill the field when p>2k+1, unless the quadratic coefficient vanishes. Choose the few small-prime parameters separately.

**Exact example.** [Right-edge four-from-tip sign](https://github.com/eliottcassidy2000/math/blob/ac64b4f87a8485df217f02a0cb5d6e7870df8c61/research/fermat-gilbreath-quadratic-ramp-prime-wheel-all-widths.md): a three-exception tape needs only an extra P or 3P in peak within the ramp family. No local admissibility argument alone establishes the endpoints or excludes intervening primes. See also the [two strict midpoint orientations](gilbreath-midpoint-sign-sharp-span-and-prime-admissibility.md), where freezing the signed response does not freeze arithmetic cost.