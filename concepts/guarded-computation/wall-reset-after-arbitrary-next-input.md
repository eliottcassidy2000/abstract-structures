# Forced prefix recovery versus chosen continuation

An exact suffix register sends every possible next even input onto a contiguous even interval of drivers. If a blocked wall pair {1,3} receives driver c, the recovery target becomes |c−2|, and the driver interval must be read from the newly updated suffix register. That update retains dependence on the actual intervening input.

At cap 512 all six blocked prefixes can recover after any intervening input, but require more than two candidate finishing inputs to cover all choices. At cap 1024 all 1,572 blocked prefixes have some two-input recovery, and only 630 are robust to an arbitrary first input. This separates reachability, universal recovery with feedback, and an unconditional fixed menu.

[Exact census](https://github.com/eliottcassidy2000/math/blob/895516bb9b014575a0b93211b237bc59a7b35f6b/research/gilbreath-caps-512-1024-dead-prefix-recovery-and-contingency.md) · [positive reset delay](gilbreath-cap-sixteen-positive-reset-delay.md). Capped tapes, not an actual-prime wall conclusion.
