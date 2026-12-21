# Condition a residue choice, then price all other choices

**Carrier:** a finite set of holes, a legal family of residue classes per prime, at most one class per prime. Some existing channels are free. Cardinality bounds and maximum-prime bounds are different.

- **Step:** fix one genuine phase choice in each branch, and separately certify each branch by nonnegative integer weights. To cap paid classes, give each a scalar price z, then charge only its positive excess above z in the remaining capacity. Add k·z for a global budget k. This avoids counting a fractional mixture at a marked prime as an actual choice.
- **Finite reduction:** once z is at least the largest hole weight, new primes exceeding the width carry one hole at most and cannot give positive excess. Thus a finite replay excludes an explicitly *uncapped* cardinality.
- **Witness:** row 238's two branches at 47 exclude 96 paid classes, while a fresh sixteen-leaf tree excludes the separate cap 607. This is a composite cover around admissible marked offsets, not a simultaneous-primality or Gilbreath proof.
- **Next:** price stricter budgets with different branch trees; compare attempts to improve a concrete integer witness rather than sum independent capacities without preserving the named classes.

[Integer certificates and proof](https://github.com/eliottcassidy2000/math/blob/4deeed469b56274379ae060a7265fce5a9b7b867/research/fermat-gilbreath-row238-cardinality96-integral-exclusion.md).
