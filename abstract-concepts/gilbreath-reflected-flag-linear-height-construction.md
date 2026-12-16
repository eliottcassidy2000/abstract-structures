# The reflected Gilbreath flag has a linear-height lift at every depth

The [two parity lineages](https://github.com/eliottcassidy2000/abstract-structures/blob/921987409f6517cff17350ca64dcbee64da341ea/abstract-concepts/gilbreath-centered-unit-flag-parity-run-obstruction.md) of the terminal word 00100 differ over the integers. The right lineage has [an exact linear minimum](https://github.com/eliottcassidy2000/math/blob/66a1453cdb3ea21269eba9af847fa4062c70325f/research/ramanujan_gilbreath_right_flag_even_padding_linear_height.md). Here is a different explicit construction on the **left lineage**: at every even cap B≥2 it reaches reverse depth D=2B−3, with terminal integer row exactly [0,0,1,0,0] and no earlier odd downward comparison. At arbitrary depth d this gives height at most 2 ceil((d+3)/4) by truncation. It does not prove the asymptotic lower bound or decide whether some higher fixed cap supports infinite depth. It is not a result about the prime wall.

## Construction

For B=2 use [1,1,1,2,2,2]. For even B≥4 put D=2B−3 and start the forward absolute-difference fold with
```
[B−1, 1, 1, B,    0^(D−2),    B−2, 2, 2].
```
This has D+5 entries. The first three parity cells are a left-lineage 111, and all remaining values are even. By uniqueness of the reverse parity lineages, the parity remains in the left lineage on the way to 00100.

### The two ends before contact

Until the right block reaches the first four entries, its left edge advances one cell per fold across the zero gap. For the first four entries the four-fold cycle with a zero to the right is
```
(u,1,1,B)
→ (u−1,0,B−1,B)
→ (u−1,B−1,1,B)
→ (B−u,B−2,B−1,B)
→ (u−2,1,1,B).
```
Each comparison with an odd difference is upward when odd u satisfies 3≤u≤B−1; the fall from B to the zero gap is even. After D−2=2B−5 folds, starting with u=B−1 and completing B/2−2 full cycles, the fourth prefix is (B−3,B−2,B−1,B). At that same fold the right block has moved right beside it.

Scale the right block by 2 and write its three entries as (a,b,c), with a=B/2−1. While its left neighbor was zero its update was (a,a−b,|b−c|), starting from (a,1,1). After each two folds, c changes by F(c)=||c−1|−(a−1)|, which interchanges 1 and a−1 (also for a=1 and a=2). Since there are B−3 such pairs before the last of the D−2 folds, the intermediate c is a−1. The final right triple is therefore (a,a−1,|a−2|). All right-block comparisons are even in the original scale.

At contact the seven-entry row is thus
```
[B−3,B−2,B−1,B, B−2,B−4,|B−6|].
```
Its three changes across the right side have magnitude 2, including B=4. The next row is [1,1,1,2,2,2], and the final row is [0,0,1,0,0]. All odd differences so far were upward, so the final row supplies the isolated odd drop at edge 2 and nowhere earlier. Nonnegativity and the height bound follow from the start and the maximum principle for absolute differences.

## Scope and small exact checks

Directly replayed every even B from 2 through 100. Exhaustive full-width reverse checks for this exact left parity lineage and final integer row give maximum depths 1,5,9,13 for caps 2,4,6,8, unchanged when allowing one more height unit. At larger caps the construction still works, independent of search; no all-cap optimality is claimed. See also [the independent cap-13 obstruction for fixed-width reflected prefixes](https://github.com/eliottcassidy2000/math/blob/30765586ef510f103db7f068d2d5f9883e25c294/research/gilbreath-isolated-flag-even-padding-linear-growth.md). The construction uses only four nonzero even padding sites at the seed, but makes no bounded-sparsity claim for every row under unrelated caps or boundary choices.
