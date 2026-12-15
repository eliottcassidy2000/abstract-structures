# Missing residues repaired by confluent splitting

**Pattern:** A finite evaluation basis can be deficient at the first digit because some residue centers are absent. If the first target already lies in the smaller span, the absent centers need not be added. Split other centers at the next digit, selecting second moments at fixed first moment. Confluent derivative columns can then restore the full basis.

**Roth moment example:** The common p²-input test that obstructs the first p power sums through p=13 passes and lifts exactly at p=43 with centers 0 and 10 absent and center 27 tripled. Two occupied centers split. Values and first derivatives constitute the confluent Vandermonde; the second-moment choice at each split is achieved by signed pairs whose sums cancel and whose squares can be prescribed.

[Proof](https://github.com/eliottcassidy2000/math/blob/17341cef82abf69b7c0eb22c5bced36e21f841d5/research/ramanujan_roth_odd_prime_missing_residue_obstruction_repairs_at_43.md) · [Refine an unsplit residue](https://github.com/eliottcassidy2000/abstract-structures/blob/d474e72d4dca6d700c4efec197ec1cf006b93ba4/abstract-concepts/refine-an-unsplit-residue-before-lifting.md). This does not say that arbitrary targets lift at p², or that the released terminal Roth caps allow the finer split.
