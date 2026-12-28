# Odd to even parity regime: transitive-pair Paley blow-up
Definition: uniform parallel blow-up of each Paley base vertex by a transitive directed pair; compare single-edge H flip mod4.
Preserved data: odd-length vertex count, two endpoint twin types, base simple paths and repeated-endpoint walks separately.
Loss / sidecar: cancellation of twins must exclude the marked endpoints, whose mate can repeat an endpoint nonconsecutively.
Proof move: unmarked single or nonconsecutive double twins cancel; contracted marked path yields R_ab+(1+α+β)P_ab mod2. P_ab even by Rédei and arc-transitivity. R_ab even by endpoint-swapping field reflection and reversal (repeated-start becomes repeated-end). Every flipped edge is mod4 flat, not exact H-neutral.
Typed links: [undoubled Paley skew parity](https://github.com/eliottcassidy2000/math/commit/48fb90881af752ee1d863ff37b9dd59c25eee85d), [matched-layer contrast](https://github.com/eliottcassidy2000/math/commit/bab3f1fe61946e16828ee1f35c8848f678478b15), [repeated path ledger](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61). Distinguish two different doublings of the same base.
Next test: when P_ab=0 forces R_ab=0 without an endpoint-swapping anti-automorphism.

Source proof: https://github.com/eliottcassidy2000/math/commit/ed7f84ba6d17190af1e37b301633643a9df4d729
