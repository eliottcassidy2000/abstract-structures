# A common grid records a peak; a fresh chart records a balance

**Carrier.** Two complementary coordinate costs, with a fixed joint sum once the stage's terminal valuation is marked.

**Mark and read.** An integer stage n, an odd prime p and the parity word of the base-p truncations of the largest odd integer ≤n. Keep the terminal valuation t=v_p(n). Counting only whether a stage attains the running peak loses this parity information.

**Move.** The normalized Mondrian ladder keeps the greater of two complementary denominator costs. On the prime-power block J, they are t+k and J−k, where k is the number of ones among J−t free parity bits. A common grid retains peak J; a fresh chart saves min(k,J−t−k).

**Composition.** Base-p digits are a two-state parity morphism. Each ordinary digit contributes (p+1)/2 ways to stay and (p−1)/2 to switch. Marked boundary digits contribute different factors, so the internal transition matrix alone is not the full counter. [Exact all-stage proof](https://github.com/eliottcassidy2000/math/blob/d3a93d0e2ada7522fae4387e182392b5ffad3981/research/mondrian-square-ladder-full-prime-digit-drop-law.md).

**Scope.** This is the same question of retained versus forgotten marks as [clock versus cokernel](../concepts/period-vs-cokernel/README.md), with a different carrier. The result is specific to the fixed strip ladder. No minimum over competing tilings or identification with Smith torsion, Collatz, or actual prime-gap parity is claimed.
