# Rank-one dyadic Tate repair: a universal parity bank of exactly g bits

The [dyadic commutator theorem](https://github.com/eliottcassidy2000/math/blob/298274c12de1a7eaad861de79288d44c5e2bd400/research/tate-dyadic-linked-anchor-one-digit-loss.md) describes the missing top bit after the linked identity and irreducible anchors. The [individual-edge theorem](https://github.com/eliottcassidy2000/math/commit/0ab889c7b23a827e89d4ec445a49d427dcac4985) prices single entries. Here a read may instead be one fixed binary linear combination of entries, chosen before the target. Restrict to a single inertia form whose known binary reduction has rank one.

Write V=F_2^g, identify it with F_(2^g) via the anchor field, and put the rank-one reduction in the form ww^T. Its ambiguity space consists of the alternating tensors w∧u for u running over V: indeed the commutator with the symmetric field multiplier X is w(Xw)^T+(Xw)w^T, and Xw ranges over V. The union across all rank-one reductions contains exactly the decomposable alternating tensors. A fixed linear bank repairs every such fiber exactly when its kernel has no nonzero decomposable tensor. Individual coordinate bits still require all g(g−1)/2 reads even in this restricted family: w=e_i and u=e_j produce a single arbitrary edge.

**Exact parity-bank size:** g reads for g>=3, one for g=2, zero for g=1.

**Construction.** Use the F_2-linear map out of the exterior square given by
```
       w∧u ↦ w u² + w² u = wu(w+u) in F_(2^g).
```
Its g output coordinates are predetermined parity masks on entries. The output vanishes only if w,u are dependent over F_2. In a known rank-one fiber, this separates every pair, since its differences are in the same decomposable space. For a more explicit inversion when w!=0, divide by w³ and solve z²+z=output/w³ for z=u/w, unique up to adding 1, which leaves w∧u unchanged.

**Lower bound.** Each fixed-w subspace has dimension g−1, so fewer than g−1 bits cannot work. If a linear map into W=F_2^(g−1) worked, then for every nonzero w the map u↦T(w∧u) would be onto W. Consequently each nonzero functional on W would give a nondegenerate alternating form on V. This is impossible for odd g. For even g≥4, take the Pfaffian of that pencil, a polynomial of degree g/2 in g−1 binary variables (see [the alternating Pfaffian identity](https://math.berkeley.edu/~lam/amspfaff.pdf)). It equals 1 on all nonzero inputs and 0 at zero because its square is the determinant. But every polynomial of degree less than g−1 has even total sum over the binary cube: each monomial misses a variable. The required truth table has odd sum. This rules out g−1. In rank two the one edge is enough.

Thus rank five needs ten preselected raw edges, five preselected parity masks, or four suitably chosen raw edges after the rank-one target is known. This is about scalar binary reads in a retained frame. It does not assert universal parity compression for arbitrary-rank reductions or undo the ambiguity of unlinked towers.

## Erdős–Straus checkpoint

The [safe-prime packet matching certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/a86554af04ed20131f045e73eb45d50ff3462e89/abstract-concepts/tate-noisy-mixed-count-bank-and-pin-multicover.md) loses any cross-packet cancellation. For a fixed row, that loss can be avoided without a divisor scan: start S={1} in the multiplicative residue group and replace S by S union qS union q^{-1}S for each prime-factor copy q of x. Induction records exactly the quotient of two divisors; retain one predecessor per reached state and test −1 or −p. This is a reversible finite witness extractor of O(a times the number of prime-factor copies) group steps, not a construction of a successful row for every prime. It is a way to distinguish a packet saturation failure from a genuine failure of that row.
