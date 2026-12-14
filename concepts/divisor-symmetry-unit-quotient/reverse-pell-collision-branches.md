# Reconstruct a divisor collision by reversing its descent

Keep the squarefree weights, the quotient, and the sign of the constant while applying a decreasing shear/swap. If the terminal state is unique and the inverse is deterministic, there is no branching at fixed weights and height: the rows occur on a single forward recurrence. A sign bit may select only every other step, which changes the growth order of the first exceptional row.

In the Type II short-denominator collision, grouping two reverse steps gives the determinant-one matrix
```
[1  X  ]
[1  X+1]
```
acting on (s,w), with X=md and initial (1,1). The trace is X+2, and the selected rows are d·s·w. Equivalently w_i=U_i((X+2)/2) and s_i=w_i−w_{i−1}, with w_{−1}=0. This is the same transfer-polynomial mechanism as a frieze, but the sign selection and the divisor multiplier are indispensable for reconstructing the actual residue. The first new row is cubic rather than quadratic because the quadratic row has the wrong sign. [Arithmetic classification and replay](https://github.com/eliottcassidy2000/math/blob/5a66eb9e28ee741a45a8eb6eb24358232d205f16/research/erdos_straus_reverse_pell_collision_atlas_20261214.md).
