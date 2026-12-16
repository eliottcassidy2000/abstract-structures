# Keep one recovery slot

To match the all-private cost when the shared flag is erased, a clean path must keep exactly one read per petal and cannot ask the core. Its last private batch must leave another round for recovery. A uniform private erasure makes the sum of squares of the clean batch sizes the exact penalty calculation. Three petals need four batches for unrestricted expected cost; four or more need just three. [Proof](https://github.com/eliottcassidy2000/math/blob/cc26e67361821adc0ca7780fd0af3c706d6e221c/research/fermat-sunflower-one-core-complete-randomized-round-hierarchy.md).

[One-prime look-ahead](https://github.com/eliottcassidy2000/math/blob/d173cd1452fb73b2ffaa8b5a9f2819cadeaa8fe8/research/gilbreath-shift-fifteen-one-prime-lookahead-nesting-frontier.md) uses the same resource discipline differently: leave one flexible prime unassigned so a later stage can use both its contacts. Neither model proves prime endpoint occurrence.
