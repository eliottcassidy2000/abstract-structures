# Prescribing a wall period costs an exact number of cells

The [shield census](https://github.com/eliottcassidy2000/abstract-structures/blob/ddaba656f3d4c5649278be7bc388fd4a4760b816/abstract-concepts/gilbreath-shield-widths-through-32-and-free-doubling.md) and the [wall-period census](https://github.com/eliottcassidy2000/abstract-structures/blob/2b5991fc2c039604f2f1c4d75b5fe080b6b61bab/abstract-concepts/gilbreath-nondyadic-shield-wall-period-and-width.md) distinguish width and least period. For periods one and two there is an exact formula in terms of the ordinary safe width w(M).

- Exact constant-one wall under every {0,2M}-tail: width **1+w(M)**.
- Exact alternating wall, with either chosen starting bit, under every {0,2M}-tail: width **2+w(M)**.
- Constant-zero wall under every {0,2M}-tail: impossible for M>0.

These identities include infinity if the lower-cap shield does not exist. For instance cap 20 has ordinary width 6, constant-one width 7, and alternating width 8. At caps 6, 10 and 14 neither period-one nor period-two can be imposed by any finite prefix, since the odd half-caps 3, 5, and 7 have no universal shield.

Proof: for a constant-one wall, the parity tape must be (1,0,0,…) by inverse Pascal, so the row has form (1,2b). The first column then stays 1 exactly when the wall of b stays in {0,1}. For an alternating wall, write w_t for its values and z_t for the wall one column to the right. From w_(t+1)=|w_t−z_t|, transitions 0→1 and 1→0 both force z_t=1. This shifts the constant-one problem right by exactly one cell. Conversely, prepending the chosen starting bit to a row with a constant-one wall gives alternation, since iteration is w→|w−1|. A zero wall forces the next column to have a zero wall, and inducting right forces every original input to be zero, which is incompatible with a universal nonzero tail.

A general first-step rule follows. If a prescribed safe binary tape w contains no adjacent 1s, its neighboring wall is forced exactly to the XOR derivative of w. At a pair 11, that exact reduction fails: the next column can be either 0 or 2. Thus the first occurrences of 11 in successive derivatives are precisely where the simple width reduction stops. This is a statement about prescribed synthetic wall tapes, not prime-gap behavior.
