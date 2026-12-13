# Square-palette repair by a marked cycle and an unused component

[Overlap and palette deficit](../../abstract-concepts/overlap-transfer-and-square-palette-deficit.md) gives the two-square forest and identifies where its forced longest edge closes a cycle. The [proof and replay](https://github.com/eliottcassidy2000/math/commit/f47355c4f8387084a52da0368c402bb0ee73b53d) repair infinitely many such orders: n=16k²+2k+1. They attain full palette with exactly three distinct sums, one appearing just once.

**What to keep.** At the quotient level allocate the missing colors to a tree on all components but one. Upstairs the mandatory longest color closes a cycle on a known reflection path. Remove a named edge from that path; its same-difference version at the third square now reaches the unused component. The old and new edges match in color, but the endpoint incidences and their lifts matter. The quotient by itself hides which old edge is safe to release.

**Transfer test.** In a tournament fiber or paid graft, a similar move needs an actual lift and a compatible replacement at a previously unused component. Do not infer these from equality of coarse counts or the existence of a quotient cycle. In particular a greedy transversal can miss the cycle edge one needs to release, and this proof says nothing for arbitrary graph families outside the stated orders.
