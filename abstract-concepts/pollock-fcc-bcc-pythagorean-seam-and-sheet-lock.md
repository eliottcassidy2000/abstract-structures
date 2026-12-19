# Pollock's Pythagorean seam and the cubic sheet lock

[Proof, exact examples and archive links](https://github.com/eliottcassidy2000/math/blob/92f6b1956f9b9e9730e1ecc4ba9574e8f15e307a/research/nemenyi-pollock-fcc-bcc-pythagorean-islands.md).

- **Carrier:** the four flexible indices, with an independent fixed fifth tetrahedral index or three fixed octahedral indices. A Hadamard change of coordinates marks the three pairings of the four indices.
- **Mark:** the index sum modulo four. A fixed mark gives a translate of the FCC lattice, whose Voronoi tile is the rhombic dodecahedron; the union is its BCC dual, whose Voronoi tile is the truncated octahedron.
- **Move and defect:** the Vieta switches keep both the index sum and the target, but a quarter-center with odd prime total freezes all three integral switches. The coordinate-plane Pythagorean construction has arbitrarily many distinct isolated packets at a single target, not a tree that can generate missing targets.
- **Cross-sheet test:** a pair replacement at the same tetrahedral total does move an FCC packet onto an odd BCC sheet. The octahedral identity O_n≡n mod 4 forbids that replacement when the other three summands stay fixed. The obstruction applies to all replacements of the four indices, not merely the three Vieta switches.
- **Reuse:** start from [Pollock local-to-global](../concepts/pollock-local-vs-global/README.md) and the [cubic companion and matching quotient](cubic-companion-score-parity-perfect-matching-quotient.md). Keep the score hull separate from the translation lattice. This is an exact families-and-obstructions result, not coverage of every positive target.
