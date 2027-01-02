# Three uses of a protected boundary

## Keep an order

A small set of feedback vertices leaves a transitive chain. Between consecutive marked contacts of one odd cycle, protecting just the first and last chain sites makes every interior pair deletable with no ambiguity about how to put it back given its slots. Weight a deletion by the reciprocal of the number of slots on that cycle. The resulting [two-row Schur lower bound](https://github.com/eliottcassidy2000/math/blob/1271e653b7f3369476ee48217bc8c6060d9ba812/research/tournament-two-row-schur-positivity-by-reciprocal-slot-deletion.md) applies even when the incidence word is arbitrarily complicated.

## Keep one vertex deletion harmless

The stronger premise that no vertex is in every maximum triangle pack forces almost monotone chain tracks, by the [rainbow inversion argument](https://github.com/eliottcassidy2000/each-problem/commit/f399ef6e92e43adadf19195196800fe6d1f90c5b). In this case only the ordinary run lengths grow, not the exceptional positions. [Counting those lengths](https://github.com/eliottcassidy2000/math/blob/17a88e54357f487a2219c5920ec3c65df8238919/research/robust-packing-hamilton-spectrum-and-moving-lower-bound.md) shows almost all odd targets cannot come from robust tournaments with packing below c√(log X/log log X) for c < 1/√3. A fixed feedback size alone does not justify the monotone-track step.

## Keep an oriented boundary

A different deletion question asks for a smallest set of cyclic triangles whose binary sum is a prescribed directed polygon. For a quadrilateral [the unique minimum pattern](https://github.com/eliottcassidy2000/math/blob/78df8855c0d2db1cb13cfe783819ab46fd3a6f21/research/directed-quadrilateral-minimum-filling-unique-and-128-marked-completions.md) has 12 faces, eight sites and a half-turn. Forgetting the *unspecified* arcs keeps this symmetry; putting them back always destroys it because one diagonal is reversed. This is a marked-face classification, not uniqueness of the tournament.

**Shared test:** specify the deletion, the data that survive it and the number of ways to reverse it. The third test concerns topological incidence, not disjoint cycle packs. A natural next comparison is whether any two of its marked completions become isomorphic upon erasing the marks, or only agree in their Hamilton counts.
