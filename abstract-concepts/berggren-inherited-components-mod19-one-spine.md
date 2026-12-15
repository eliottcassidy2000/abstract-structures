# One possible rail in every inherited Berggren component

[Only −3 can follow a rational edge](https://github.com/eliottcassidy2000/math/blob/6d1dc270de41e46a8d4f2a75f0dd61491f332ab8/research/weil-berggren-shared-twist-edge-and-periodic-gilbreath-discriminants.md); [Faltings proves finiteness but not a census](https://github.com/eliottcassidy2000/math/blob/9cd0f5084af46affaa1d796b07484c428a1a9676/research/berggren-oriented-tree-edges-genus-five-finiteness.md). The [affine-contact model](berggren-affine-contact-ternary-orientation-joint-law.md) kept a single parent; modulus 19 instead tests its transported children on the same mark.

Use t=m/n, children A=2−1/t, B=2+1/t, C=t+2 and Q(t)=3t⁴−16t³+30t²−32t+27. The necessary test that 3Q is a square mod 19 gives exactly the following eight states in the projective line, with Q homogenized at infinity. No Q value at these states is zero, so all square tests lift at 19. Every arrow is the actual projective child map, whose integral representative has determinant ±1.

| state | 3Q mod 19 | A | B | C |
|---|---:|---|---|---|
| 0 | 5 | ∞ | ∞ | 2 |
| 1 | 17 | 1 | 3 | 3 |
| 2 | 9 | · | 12 | · |
| 3 | 17 | · | 15 | · |
| 12 | 11 | · | · | · |
| 15 | 4 | · | · | · |
| −1 | 1 | 3 | 1 | 1 |
| ∞ | 9 | 2 | 2 | ∞ |

The only cycles are the A loop at 1 and C loop at infinity; no path can meet both. After suppressing repetitions in the one possible loop, a path has at most three edges: an entry from 0 or −1, an exit to 2 or 3, and a terminal B edge. Thus every inherited rational path uses at most three middle edges, and all but at most three edges belong to a single consecutive run of one outside letter. Three middle edges in a row are possible locally (0→∞→2→12), not asserted over Q.

Moreover each rational component has a single possible rail, with side chains of length at most two and no branching on any side chain. At any vertex with two possible arrows into the same rail or terminal branch, one is middle and one outside, and the [global child obstruction](https://github.com/eliottcassidy2000/math/blob/59690ce56f19e385742c818260867ca9f3777027/research/berggren-no-simultaneous-middle-and-outside-rational-orientation.md) forbids taking both. At the root the known rational middle edge maps 2→12 and no arrow leaves 12, giving a one-prime demonstration that the root component stops there. The rail may be arbitrarily long in the local model; no constant bound on its rational length or census of all exceptional components is claimed.
