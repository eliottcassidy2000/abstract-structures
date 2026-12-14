# Sextic wheel: two elliptic traces from three ordinary residues

**Carrier:** [Fermat's sextic split](https://github.com/eliottcassidy2000/abstract-structures/commit/c06cea81d4442f06f2d6c1aeeaed8d55cfe14614), with elliptic multiplicities 2 and 1. **Read:** branch-corrected ordinary traces at extensions one, two, three; reduce all three modulo the base prime.

The first moment keeps 2a+b, the second gives (b-a)^2, and the third gives a signed cubic after subtracting known terms. Divide by the square unless it vanishes. The separate 3-torsion congruences then lift both traces inside their Hasse intervals. No conjugate-pair mark is needed, but these are not raw missed-value counts.

**Loss witness:** at p=37 the third read distinguishes (2,-7) from (-4,5), although the first two exact reads and both parity bits coincide. If the first two reads are exact, one ternary digit at a known index suffices; the uniform alternative is the third residue mod p. This extends the [single-curve torsion decoder](https://github.com/eliottcassidy2000/math/commit/e4e195c56859c4527db5cc4fba06c4ea000c2ce1) without confusing residue precision with the cost of computing points. No finite trace decides the real torsor obstruction.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/4dafefcd180887fd28019fb28b45884f93870feb/research/gilbreath_sextic_two_elliptic_traces_three_ordinary_residues_20261214.md).
