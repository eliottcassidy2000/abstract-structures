# The two unequal exponent registers pay only for their lcm

Extend [Euler’s unequal-mark rotation](https://github.com/eliottcassidy2000/math/blob/e0aa1e1fa25051713458e85f5d98f878ac2df360/research/gilbreath-two-prime-anisotropic-growing-exponent-registers.md) using [the continued-fraction shell blocks](https://github.com/eliottcassidy2000/abstract-structures/blob/fe31bc7eebc96a3fa2bb4dd762363360887981d4/abstract-concepts/gilbreath-two-prime-shell-exact-rotation-threshold.md). For α=log p/log r assume ||qα||≥c q^(−τ), τ≥1. Put L=lcm(m₁,m₂). Then the thin shell is asymptotically uniform in *every* pair of named exponent residues, with the joint depth/share law, under
```
h T^(1/τ) / L^(1+1/τ) → ∞,   0<h≤1.
```
The expected count in each class is hT/(m₁m₂ log p log r). This is a sufficient condition, not a sharp anisotropic converse. It specializes exactly to the common-modulus bound and is symmetric in the two registers.

Write d=gcd(m₁,m₂), A=m₁/d, B=m₂/d. The resulting rotation angle is β=Aα/B, so B||qβ||≥||Aqα||≥c(Aq)^(−τ). Its consecutive convergent denominators therefore satisfy Q'≲C Q^τ with C=BA^τ, with a constant independent of the moduli. The shell becomes an interval of rotation length w=h/(m₂ log r) with N≍T/m₁ steps. The positivity cut changes O(1) terms. Tuning a share or depth condition to a fixed interior subinterval changes N or w by a fixed positive factor.

For τ>1, greedy convergent blocks have discrepancy O(Σ_Q min(N/Q,C Q^(τ−1))). The split at (N/C)^(1/τ) and doubling every other Q give O(C^(1/τ)N^(1−1/τ)). Thus w(N/C)^(1/τ)→∞ suffices. For τ=1 choose the largest convergent Q≤sqrt(CN/w); then Q≫sqrt(CN/w)/C by the successor bound. Full Q-blocks contribute O(N/Q) discrepancy and the remainder at most O(wQ+1), giving relative error O(sqrt(C/(Nw))+1/(Nw)). The needed condition is again w(N/C)^(1/τ)→∞. In original variables w(N/C)^(1/τ)≍ hT^(1/τ)/L^(1+1/τ) because m₂A=m₁B=L. This condition already forces m₁,m₂=o(T), so all residue classes have comparable remaining height.

The same local reference grid repairs both interfaces: a common divisor scales the lattice equally and does not itself worsen the rotation approximation. This is a wheel phase result, not a prime occurrence theorem.
