# Mondrian strip ladders: the last-multiple tile fixes the grid rate

An inherited tile uses an alternating product over a contiguous interval. For any odd prime power, multiples alternate parity, so dimensions share an odd lcm bound. For every odd prime, the last multiple below the target tile count identifies the birth tile whose denominator must retain that prime. Seed dimensions supply the independent n+O(log n) powers of two. Together these give log primitive side=(1+log 2)n+o(n) on the marked strip ladders, not a lower bound on all perfect squares.

[Proof and correspondence between the two strip designs](https://github.com/eliottcassidy2000/math/blob/7bff76e22f904f9f4821df491ee2c2721367ab30/research/ramanujan-mondrian-two-frame-grid-exact-exponential-growth.md).
