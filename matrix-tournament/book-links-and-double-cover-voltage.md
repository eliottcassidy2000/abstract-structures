# Book pages, link parity, and orientation covers

[Proof and exhaustive checks](https://github.com/eliottcassidy2000/math/commit/203a1cc9178a4da4abeb99c56daf49c4e01620cd).

- **Book page to local link:** for a named vertex v, retain the adjacency matrix on its neighbors. A triangle containing v is one edge of that link. A book count is a row sum, so equal book caps do not decide whether the link has an odd cycle.
- **Local orientation to two colors:** a cyclic page requires one entering and one leaving leg at v. This is exactly a proper two-coloring of the link. An odd link persists in every triangle-preserving cover.
- **Local to global:** if every link is bipartite, opposing edge flags determine one binary voltage per edge. Three flags around a face cancel the three edge constants, so every old triangle lifts and becomes cyclic. The deck involution reverses orientation.
- **Count:** split each vertex along its link components. The space of voltage changes is the coboundary of this split graph modulo the coboundary of the original graph. This counts registered two-sheet choices, not only whether one exists.
- **Do not conflate:** a link test is not a modular tournament trace, a red/blue hit in Erdős #151, or a full-tournament directed book bound. The cover changes the order and does not solve the same-order extremal step in Erdős #600.
