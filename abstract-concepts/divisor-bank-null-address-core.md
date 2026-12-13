# Removing a finite prime core before building a virtual cover

This is a transport lemma for the [near-Haar divisor-period bank for linear support hypergraphs](https://github.com/eliottcassidy2000/abstract-structures/commit/6b80038faf69f00eeb2a864d6866f31e9b79b157), not a solution of Erdős #25. It also works with any hereditary support family for which that bank theorem holds; in particular a finite union of linear rank-bounded families (split the epsilon).

## Null-address core lemma

Work in the product of the p-adic integer spaces with normalized Haar measure. The input is a collection of congruence cylinders, at most one per modulus. A virtual bank contains every input cylinder inside a bank cylinder whose modulus divides the input modulus. Let C be a finite set of primes. For each p in C put
```
L_p = intersection over k of closure(union of projected p-balls
                                       of inputs with e_p >= k).
```
Here e_p is the exponent in that input modulus. Suppose every L_p is Haar-null. If deleting C leaves all supports in a rank-bounded linear family, there is, for every epsilon > 0, a summable divisor-period virtual bank adding at most epsilon Haar mass to the original union. In particular this works for all centered cylinders, and for residues drawn from any fixed finite set of integers. The full supports need not be linear or of bounded conflict degree: infinitely many may share the entire core.

**Proof.** For each p choose a finite disjoint union O_p of p-adic balls containing L_p and having measure < epsilon/(2|C|). If L_p is empty, take O_p empty. By compactness and the nested closed sets defining L_p, for some K_p every projected ball with e_p >= K_p lies in O_p. Increase K_p to the maximum depth of its covering balls. Buy the finite bank O_p with all other coordinates unrestricted. Every discarded cylinder is contained in one purchased ball, which has divisor period because its depth is <= e_p. The total bought excess is < epsilon/2.

There are only finitely many possible *exact* core cylinders for the remaining rules. Group by that core cylinder. Within a group the projected modulus outside C is still distinct: equality there together with equality of core exponents would yield equality of the original modulus. Ignore outside support zero unless present, in which case the full core cylinder itself can be bought at exact cost and with zero excess. Apply the linear-support bank theorem independently in each group and lift each resulting cylinder by the same core cylinder. Allocate errors summing to epsilon/2 over the groups; intersecting with a fixed core cylinder can only shrink each error. Multiplication of core and outside periods preserves divisibility, and finite grouping preserves summability. When C is empty use the original theorem directly. QED.

**Why this is not just a bound on valuations.** For centered cylinders L_p is contained in {0} even with arbitrarily high e_p; the cost of cutting the deep p-address is at most p^-K. For a finite set of integer residues the accumulation set is contained in that same finite set inside Z_p. Conversely depths tending to infinity do not by themselves give negligible cost if the accumulation addresses fill a positive-measure part of Z_p. The argument is constructive once the cutoffs and the off-core banks are supplied, but it does not prove uniform finite counting for these more general families, or deal with unrestricted positive-measure accumulation.
