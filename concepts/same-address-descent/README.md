# Collatz same-address budget

## Operation

Retain the valuation word and accumulated affine offsets on the same address across scales.

## Scope and smallest useful check

Finite survivors and a long trajectory at 27 do not create one stabilized positive integer. The missing step is a uniform descent bound with the additive offsets included. [Source](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf)

[Originating atlas entry](../../cards/kaczynski-observation-gluing-atlas.md).

## Separate slope from carry

A first-spill inverse word has a dyadic/ternary slope and an affine carry. A strict slope test alone is only eventual; proving the gap is larger than the carry makes the cutoff valid for every positive lift. At the exact odd budget, any extra even inverse doubles the slope and cannot be paid for by the carry. Therefore only shortest shadow prefixes followed by consecutive odd inverses survive, and their **terminal marked residues**, not the overlap of two modular tables, give all attaining seeds. This does not compare other meeting sites or imply descent. [Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/research/collatz-first-spill-exact-odd-budget-negative-tree-optimization.md#addendum-the-all-seed-bound-and-every-attaining-residue-class)
