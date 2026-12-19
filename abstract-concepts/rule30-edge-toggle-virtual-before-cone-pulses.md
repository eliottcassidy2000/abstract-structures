# The low-edge Rule 30 toggle is entirely a before-cone effect

For the fixed one-cell Rule 30 orbit and the linear source split S_t(i)=u_t(i)u_t(i+1), observe at the center at times m·2^k, m≥1 fixed. For any finite set of inward offsets d≥0 from the low-X edge i=−s+d, extend each eventual periodic source tape backwards to s=0 with its eventual phase, calling this pure periodic extension b_d(s). Then the exact eventual dyadic toggle is

    XOR over retained d, and 0≤s≤floor((d−1)/2), of
    b_d(s) times [X^(d−2s−1)] (1+X+X²)^(-s−1) over F₂.

Thus it comes **only** from virtual pulses of the backward periodic extension before their selected ray can have both inputs inside the true cone. Correcting an early pulse already inside the cone does not change the toggle. This localizes the [three-coefficient Cartier test](https://github.com/eliottcassidy2000/math/blob/86f2fc708087d98e2daf4d01bc4e06d6edf2a713/research/rule30-edge-source-universal-dyadic-toggle.md) to a finite, geometric boundary budget. The statement is about one linear contribution in the [edge-source decomposition](https://github.com/eliottcassidy2000/abstract-structures/blob/a5344eda4c2f5f91d0df304e50499b3367e2593f/abstract-concepts/rule30-edge-source-dyadic-cartier-clock.md), not the full center.

## Proof

At the center the delay is zero. For the pure periodic extension of a fixed ray i=−s+d, use a power-of-two common period P>d+1. Writing its source response over Q^P as in the edge-source proof and extracting every P-th exponent leaves time degrees 0 and 1 and space exponents −1,0,1. This bound applies to the low edge too because the pure pulse numerator has degree below P. Its dyadic contribution therefore eventually settles: the six-dimensional Q map already satisfies M³=M² for either sign.

The true source differs from this extension by finitely many pulses. For a pulse at time s and low-wing offset d, its response is t^(s+1)X^(d−s)/(1−tL). Choose a power of two P much larger than s+d+1, write it over (1−tL)^P, and divide exponents by P after retaining divisible pairs. The numerator can only contain t, tX or tX⁻¹. The spatial window at its time-degree-one term is

    d+1−P ≤ space exponent ≤ P+d−2s−1.

So tX⁻¹ never occurs for d≥0, and tX is possible only when d≥2s+1. Its coefficient is the coefficient at distance d−2s−1 from the highest power in L^(P−s−1). Taking the reversed polynomial gives (1+X+X²)^(P−s−1); below degree P this agrees with (1+X+X²)^(-s−1) by Frobenius.

For denominator 1−tL, one more even-exponent extraction fixes numerator t and sends tX to tX+t. Thus only tX contributes the toggle at any sampling base m≥1, because [t^m X^0]t/(1−tL)=1. The latter follows by repeatedly halving the exponent using Frobenius and observing that an odd step has only its zero displacement compatible with the remaining even exponents. For the only possibly contributing indices d≥2s+1, the true source is zero: both sites −s+d and −s+d+1 must lie at most at s. The finite correction bit is consequently just b_d(s), proving the formula.

For d=1,2,3, the eventual low-edge masks 19,27 alternate at even and odd times. Thus the only contributing virtual pulse is d=3,s=1 (exponent zero, coefficient one), proving the known alternation without evolving the stationary center at all.

The formula isolates a wing contribution with a fixed spatial width. It gives no corresponding formula for the widening interior and no Rule 30 prize solution.
