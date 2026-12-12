# A grammar for preserving and recombining small mathematical ideas

This atlas keeps the **move**, not just the theorem or its subject. [Historical crosswalk S01–S27](archive-crosswalk.md) · [buried controls S28–S40](archive-crosswalk-buried-controls.md) · [common-language map across the contributor atlases](common-language-crosswalk.md). The two first stress tests are [temperedness](../../tracks/nemenyi/ramanujan-satake-moment-test.md) and [alternation](../../tracks/nemenyi/polynomial-hierarchy-boundaries.md). The atlas is an index and translation layer for [math](https://github.com/eliottcassidy2000/math), not a replacement for its proofs. [Numerology](https://github.com/eliottcassidy2000/numerology) is the separate index for coincidences of number without a proved bridge.

## The record

For each idea save a short stable name and:
1. **Carrier:** the thing being acted on, with its base ring, labels, size, and domain.
2. **Move:** the operation, map, or quantifier that changes the thing.
3. **Mark:** extra data the construction needs, such as an ordered edge, place, phase, branch, or origin. A canonical object and a marked object are not interchangeable.
4. **Read:** what is actually measured. Write the formula or the precise test before comparing it to another read.
5. **Defect:** what the read does not determine. Keep a smallest failure, counterexample, or a second read that repairs it.
6. **Composition:** what happens under restriction, tensoring, increasing depth, changing coefficient rings, or forgetting labels. Record a compatibility identity, or state which square is not known to commute.
7. **Evidence:** an immutable source, the proof move, and its exact status. State the finite range if there was a replay.

A convenient template is `carrier + mark → read → inference`. A bridge between two records has to name the map between the carriers and say whether it preserves the mark, the read, or only a bound. If it matches nothing but a numeral, file it in numerology. Don't turn a speculative comparison into a definition, or an exact finite census into a global theorem.

## Status words

- **Exact:** a proved mathematical identity or implication under its stated hypotheses.
- **Finite-exact:** exhaustively checked for a stated family or range, with no extrapolation.
- **Conditional:** a proved implication from a named input that has not been imported as established here.
- **Analogy:** an identified shared pattern with a test to try. It conveys no theorem.
- **Open/broken:** a specific transfer not established, or a concrete counterexample. Keep these records rather than deleting them.

## Three examples of why this matters

**Same determinant, different read depth.** Satake data at an unramified unitary local place have reciprocal-conjugate symmetry. A determinant mark and partial power sums recover the whole root polynomial; a Toeplitz matrix reads the number of off-circle pairs. The same unmarked short prefix can belong to tempered or non-tempered data. This is a local measurement theorem, not a way to force global cuspidal representations to pass it.

**Same formula, different computational access.** Fix a quantified Boolean formula and ask whether its matrix is explicit, given by an oracle truth table, or represented succinctly by a circuit. An exponential truth-table lower bound can be consistent with an efficient evaluation of something presented differently. Moving an alternation experiment between these columns without stating the representation changes the mathematical question.

**Same rational rank, different integral precision.** Nested marked Kummer reads can span over the fraction field while losing integral digits. Replace a rank-only ledger with a row-lattice quotient and carry the ramification place. The [Schanuel release intake](https://github.com/eliottcassidy2000/math/blob/aa45c36b020fb3bdae7cbb9590137d3c1094c9fb/05-knowledge/results/nemenyi_openai_dec12_schanuel_adelic_operation_clock_and_fixed_gap_transfer_20261212.md) is a starting point, not an unconditional import of the release.

The program’s absolute-shtuka goal asks for compatible arithmetic and dynamical data across such changes. This is a checklist of testable compatibility conditions, not a definition or a construction of an absolute shtuka.
