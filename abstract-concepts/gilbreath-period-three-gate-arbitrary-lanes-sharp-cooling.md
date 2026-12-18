# Period-three gates: arbitrary lanes cool in exactly ceil(3(M−1)/2) steps in the worst case

The [three-gate transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/f57208b549d40f38011906359c297ae9ec834606/abstract-concepts/gilbreath-three-gates-exact-integer-maximum-transfer.md) and [Littlewood's three-periodic witness](https://github.com/eliottcassidy2000/math/blob/c4bc2354f7a081d800ecb5b4213584488c1b908b/research/littlewood-gilbreath-period-three-integer-cooling-witness.md) separate a periodic **gate** from a periodic **height**. With only the former required, the exact largest possible height at time t, for any initial integer height cap M≥1, is

    max(1, M − floor(2t/3)).

In particular, the worst time to reach binary is ceil(3(M−1)/2), versus [M on the three-periodic height lane](https://github.com/eliottcassidy2000/math/blob/efec149a7e1de3399f6996ee989d5e46e6c7ff7c/research/riemann-gilbreath-period-three-all-height-cooling-bound.md) for M≥2. The path bound's slope 1/2 is not sharp; the integer overlap bound's slope 2/3 is attained. This is a synthetic gated lane, not an assertion about the primes.

## Upper bound, including the remaining one or two steps

Use the forward-coordinate update x'_i=G_(g_i)(x_i,x_(i+1)) with G_g(u,v)=||u−g|−|v−g|| and g'_i=g_i XOR g_(i+1). Every gate row has the same period-three word of weight two, up to phase. Each three-step cone therefore loses two units down to the binary cap by the linked three-gate transfer (cap 2 loses at least one). One extra step never increases the cap. Two extra steps decrease any cap ≥2 by at least one: if the second gate is 1 this follows at once from G_1; if the second gate is 0 its two parent gates must agree, hence both were 1 because gate zeros are nonadjacent. In the latter case both input heights are already lower, and subtraction cannot increase their maximum. Binary rows stay binary.

## Matching lower bound from one marked boundary

Take gate row g=(011) repeated and set the heights at positions 1,2,... to that same binary row shifted by one address, x_(i+1)=g_i. Replace height x_0 by M. The whole tail remains a shifted copy of the corresponding evolving gate row, because on binary inputs either G_0 or G_1 is XOR. The height at position zero is therefore updated against the gate bit itself:

    x_0' = G_(g_0)(x_0,g_0) = |x_0−g_0|.

The boundary visits (0,1,1) repeatedly under the Pascal XOR update. Until the spike reaches 1 it thus loses exactly floor(2t/3). Thereafter, the nonzero periodic binary tail always attains 1. This proof uses the one-way dependency to keep the binary tail independent of the boundary. The witness needs one spike and a translated Pascal gate, not more large values. Every finite time is witnessed in a finite dependency cone. As a short example, cap 4 uses (4,0,1,1,0) under gates (0,1,1,0) to leave a height 2 after four steps, although all three-periodic cap-four height lanes are already binary then.

The bridge to checking actual prime arrays is a proof obligation: a periodic suffix can be modeled by this copied-gate mark, but arbitrary prime parity rows have no established uniform periodicity. A useful test is how long a bounded-height marked prime window can shadow the copied gate at the boundary before a real discrepancy forces faster cooling.