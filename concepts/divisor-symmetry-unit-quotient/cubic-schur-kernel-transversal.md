# Quotient palette, then translate the kernel

**Move.** To partition a multiplicative orbit quotient into additive triples, find a three-color character that kills the orbit generator. Find one additive triple using all three colors. Translate all three entries by the *same* kernel element so each color fiber is covered bijectively. The relevant character index is three even when the orbit quotient index is large.

**Exact test.** For an odd modulus with odd doubling order, a perfect unit-stratum Schur packing exists exactly when the doubling orbit count is a multiple of three. The CRT lift uses a prime at which all nine pairs of cubic colors occur; just one local character factor needs to absorb the others' colors on 2. Quadratic-sized small-index error bounds are unnecessary because the count is taken at the palette index, not at the full orbit index. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/31702b517cd6b8fa4b9bee77235af2905940ef6d/research/hardy_cubic_characters_exact_schur_strata_and_511_20261214.md).

**Distinct global question.** Nonunits retain their additive orders. Mixing those strata can help: at terminal gcd 511, separate strata allow at most 18 triples, while a mixed packing gives 19. This does not prove a general cross-stratum law.

**Dictionary prompt.** Look for a small-character projection whose one witness can be moved freely by a shared action. Retaining separate witnesses in independent fibers is not enough if the equation requires a common lift. Compare the [unit-quotient parent](README.md) and the [fixed-fiber ledger](../fixed-fiber-ledger/README.md).
