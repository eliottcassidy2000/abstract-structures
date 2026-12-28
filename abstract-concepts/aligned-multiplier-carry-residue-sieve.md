# Multiplicative paired survivor: residue quotient and carry lift
Definition: on x→(9x+ε)/8, compare y=rx with same aligned clock.
Preserved data: odd first-one endpoint, finite binary residue bank, exact integer carry c'=(9c+rε−d)/8.
Loss / sidecar: modular quotient membership is only a necessary finite test; an infinite path with eventual zero bits is not a physical positive-integer trajectory.
Proof move: shift first one, divide modulo 8^n by odd x; then test nondeterministic legal carry graph. Depth 12 yields 1,542,309 ratios, all r in 2≤r<8^12 excluded (8,9 force zero tails).
Typed bridges: [sum carry threshold](https://github.com/eliottcassidy2000/math/commit/69348cfee340591a5e0c1dfc9a14dfa448c1d635) preserves exact lift; [spill concept](https://github.com/eliottcassidy2000/abstract-structures/commit/882aef47481bb01c90f2dc45a6411b8c7f7d96ab) is the earlier additive observer. Multiplicative comparison is distinct from additive uniqueness.
Next test: can every nontrivial odd multiplier be excluded by nonperiodic carry growth? A finite bank does not resolve Collatz.

Source proof: https://github.com/eliottcassidy2000/math/commit/42eecd2baf59f5f2b03fa7d8c7abe3ce61093272
