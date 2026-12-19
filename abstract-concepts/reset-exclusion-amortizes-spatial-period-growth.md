# Reset exclusions amortize spatial period growth

A triangular binary recurrence lets each new coordinate at most double the temporal period. To sharpen the bound, identify exactly when the new coordinate does **not** encounter a reset. The zero predecessor required for a new doubling forces identities between adjacent signals; these can contradict an old half-period complement even when all coarse periods divide the same power of two.

[Rule 30 low-wing proof](https://github.com/eliottcassidy2000/math/blob/9e503f3c767d7c9039284e82657582563145b33d/research/rule30-low-wing-eight-site-period-doubling-exclusion.md): after doubling to period at least four, seven subsequent sites are forbidden as period-doubling sites. The bound on period and preperiod turns a fixed-width dyadic Cartier result into one controlling the same strip of width 8k−O(log k) at two dyadic times. The cutoff must be identical in the two reads. The increasing interior and the full center are not covered.
