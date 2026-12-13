# One odd-strand check per wall parity-one block

Start with [cap-three odd strands and even forcing](https://github.com/eliottcassidy2000/math/commit/69272d5715a0c92eb8736e2c361fe0e4206fc2ca) and the [marked four-vertex XOR chart](gilbreath-four-tournament-xor-contact.md). In a cap-three strip, E is the height-two flag on even cells, O the height-three flag on odd cells. A mixed pair passes O from its unique odd parent precisely when the even sibling has E=0.

In a maximal block [a,b] of **wall parity one**, the odd parent of wall position (0,t+1) is the same-column wall position (0,t), since both have parity one. Thus the other parent, (1,t), is even. For a≤t<b,
```
O_0(t+1) = O_0(t) AND NOT E_1(t).
```
Consequently **there is no new height-three wall entry during the block**. The whole block is safe in the odd channel iff its first cell is safe. If that first cell is hot it survives in exactly an initial interval, through the first height-two sibling gate (or all the way to the end when no gate closes). The first odd wall cell after a zero must instead inherit from the right: its parents are an even wall value and an odd right neighbor. It is height three iff that right neighbor is height three and the preceding wall value is zero rather than two. In a proof that already certifies the even-block identity, the preceding even wall is zero, so no cancellation by that gate is possible: the first odd wall cell is safe iff the right neighbor is not height three.

This reduces the exact cap-three proof to **one strand at each zero-to-one transition**, plus the existing even forcing identity on each zero block and finite early checks. Tracing that strand backward takes one forced odd edge at each step; if no even height-two blocker is encountered before the boundary/start, it reads the actual boundary height-three mark. A run of odd ones is not a list of independent possible failures. On the actual prime array, obtaining the cap and excluding the flagged entry contacts are still open.
