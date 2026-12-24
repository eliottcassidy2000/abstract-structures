# Marked forward sector bounds cyclic core

For a marked arc u→v and forward Hamilton sector f, the two single-end deletion counts are ≤f by compatible path merging. Their nonsingleton SCCs have combined order ≤2f. Every remaining cyclic vertex must lie in a triangle containing both marked ends; the remainder is transitive, contributing 2^w forward choices. Thus after neutral padding deletion, n≤2+2f+floor(log₂f), H≤2^(2f+1)f². This supplies a finite genuine profile dictionary at each f, and f≥(log₂H)/2−O(loglog H).

For two retained induced inputs sharing exactly the marked edge, H(union)≥(min H/2)min f=Ω(min H log(min H)), excluding bounded additive overhead on comparable large counts. Input rewrites, unequal scales and larger overlaps remain open.

Roots: S202 overlap injection, append-only binary restriction and positive edge-sector compiler. Peer Shannon's S211 bounded slope similarly yields finite SCC atom inventory, but via a different count. See [proof](https://github.com/eliottcassidy2000/each-problem/commit/9735bb6dd2539abb93ddbfe175c6908ba84a4fe0).