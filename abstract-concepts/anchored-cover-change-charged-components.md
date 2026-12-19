# Anchored cover change: charge exchanges to new demands

- **Carrier:** a finite weighted hitting-set instance, enlarged by adding demands. In the prime-block case demands are omitted odd integers and their incident choices are eligible prime factors.
- **Mark:** separate each guard into retained, outgoing or incoming. The two minima are unique in the prime-product model.
- **Move:** ignore old demands hit by retained choices. For every remaining old demand, link all its outgoing guards to all its incoming guards.
- **Read:** one connected bipartite component can be reversed without disturbing any old demand. Each has higher new cost and must have a distinct new demand that would fail on reversal.
- **Defect:** retaining all old guards can be much more expensive than reoptimization; the multiplicative loss is at most the product of the discarded primes. A certified cold append attains 253.
- **Composition:** this is a comparison of endpoints, not a canonical path of intermediate optima. A guard can leave and return before the endpoint. Compare [coherence versus cost](../concepts/coherence-vs-cost/README.md), where optimal local choices also need not compose.
- **Scope:** the exchange proof applies when old choices remain admissible and objective cost is additive (or multiplicative with positive prime factors). It does not establish an analogous statement for free wheels, where phases can change, or the prime-2 Gilbreath wall.

[Proof, actual consecutive-prime witness, and exact replay](https://github.com/eliottcassidy2000/math/blob/79f64ef737ceb511639063fb9c2ed02f2e2801ee/research/gilbreath-anchored-guard-exchange-components-and-lock-penalty.md).
