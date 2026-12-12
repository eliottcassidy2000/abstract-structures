# A genuine binary fourth-return witness with both folds fixed

The [sector cycle theorem](closure-sector-cycle-budget.md) has a binary witness already on four ports. Register the regular translations of the Klein four group, with labels 0,1,2,3 under bitwise XOR; reversal is translation by 3. Use
```
A = 0100      B = 0110
    1101          1100
    1010          0010
    0000          0100
```
They have identical integer readings under both diagonal sum folds: their difference is supported on the orbit of (0,2), with checkerboard signs. They are therefore legal overlapping tournament boards with the same two folded observations.

Write H for the four-character Walsh matrix H_ij=(-1)^(i·j), with the dot product in F_2². Then W=HAH gives
```
 6   0   2   0
 0   2   0  -2
 2  -4   2   0
-4  -2   0  -2
```
and HBH gives
```
 6   0   2  -4
 0   2  -4  -2
 2   0   2   0
 0  -2   0  -2
```
The actual Fourier blocks are W/4. The diagonal sectors agree. Their only nonzero simple two-cycle products are on {0,2} and {1,3}, both 4 before normalizing. Every simple three-cycle product is zero, in both cases. Therefore all registered traces through length three agree: a closed walk with repeated sectors factors into shorter simple cycles. At length four, the product on 0→2→1→3→0 separates (use the ordering W_02 W_21 W_13 W_30): for A it is −64 before normalization, for B it is zero. Each coordinate projector is a rational linear combination of the four translations, so at least one word with actual permutation joints separates. Equivalently multiply the projectors by four to express the witness as an integer signed sum of physical trace readings.

This upgrades the formal four-sector example to actual binary input while retaining both diagonal folds. It also shows why the two-copy cutoff for *all* permutations need not hold for a smaller, symmetry-preserving registration group.
