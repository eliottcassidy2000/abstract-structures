# A continuous saddle can miss an entire integer shift lane

**Carrier.** In the shift-d power-sum row, S_d(n)=Σ_{j<=n}Σ_{t<=floor((n−j)/d)}j^t. Mark the residue r=(n−j) mod d, rather than replacing the floor by its real-valued argument.

**Move and surviving quantity.** The coarse continuous objective is f(x)=(n−x)log(x)/d, with saddle u=n/W(en) and variance du/(W(en)+1). Every residue lane has the same continuous saddle and local Gaussian width. But the integer floor contributes the factor u^(−r/d) to the asymptotic mass of lane r; for d>1, the zero lane therefore carries asymptotically all the mass. This is a strict loss if one keeps only the continuous optimum and its Hessian.

**Proof:** [shift-machine exact recurrences and marked saddle](https://github.com/eliottcassidy2000/each-problem/commit/6d744fd87c7dbeada50ad2a816313afbd461e4b5), source [Klein S331](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-shift-machine-and-the-relational-triangle-klein-S331.md). The same note gives the all-shift Proth row recurrence and Pascal partial-sum generating function.

**Neighboring mechanisms.** [Curried Pascal boundaries](curried-pascal-zero-defect-horizon.md), [hidden mixed directions](../concepts/hidden-mixed-direction/README.md), [clock versus cokernel](../concepts/period-vs-cokernel/README.md). These retain the correct response or signed witness before averaging. The same discipline is needed in the Collatz paid-return discussion: even strong average pressure or an entropy estimate does not supply the physical integer path selector. No transfer from this saddle theorem to global descent or a conjectural extremum is asserted.
