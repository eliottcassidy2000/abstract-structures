# Erasure geometry of the disjoint-pair tournament read

Use [the mod-four read](https://github.com/eliottcassidy2000/abstract-structures/blob/d815daf4881de47bff146f2d4f29f1321487de7b/research/shannon-tournament-disjointness-even-order-phase.md): on the binary marked arc space of K_n the output code is respectively the full space, the cycle space, the even-total edge space, or the even-total part of the cycle space for n=0,1,2,3 modulo four. For odd n this follows from the cut–cycle split and the action I+J on cycle vectors; for even n it follows from invertibility or the unique all-edge kernel, using symmetry. This note asks which named output reads can be erased while preserving exactly what the complete read saw (one may keep the separate kernel registers if recovery of the whole input is required).

Let F be the graph of erased edges on all n labels, including isolated sites. Put β(F)=|E(F)|−n+components(F). The precise erased-coordinate tests are:
```
n mod 4   Erasures that preserve the complete output
0         No erased edge.
1         F is a forest.
2         At most one erased edge.
3         F is a forest, or has exactly one cycle and that cycle is odd.
```
A set of erasures preserves the output iff no nonzero codeword can be supported inside F. In the cycle case such codewords are exactly Eulerian edge subsets of F, whose space has dimension β(F) (one independent fundamental cycle per cotree edge). The even-total condition imposes the linear functional given by edge-count parity; it is nonzero on the cycle space of F iff F contains an odd cycle. Thus for residue 3, the dimension of the erased-word space is β(F) minus that indicator. Residue 2 needs any two erased edges to produce an ambiguous even subset; residue 0 has no constraint at all. This proves each line and also gives the exact dimension of the ambiguity if the test fails.

Consequences for n≥4: at residue 1 the output has minimum nonzero weight 3; at residue 3 and n≥7 the minimum is 4 (a four-cycle is attainable, and triangles are excluded). Hence the former repairs any two erasures and the latter any three, and both correct one unknown erroneous edge. With one incorrect edge, the boundary of the received edge vector identifies its two endpoints exactly; flip that bit, leaving the independent cut register and any converse bit alone. One wrong edge plus an announced erasure is not universally recoverable at residue 1 (split the support of a triangle), but is at residue 3; if two candidate correct words agree outside one announced erasure and each has at most one error there, their distance is at most three, impossible. At n=3 the code is trivial and every erasure preserves its zero output.

The [Petersen two-flip shell](https://github.com/eliottcassidy2000/math/blob/2eea7a69eea598e1ccb72e48cbaa9208ed4d3172/research/tournament-odd-even-parity-metagraph-petersen-two-flip-shell.md) and [cube star-versus-triangle returns](https://github.com/eliottcassidy2000/math/blob/d86fb671f4092fcf22b7e6356ab1bb3882c19db3/research/four-tournament-parity-return-star-versus-triangle.md) keep different named information. Here it is the parity of a cycle of missing reads, not the number of omitted arcs by itself, that distinguishes the two odd orders.
