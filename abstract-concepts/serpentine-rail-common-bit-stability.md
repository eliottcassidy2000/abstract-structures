# Serpentine rail comparisons confine blind differences

**Carrier:** Marked paired halves of a binary tape. Read one XOR per matched pair, concatenating residue runs in alternating orientations. Use the XOR of two candidate tapes to study ambiguity.

**Move:** If the left difference has fewer switches than residue runs, there is a constant run receiving at most its share of the comparison errors. One residue class then samples a stable reference bit; every minority interval on the right meets that class except for at most one run's worth of endpoints. This bounds both halves' distance to one common bit, independent of rail length. A short protected prefix removes the complement ambiguity.

**Sharp failure:** At one permitted left switch per residue run, a right-half midpoint switch pulls back to exactly that many left switches and produces a completely blind comparison, despite changing half the marks. If switches are sufficiently spaced, the stable case yields a bounded candidate list and constant-overhead recovery at any fixed switch cap. Multiphase support and short clusters remain separate problems.

[Proof and 7,456,540 comparisons](https://github.com/eliottcassidy2000/math/commit/a813cefd35b8cfe127d920bb60895fe3f91ec1fb).
