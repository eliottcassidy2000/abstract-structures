# Named deletion decks become interval unions on a gap path

**Carrier.** Keep both endpoints of m+1 binary vertex labels. Read the Pascal apex on each named choice of exactly k deleted interior labels. A prime list is one labeling, not a hypothesis for the span calculation.

**Move.** Swap a retained label with the deleted neighbor beside it. Only their common retained slot changes. A marked active slot j of the row d=m−k reveals the gap-bit edges [j,j+k−1]; inactive slots add no observation. All deletion patterns are connected by these swaps.

**Invariant.** The row span is one reference read plus the edge space of the union E of those intervals. Rank is 1+|E|. To recover the original parity, compare prefix charges at the unmarked cuts; an unresolved cut is an actual kernel obstruction, not an integer sign error.

**Worked test.** With nine gaps one deletion sees rank one, two deletions rank eight; all odd counts at least five are recoverable by two deletions. Three is exceptional even with both decks. Compare [single deletion parity and height blindness](gilbreath-single-deletion-deck-and-marked-pascal-gates.md) and the [higher mixed-edit formula](https://github.com/eliottcassidy2000/abstract-structures/commit/3f4cea2cdfcb241f8e7bb502d85d07b7db3ad2b8): summing over optional insertions and taking the span of a fixed-size deck are different operations.

**Failure.** The integer apex and sign-crossing charges remain separate. [Proof, exact rank formula and replay](https://github.com/eliottcassidy2000/math/blob/157ded17f94464bbb52c5f1015921d1cc54dce42/research/gilbreath-marked-k-deletion-deck-rank-and-two-deletion-recovery.md).
