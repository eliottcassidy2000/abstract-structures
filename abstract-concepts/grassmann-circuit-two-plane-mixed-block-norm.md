# Two mixed block returns recover the Grassmann two-plane norm gap

The [image-circuit bank](https://github.com/eliottcassidy2000/math/blob/74363d69620ec79a5ca973ecf1416e19e6759154/research/ramanujan_grassmann_duality_arbitrary_arity_transvection_circuit_20261214.md) is invisible on every proper named subbank. Its [full norm on two-planes and complementary planes](https://github.com/eliottcassidy2000/math/blob/6b1a161438f4e186dab68f7f76e37ec81ce03e80/research/ramanujan_grassmann_circuit_fixed_gap_but_equal_norm_rank_20261214.md) likewise has equal ranks, even though the full fixed counts differ. The [mixed norm on points](https://github.com/eliottcassidy2000/math/blob/34a3bafe38147e10b4ece773edad9bab48b0674d/research/grassmann_transvection_circuit_mixed_norm_matroid_gap_20261214.md) asks a different question. The same mixed operation also recovers a gap on two-planes, at every field size and for every circuit length m≥3.

Let F=F_q^m, and write the square-zero bank using the surjection V→F followed by the image map F→K whose kernel is a full-support line c, where the common kernel K has dimension m. Partition the coordinates into b≥2 nonempty blocks of sizes n_1,…,n_b. Activate each block with one common scalar: the b mixed returns generate an F_q^b coefficient group if each return is read with all F_q scalars. On the dual chart the projection is to the hyperplane E=c^⊥⊂F, the kernel has dimension m+1, and the image map is injective. The dual two-plane chart is equivariantly the complementary-plane chart of the original bank, with inverse-transpose generators.

## Fixed counts from projection dimensions

A fixed two-plane with projection P of dimension h has kernel intersection R of dimension 2−h. Each block image of the projection has to lie in R. At h=0 all planes in the kernel qualify. At h=2 none do: R=0 and each individual block is a proper subset, so the image map on it is injective. At h=1, the span of the separate block projections has basis one vector per active block. In the original chart its image dimension is the number of active blocks minus one if that span contains c, and otherwise the number of active blocks. In the dual chart no dimension is lost.

Consequently all projected lines supported in a single block qualify in either chart. In the original chart, and only if b=2, there are also q−1 eligible lines with both blocks active: their components must point along the two restrictions of c and both be nonzero. There is no such additional line when b≥3. For every eligible line the kernel intersection R is forced by the one-dimensional image, and there are q^(m−1) graph lifts in the original chart or q^m in the dual. Write [n,j] for a Gaussian binomial. The two counts are therefore

    original = [m,2] + q^(m−1) (sum [n_i,1] + indicator(b=2)(q−1)),
    dual     = [m+1,2] + q^m sum [n_i−1,1].

Using [m+1,2]−[m,2]=q^(m−1)[m,1], the dual-minus-original gap is

    q^(m−1) ([m,1] − b − indicator(b=2)(q−1)).

In particular for two blocks it is q^(m+1)[m−2,1], independent of where the circuit was split.

## The modular norm sees two mixed blocks but not the full bank

For a two-dimensional coefficient group H every stabilizer is F_q-linear. The two charts have identical fixed counts for every coefficient line: for its square-zero generator the dimensions of the invariant subspaces are complementary-symmetric by dualizing and conjugating a linear map to its transpose. The free count is |X|−sum_L |X^L|+q|X^H|, summed over the q+1 coefficient lines L. Divide by q² to get free orbits, which are exactly the norm rank in characteristic p dividing q. Hence the dual-minus-original norm rank is **q^m[m−2,1]**, positive for m≥3. One return cannot separate, so two mixed coefficient lines are optimal for this bank on these charts, even though every proper named subbank misses the distinction. For q prime these are literally two marked group elements with their usual geometric-sum norms; for q nonprime retain whole scalar lines. RREF enumeration gives, for partitions 1+(m−1), fixed counts 27/43 and mixed ranks 104/112 at (q,m)=(2,3), 107/203 and 1936/1984 at (2,4), and 76/157 and 1026/1053 at (3,3).

## Recovering the full-group norm at higher precision when m=3

Let D=q²([3,1]−3) be the dual-minus-original full fixed count (the above formula with three singleton blocks), and let Δ_s be the corresponding difference in orbit counts with F_q-stabilizer dimension s. The full mod-p rank equality gives Δ_0=0. Total cardinality and the single-line fixed totals agree, while Δ_3=D. These two linear constraints give Δ_1=D/q and Δ_2=−(q+1)D/q. On an orbit with stabilizer dimension s the full integer norm has one nonzero Smith entry q^s. With q=p^e, the dual-minus-original base-p logarithmic image size mod p^a is thus

    (D/q)(a−e)_+ − ((q+1)D/q)(a−2e)_+ + D(a−3e)_+.

For q=2 this difference at a=1,2,3 and every a≥4 is 0,+8,−8,−8 respectively. This is a second repair of the mod-p blind spot: increase precision instead of replacing named returns by mixtures. It is finite orbit and matrix bookkeeping, not arithmetic Frobenius comparison or an absolute-shtuka construction.
