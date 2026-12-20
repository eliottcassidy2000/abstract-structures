# Marked K₄: elliptic Frobenius as the missing three-way moment

**Lookup:** elliptic curves, Birch–Swinnerton-Dyer, Legendre, Paley, rooted K₄, eight tilings, Walsh, XOR, Frobenius, mod 8.

**Exact carrier:** for q≡3 mod 4, choose three roots of a split cubic in Paley(q). For each other vertex read its three marked edges. Count even and odd sign patterns separately. Their signed difference is minus the elliptic trace. In fact every lower-degree moment is already determined by the arrows among the three roots.

**Test first:** the cyclic-root charts (0,1,2) and (0,1,8) over F₁₉ have identical one- and two-edge marginals, and traces 0 and −8. One common-out-neighbor count, together with the root triangle, recovers the full trace. This is a local Euler-factor dictionary, not a test of global rational rank.

[Proof and eight-count inversion](https://github.com/eliottcassidy2000/math/blob/98ec9f79cd6d79d7776e3a4e8c3b5cf781670f4c/research/fermat-paley-marked-k4-elliptic-frobenius.md) · [Marked K₄ XOR and integer loss](marked-k4-xor-and-gilbreath-even-block-restart.md)

**Extension precision:** The [six-degree law](https://github.com/eliottcassidy2000/math/blob/adf1072949a18114ff54cc6e1ee6efaa88967184/research/fermat-elliptic-frobenius-six-degree-precision-law.md) places every binary comparison at degrees 1, 2, 3, 4, 6, 12 plus base parity. A root-free cubic can lose different signed and absolute traces after the cubic extension; the F₇ example has base traces −1 and +5 and identical counts in all degrees divisible by 3. [Hadamard's descent obstruction](https://github.com/eliottcassidy2000/math/blob/e21094b2eabb6449fbe0e4cd377e5cfce8845911/research/hadamard-elliptic-cubic-extension-marked-descent-collision.md) shows that forgetting the base Frobenius can lose this distinction even on the full root-marked board.
