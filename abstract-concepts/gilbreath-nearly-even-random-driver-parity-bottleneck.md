# A dense driver bank can still have a rare parity bottleneck

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/377e294c419103f5ed500f08e8f8c44f61a78a92/research/gilbreath_nearly_even_dense_driver_critical_parity_clock.md) · [Random fold reset clocks](gilbreath-random-driver-renewal-and-finite-reset.md)

Choose drivers uniformly within even or odd sites of [0,C], making the odd choice with probability epsilon. If C epsilon tends to lambda>0, the time/C limit keeps the entrance parity. On a two-height interval, parity flips at rate lambda and absorption occurs only on the odd rail at rate 2. Wider intervals give the same coupled size-and-parity generator, with an entrance limit from increasing sizes.

When epsilon is positive but o(1/C), an odd-rail pair has a rate-2 exponential limit on the time/C scale but its mean on that scale tends to 1, not 1/2. Rare switches to the even rail carry the extra mean; their waits are of order 1/epsilon. This shows why many available drivers and uniformly positive probabilities are different hypotheses, without making a randomness claim about primes.
