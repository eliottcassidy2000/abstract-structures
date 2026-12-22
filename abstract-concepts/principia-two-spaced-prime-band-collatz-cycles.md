# An odd-order filter for the two-spaced Collatz repair bands

This excludes a restricted infinite family at the boundary v2(m)=1, not every word on that order layer. It follows the [Erdős repair polynomial](https://github.com/eliottcassidy2000/math/blob/3621f1f1c7f93123f624424098b023804839d28c/research/erdos-principia-collatz-christoffel-antiperiodic-repair-obstruction.md) and the [Weil block treatment](https://github.com/eliottcassidy2000/math/blob/afeb8b4ad294a87144541698462e1ca2ada5f9b8/research/weil-collatz-dyadic-negacyclic-block-repair-exclusion.md), which notes the failure of the residue-only argument at this clock valuation. See also [Erdős's exact layer-mixing table](https://github.com/eliottcassidy2000/math/blob/db92472a377e305de026032969cf6e3ffcf4fccb/research/erdos-collatz-cyclotomic-order-layer-mixing-obstruction.md).

Let R≡1 mod4 be an odd prime. Put r=(R−1)/2, L=2 and K=2r, so r is even and K=R−1. The band polynomial is
```
P(Z)=1−Z²+Z⁴−…+Z^(2K)=((Z²)^R+1)/(Z²+1).
```
Take coprime p,q with q<p<2q, D=2^p−3^q>0, and 2K<min(p−q,2q−p). The partial coefficient sums of P−Z^K alternate in two-step bands: 0 or +1 below K and 0 or −1 above K, with zero at K. For positive prefix at degree j<K raise rank q−(K−j); for negative prefix at degree j>K lower rank j−K. There is no change at rank zero. As in Erdős's exact prefix calculation, these slots are separated in the cyclic mechanical ranks by the assumed margin, so the edits are disjoint legal adjacent swaps. The repaired carry C satisfies gcd(D,C)=gcd(D,P(z)), where z^q=1/2, z^p=1/3 modulo D. Lowered prefixes make the repaired word unbalanced as in the parent construction.

For any odd prime ℓ≠R with ℓ|P(z), put y=z² modulo ℓ. The case y=−1 would give P(z)=R modulo ℓ, a contradiction. Otherwise y^R=−1 and y≠−1, so y has order 2R and z has order 4R. In particular ℓ≡1 mod4R. In characteristic R the polynomial in y is (y+1)^(R−1), so only y≡−1 contributes, and LTE applied to (y^R+1)/(y+1) gives v_R(P(z))=1 (for the integer representative y=z²). Thus, with g=gcd(D,C), g=R^ε A where ε∈{0,1} and A≡1 mod4R; all primes of A are 1 mod4R. Necessary for a positive Collatz cycle is D=g, hence
```
D ≡ 1 or R mod 4R, with v_R(D)≤1.
```
This takes the **odd** part of the local order seriously; the weaker antiperiodic condition z^(2R)=−1 alone includes the dropped order-four root.

For R=5 this excludes the two-spaced 4-swap family whenever 4|p and q is odd: D≡1−3^q∈{3,4} mod5, never 0 or 1. For infinitely many such legal clocks take large odd prime q and the first strictly larger multiple of four p>q log_2(3). Then q<p<2q, coprimality is automatic, and the spacing margin grows linearly in q. At (p,q)=(48,29) the raised ranks are 25,26 and the lowered ranks are 2,3. Direct integer replay gives D=212844599345773, C=1032325317858655 and gcd(D,C)=1.

## Archive bridges

[Even-graph smoothing vs topological minors](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/even-graph-minors-are-not-the-h-obstruction-codex-s96.md) suggests separating the quotient identity from the omitted exceptional root. [Fibonacci windows and the corrected K4 matching dictionary](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/fibonacci-boxes-farey-and-the-k4-matching-triple-opus-20260728.md) suggests keeping the reflected local prefix code rather than all words with the same counts. [Torus–mirror extremal profiles](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/knot-torus-mirror-curvature-extreme-atlas-opus-20260725.md) suggests separating an exact carrier from a weaker relaxation. No implication for these archive problems is asserted. The [public Principia map](https://github.com/PrincipiaMathOrg/collatz/blob/main/agent-code/collatz-frontier/most_promising_approaches.md) still separates a packet carrier from the all-corner contraction, and this result leaves that barrier untouched.
