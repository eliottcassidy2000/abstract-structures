# Exact Smith diagonal for four reads of a weighted three-site clock

[Riemann's critical unit-digit example](https://github.com/eliottcassidy2000/abstract-structures/blob/32b51c7610bffe2c89c542fd19379b0b49cc3d18/research/riemann-merged-clock-smith-critical-unit-digit.md) uses a three-site symmetric walk clock and three Hankel indices. The next index gives a second, distinct resonance. Both can be separated integrally, without a Schur division that loses a p-adic digit.

The marked endpoint lies on the path with integral nonzero edge weights a,b. Put A=a² and B=b². Merge q≥1 copies by adding the commuting axis adjacency operators and keep moments at the product corner. On Hankel indices 0,1,2,3 the integer matrix is integrally congruent to the diagonal
```
1,
q A,
q A [B+2A(q−1)],
3 q A² (q−1) [2Aq+3B−4A].
```
Here congruence means a unimodular change of basis on both sides. The three displayed nonunit entries need not occur in divisibility order; sorting valuations separately at each prime gives the exact Smith valuations, with zero diagonal interpreted as infinite valuation.

**Proof.** One-axis moments through order six are 1,0,A,0,A(A+B),0,A(A+B)². The even cumulants through order six are A, A(B−2A), and A(B²−13AB+16A²). Thus the merged positive even moments are
```
M2 = q A;
M4 = q A(B−2A)+3 q² A²;
M6 = q A(B²−13AB+16A²)+15 q² A²(B−2A)+15 q³ A³.
```
Parity splits the Hankel form first. The even block splits integrally as 1 and M4−M2². The odd block splits integrally as M2 and M6−M4²/M2 because M4/M2=B−2A+3qA is an integer. Expanding the latter expression gives the fourth factored entry. Direct moment convolution agreed for all 675 inputs 1≤a≤5, 1≤b≤9, 1≤q≤15.

**Different local square classes.** For p>3, p not dividing a, and t=v_p(q)>0, the baseline is (t,t,t); even and odd extra depths occur under distinct congruences:
```
even extra: B/A = 2 mod p;
odd extra:  B/A = 4/3 mod p.
```
These targets are different for such p. The first can be arranged by varying b precisely when 2 is a square mod p; the second precisely when 3 is. Once a branch is enabled, its extra valuation is the valuation of the respective linear bracket in q, which can be made arbitrarily large while holding t fixed at the nonzero valuation of that bracket's constant term, by choosing q in successive linear congruence classes. The other branch remains at t. Example: p=7,a=1,b=3 yields an even resonance at q≡−7/2; p=13,a=1,b=6 yields an odd resonance at q≡−52, while its even bracket stays a unit. No claims are made outside the four marked reads.

Archive lenses: [the hidden mixed direction](../concepts/hidden-mixed-direction/README.md) warns that an apparent division can lose an integral digit; here M4/M2 is exactly integral. [Pell signed depth](../abstract-concepts/pell-valuation-signed-graph-compatibility.md) likewise separates two residue rails, though here both are explicit linear brackets. The [guarded ternary allocation](../concepts/guarded-ternary-allocation/README.md) motivates retaining an extra digit rather than just the marginal rank. These are comparisons, not an identification with a VOA or an open Erdős conjecture.
