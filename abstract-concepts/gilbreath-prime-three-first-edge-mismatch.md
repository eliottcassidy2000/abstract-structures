# The anchored edges must disagree by the second reading

[Proof and finite prime scan](https://github.com/eliottcassidy2000/math/blob/1a6343259f0fcd0e30ec6edefb86032634b1f889/research/gilbreath_prime_three_unavoidable_edge_mismatch_20261214.md) · [Palindrome-only obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/6dcca08e71434cd4275e75e8a00c17d50ac95943).

A genuine prime-3 prefix has left readings (1,0) initially. Matching the first right reading forces a terminal twin pair; its mod-3 placement makes the second right reading nonzero mod 3. This is an all-width local obstruction independent of raw symmetry. Exact matching after the mismatch remains possible: endpoint 31 gives one example.

For delayed equality modulo 2, invert Pascal on the edge defect rather than forgetting it. If the only early defect is the second reading and the comparison reaches halfway across the triangle, even defect gives palindromic raw parity; odd defect forces width 1 mod 4 and an alternating reflected raw parity defect. Prime-3 anchor, equality of raw gaps, parity equivalence, and exact edge equality are separate marks.

**Next test:** retain the first defect before invoking a common-suffix transfer. The obstruction does not rule out a common later suffix or prove Gilbreath.
