# Two binary ends and one low correction

[One strong fan, two-thirds information rate](https://github.com/eliottcassidy2000/each-problem/blob/2b23fb2c798b28b77ef5ce0535d05140c7ee023d/tournaments/lagrange-one-fan-two-thirds-rate-and-adjacent-counts.md) • [exact concatenation](https://github.com/eliottcassidy2000/each-problem/commit/55a9750987472399488ef6bc12c44d1076626a12) • [what the unlabelled graph forgets](https://github.com/eliottcassidy2000/each-problem/commit/4170ca1633e239bf95ff53ec218bf80e6a3213f1)

A gap of g zeros turns the interaction between two ordered binary ends into 2^g times a product. The second end must encode the reverse complement of y−1, not y: the spacer contributes an extra column. At equal popcount and odd x,y the unlabelled fan is fixed. Rounding away the low part leaves collisions, but counting equal products by their reduced ratios gives exponentially more distinct values than a one-sided decoder.

The low part is not pure error. Swap the two factors ending in 011 and 101 with common prefix. The product stays fixed and the correction moves by two, uniformly even if the gap is only one zero. The operation does not preserve the full binary word or its one-sided place-value sum. It produces pairs, not an interval theorem.

Diagnostic for other encodings: try an involution fixing the dominant product, and compute the antisymmetric difference of the two boundary terms before throwing them away. A smallest allowed jump is useful even when an exact decoder is impossible.