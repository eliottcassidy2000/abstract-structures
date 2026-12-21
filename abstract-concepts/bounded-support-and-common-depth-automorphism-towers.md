# Bounded support and common depth in ordinary Aut towers

[Halting construction and proof](https://github.com/eliottcassidy2000/math/blob/f1215de5e0e1d8282667d0e07cf8a54324a8a10a/research/cauchy-halting-ordinary-aut-of-a-computable-locally-finite-group.md) · [Tournament memory and readouts](automorphism-tower-halting-readouts-tournament-memory.md) · [Recamán diagonal escape](automorphism-tower-halting-diagonal-escape-recamans-marked-register.md)

Three operations that agree on every single coordinate can nevertheless give three different groups:

- **Finite support:** the seed is a restricted sum of intrinsically distinguishable finite centerless, directly indecomposable factors.
- **One common finite depth:** after the first ordinary Aut turns the sum into a full product, the union at ω consists of tuples that fit in a single finite rung.
- **Separate finite depths:** the product of all terminal factors allows arbitrarily late coordinates in the same tuple, so it is bigger than the limit when the finite depths are unbounded.

For the Frobenius-slot family, the quotient module dimension is the intrinsic address: no marks are attached. The complete individual coordinate groups determine that every abstract automorphism at ω is induced by a tuple in the product of terminal factors. Commuting such a tuple with simultaneous Frobenius detects whether its scalar coordinates have uniformly bounded depth, up to a single step. Thus the normalizer of the common-depth group is exactly itself, though the separate-depth group is strictly bigger.

**Transfer test:** given another ladder of finite directly indecomposable factors, first prove intrinsic coordinate recognition; then look for a fixed test tuple available at a uniformly bounded stage whose commutator depth bounds the unknown conjugator depth up to a uniform additive error. The first condition alone does not give the second. A tournament address or a Recamán trace by itself supplies neither. This is a countable-seed result: ordinary Aut leaves the countable category at the first successor.
