# Signed interval forest → exact Smith matching

**Operation.** Convert neighboring differences to unimodular coordinates, contract literal chain equalities, and replace each pair of successive zero anchors by its telescoping sum. Rows and columns are now two disjoint interval families. Their overlap graph is acyclic, even when signed sums erase edges. Every nonzero minor has one matching term. Compute its valuation as a minimum-cost matching; no determinant cancellation budget remains.

**Source.** [Third-fold Gilbreath proof and exact actual-prime replay](https://github.com/eliottcassidy2000/math/blob/5d75c1a6ca27732a0503c4a60ea68414148c56c1/research/gilbreath-third-fold-smith-forest-sharp-prime-width.md). No torsion through two folds; p-torsion at fold three starts at exactly 2p+3 half-gaps. All finite abelian torsion groups occur in designed chambers. An unconditional seven-gap p=2 witness occurs on primes.

**Related atlas operations.** [Newton baseline and the nonretracting Kummer sign](../gauss-atlas.md) are other cases where a rational chart cannot replace its integral saturation. In computational selection, a forest may instead preserve a signed count or color gluing; this theorem requires a matrix whose *support* is a forest. A support cycle at the next fold would permit multiple matching terms, so the proof must then track a signed mixed comparison rather than blindly retain the minimum valuation.

**Scope.** This reconstructs the integral tie equations, not prime-gap heights or a global arithmetic section.
