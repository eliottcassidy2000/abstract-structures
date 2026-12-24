# Matching strip interactions, Walsh support and frozen-boundary rank

- S6266 [Exact strip interaction order](https://github.com/eliottcassidy2000/each-problem/commit/6d8c1bbec8327c8a50a36594dc776f34c885be46)
- S6267 [Marked pentagon Walsh energy](https://github.com/eliottcassidy2000/each-problem/commit/4cc64512123425e51ca4fcd64791b7e7d46d8f1e)
- S6268 [Balanced derangement closure ledger](https://github.com/eliottcassidy2000/each-problem/commit/8d37884b9d313e9ccabda45ee9f1afedbc2e537e)
- S6269 [Signed repair spectrum and rank](https://github.com/eliottcassidy2000/each-problem/commit/9fa801c75ce4ba27e68e37feb7bc9b3107c1bd51)
- S6270 [Two-contact boundary matching](https://github.com/eliottcassidy2000/each-problem/commit/79e08f80faa5b53fa5039d36e774e86e669c4ca4)

Carriers: each matching strip is physically complete in one branch pair; after pair safety the only higher conflicts are the triangle, three-strip path with old closing edge, and square. Marked directed pentagons use a degree-two/degree-four Walsh spectrum because each two-edge path is shared coherently but each quartet appears once. The five-branch closure maps a fourth branch to a fifth via a derangement, yielding both row and column budgets. A signed exact Moore difference has paired spectrum, whose rank is capped by independent frozen incidence rows. Two-contact boundary vertices cannot share changed endpoints, since identical lost-neighbor rows contradict girth; general reroutes form named Eulerian multigraphs.

Next: real-strip conflict screening on 190-strip chart; weighted pentagon signal; actual closure matrix support; add cross-rank and two-contact boundary constraints to numerical repair lower bounds. No complete degree-57 graph constructed.