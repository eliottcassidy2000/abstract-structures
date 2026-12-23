# Affine defect query bank and zero-sum parity-check seam

A function f(x)=c+r·x+1[x=v] on n≥3 binary coordinates has an exact archived gate cost depending on the named support wt(r), not its GL orbit. Recovering c,r from a predetermined bank of points is exactly one-error decoding of an affine evaluation code. The parity-check columns must be distinct, nonzero, and XOR to zero (the code contains all-ones). The dual minimum weight≥3 ensures the generator columns correspond to distinct actual input points.

For k=n+1, h least with k+h≤2^h−1 and m=k+h, the optimal query length is m+1 iff the missing column count 2^h−1−m equals1 or2, otherwise m. A single missing column or pair cannot sum to zero. Explicit affine two-flat/triangle/five-set deletions establish all other cases. The unknown defect point itself may require 2^n−1 queries even after the phase is known.

Sources: [archive S117 circuit classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/circuits/POINT_DEFECT_CIRCUITS.md); [all-dimension decoding proof](https://github.com/eliottcassidy2000/each-problem/commit/ebc8bbbea4495859bd446b7e5861193d9fae4b10).

Compare factorial-filtered walk observers, parity-cut prime-bank rank/unrank, and terminal-column aliasing: the physical query code must preserve a named affine direction under one bad answer, not merely have enough real rank. This is distinct from the affine symmetry orbit and from recovering the hidden location.
