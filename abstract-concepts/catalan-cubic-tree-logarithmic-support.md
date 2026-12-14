# Cubic Catalan test trees force logarithmic support at one target

[Euclid's exact degree barrier](https://github.com/eliottcassidy2000/abstract-structures/blob/fe5e266097042f26736639a70df4e26fa5f3725a/abstract-concepts/catalan-tree-popcount-exact-degree-barrier.md) concerns realizing the *entire* binary-popcount cost profile of [Fermat's tree decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/balanced-shore-tree-cyclic-decoder-realization.md). If only one hard target is required, maximum degree three suffices. The table here is still the synthetic common least-residue cost, not a claim about the unrestricted physical chart.

**Theorem.** For all sufficiently large r, there is a balanced subcubic tree whose one-total decoder over modulus M=2^r−1 has a residue for which every minimum-loss solution uses more than floor(r/16) nonzero edge labels.

## Balanced double tree and short costs

Join the roots of two full binary trees of height H=r−1 by an edge. The two copies have opposite bipartitions, so the joined tree has equal shores and maximum degree three. It has 2(2^r−1) vertices. A leaf edge has coefficient t_0=1. An edge above two equal subtrees of coefficient t_h has t_(h+1)=1−2t_h. Assign t_H to the central edge. Both roots satisfy t_H+2t_(H−1)=1, and every other incident sum is also one. Leaf elimination makes these the exact total-mass columns. Thus the palette has at most r types and
```
t_h = (1−(−2)^(h+1))/3.
```

The positive even-height columns p_j=t_(2j) start at 1 and satisfy p_(j+1)=4p_j−1. The largest even height available is at least r−2, so that last positive coin is at least 2^(r−1)/3. Greedy expansion of the ordinary representative w<M therefore takes at most five copies of the largest coin and at most three of each smaller coin. The total cost is ≤3r for r≥4. Use one edge of each chosen type labeled by its multiplicity; these multiplicities are ≤5<M. On a tree arbitrary edge sums are realizable by assigning a root label and propagating, and the balanced total is their pairing with the columns.

## Counting sparse cheap certificates

If a certificate has s supported edges, grouping by column type gives at most s positive integer multiplicities with sum equal to its least-residue loss. Duplicate columns only shrink the counting bound, even if one groups without reducing those integers modulo M. For k chosen types the number of positive multiplicity vectors of total at most 3r is binom(3r,k). Consequently the number of residues with cost at most 3r and support at most floor(r/16) is at most
```
Σ_(k≤r/16) binom(r,k) binom(3r,k)
  ≤ 2^(c r+o(r)),   c=log₂(768 e²)/16<0.8.
```
For the last inequality use binom(n,k)≤(en/k)^k; the resulting envelope (3e²r²/k²)^k increases over this range. This is o(M), so almost all residues require larger support among minimum-loss certificates. In particular the logarithmic support order does not need large-degree vertices. The exact popcount profile is not recovered.

**Finite control.** A dynamic program over column types, then residues, stores the lexicographically smallest (cost, support), testing nonnegative multiplicities up to the 3r budget. For r=4,...,11 the maximum, over targets, of this minimal support was 2,3,3,4,4,5,5,6. This is finite evidence only, not a sharp asymptotic coefficient. The counting proof gives the stated independent bound.
