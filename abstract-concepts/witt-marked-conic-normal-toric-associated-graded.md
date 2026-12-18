# A normal toric associated graded explains the nonnormal cap support

This uses the [exact marked conic layers](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bce3adcf26e000e8857a8a853685687f64945f4f/sources/witt-conic-independent-cap-marks-finite-generators.md), the [support-hole description](https://github.com/eliottcassidy2000/abstract-structures/blob/b69045167b1b5bed6ba533b69fe61b02cad86689/abstract-concepts/witt-conic-many-marks-normalization-conductor.md), and the [normality of the actual tagged ring](https://github.com/eliottcassidy2000/math/blob/38c40ee27c9dbe9b00c3399363c6d9c07d049d6e/research/witt-conic-marked-normal-ring-with-parity-holes.md). The result concerns the generated conic model.

Choose homogeneous coordinates A,B on the split conic so all marked linear factors have leading A (choose the point B=0 unmarked; if necessary extend the coefficient field). Give a nonzero homogeneous tagged polynomial the following two refinements beyond its plane degree m and marks n_i:

1. Its actual power j of the conic polynomial Q.
2. The largest A-exponent a of its remaining restriction to the conic.

Both are additive under multiplication; for addition first retain the smaller j, then the larger a in that layer, unless the initial terms cancel. Restriction after dividing by Q^j identifies the j-layer with binary forms of degree 2(m−2j) divisible by the product of the marked linear forms to exponents max(n_i−2j,0). The chord/tangent lift in the cited proof gives every such restriction. Therefore each final leaf is one-dimensional, and the exact value semigroup is

    m,j,n_i,a nonnegative integers,
    2j <= m,
    a <= 2m−4j,
    a >= sum_(i in S)(n_i−2j) for every subset S of marks.

Indeed the last family is equivalent to requiring a at least the degree of the fixed factor; all remaining leading exponents occur by multiplying that factor by a monomial of the residual binary degree. Normalize each leading coefficient to one. Multiplicativity then identifies the associated graded algebra with the semigroup algebra of this cone's integer points, with no nontrivial structure constants.

The semigroup is saturated (integer points of a rational polyhedral cone). In particular its toric algebra is normal. Forgetting j and a is the projection to feasible cap profiles; that projected semigroup can fail saturation. Example: at degree 1 with three unit marks the only allowed j is 0, and the required A-exponent is 3 while the maximum is 2. The doubled profile is represented by j=1 and a=0. Thus the parity hole is an exact lattice-fiber obstruction after forgetting an integer factor count, not a contradiction to normality before projection.

This is an explicit associated graded for the marked conic model, not a construction of its analytic or arithmetic lifts. The existence of a Hilbert-basis finite set follows from the rational polyhedral cone; computing the smallest such set is a separate optimization from minimizing generators of the original algebra.

## Exact Hilbert basis of the refinement

There are precisely binom(n+3,2)+3^n indecomposable generators.

- At j=0, write a binary factor as an untagged A, an untagged B, or one of the n tagged linear factors (whose leading term is A). The inequalities say the total of these n+2 inventories is 2m. Pair them arbitrarily into degree-one blocks. Distinct size-two multisets give distinct refined values, so there are binom(n+3,2) of them, all indecomposable.
- At j>0, remove j degree-two conic blocks, carrying any prescribed min(n_i,2j) units of each tag by distributing at most two per block independently. Each of these blocks has j=1 and a=0. The residual j=0 value has tag vector (n_i−2j)_+ and satisfies its inequalities. The possible conic blocks have n_i in {0,1,2}, giving 3^n. They are indecomposable because positive j forces degree at least two.

Thus for three marks this normal toric associated graded needs 15+27=42 generators, whereas the original tagged algebra needs only 19. All 27 conic values are indecomposable in the refinement, even though cancellations between low-j products recover most of their lifts in the original algebra. This is the exact algebraic distinction behind the two generator counts.
