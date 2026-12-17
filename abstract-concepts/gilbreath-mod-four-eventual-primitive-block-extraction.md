# Near-optimal modulus-four banks eventually contain the primitive block

The [modulus-four equality calculation](https://github.com/eliottcassidy2000/math/blob/efb4498509bc4a85a673d2c07e74b873a4526e67/research/gilbreath-mod-four-exact-fractional-saturation-period-24.md) proves that exact fractional cost 7D/4 occurs precisely at distance multiples of 24. It also implies a stronger structural fact about rounding: **every optimal bank at sufficiently large distance is obtained by adding the primitive 42-report bank to some optimal bank at distance 24 less.** The same conclusion holds at any fixed bounded additive excess, without assuming uniqueness of the rounded optimum.

Consider multiplicities of report partitions, allowing repeat reports and identifying symbol renamings. Let x* be the primitive vector (one of each singleton, four of each clipped pair, three of each triple XOR, and two of the full XOR), divided by 24 and extended by zeros on all other partitions. Its distance constraints are Ax*≥1, with A the zero-one matrix of separated mask pairs versus report types. Its total cost is 7/4. The cited equality computation, which uses linear equalities and nonnegative multiplicities, shows **the same unique optimum over real nonnegative multiplicities**, not just uniqueness at integer multiples.

## Bounded additive excess bounds every multiplicity error

Let x be an integer bank at distance at least D, with total cost at most 7D/4+C for fixed C. Consider the bounded polytope of real banks Ax≥1, x≥0, total cost ≤ 7/4+1. For D≥C the vector x/D lies in it. This polytope has a finite vertex list. All vertices other than x* have a positive cost gap; let γ be the least such gap. A convex combination with total cost within C/D of optimum has total weight at most C/(Dγ) on those other vertices. It follows that x−D x* is uniformly bounded in every coordinate, with bound depending only on the report matrix and C, not on D. The proof also shows that any report type outside the support of x* occurs only a bounded number of times.

Now take D large enough that each supported report in x has at least its primitive multiplicity. Subtract 24x*. On every constraint tight at x*, removing the block lowers the pair distance by exactly 24 and so preserves the target D−24. On a constraint with Ax*>1, the original pair distance was D·(Ax*)+O_C(1). After subtraction it is (D−24)·(Ax*)+O_C(1), which still exceeds D−24 for sufficiently large D because the finite constraint's slack is positive. Thus the remaining bank is feasible at distance D−24 and has exactly the same additive excess over the fractional bound.

## Consequences for the integral frontier

Writing f(D) for the optimal integer length, its excess over 7D/4 is bounded uniformly: concatenate copies of the primitive block and a bounded bank for the remainder. Thus the extraction applies to every optimal x for all sufficiently large D. If its remainder were not optimal, adding back the primitive block to a shorter remainder would contradict optimality at D. Conversely augmenting any optimum at D−24 supplies an optimum at D by the same equality of lengths. Therefore, eventually,
```
f(D+24)=f(D)+42,
```
and translation by the primitive multiplicity vector is a bijection of the full sets of optimal multisets. A finite polyhedral bound on the onset can be computed from γ, the vertex coordinate ranges and the smallest positive slack at x*. This note does not evaluate the 24 leftover costs or claim an early stabilization point. The argument needs a unique real optimum; a positive-dimensional optimal face, such as the [modulus-twenty family](https://github.com/eliottcassidy2000/math/blob/f906a8cdbb22ddf47d9b06e7f09a7bc3a340efad/research/gilbreath-mod-twenty-primitive-slope-and-optimal-bank-polytope.md), does not give the same universal subtraction rule.

This is a finite observation-bank theorem, not an estimate for prime-gap occurrences.
