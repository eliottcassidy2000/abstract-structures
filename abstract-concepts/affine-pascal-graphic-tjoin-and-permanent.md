# Graphic affine Pascal reports split minimum distance from counting

[Euler's marked Tutte decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/f9f24241b355e98b291c351cfa5f10b6c0651ee6/research/reflected-pascal-affine-marked-tutte-decoder.md) treats the report enumerator of Hx=b as a marked independent-set polynomial. If H is a binary vertex–edge incidence matrix, this specializes to a classical parity forest. It gives a sharp distinction: the first report degree is computable in polynomial time, but its multiplicity is #P-complete even on succinct affine masks from simple bipartite Eulerian graphs, with agreeing endpoints. The complexity parameter is the size of H, not the exponentially long expanded physical strip.

## Graphic dictionary

Let T be the vertices with b_v=1. Use all rows of H (or remove one per component and apply the same deletion to b). Assume every component contains an even number of marks, so Hx=b is consistent. A subset of columns is independent iff its edges form a forest. Its span contains b iff every component tree contains an even number of marks. This follows either from rank on each tree or from deleting leaves to compute the unique subforest of that tree having parity b.

The minimum report degree is the size of a smallest T-join (an edge set with odd vertices precisely T). If a reporting forest has extra edges, its unique parity subforest is no larger. Conversely, a minimum T-join contains no cycle since removing it preserves b; hence it is itself a reporting forest. The minimum is the minimum perfect-matching weight on T in the shortest-path metric, component by component, by the standard [Edmonds–Johnson parity-join transfer](https://web.eecs.umich.edu/~pettie/matching/Edmonds-Johnson-chinese-postman.pdf): decompose a join into terminal paths and discard cycles; in the other direction take the XOR of matched shortest paths. The first coefficient counts exactly the minimum T-joins. For two marks s,t the initial report degree is their graph distance, and the coefficient counts shortest s–t paths.

## An endpoint-preserving permanent reduction

Start with a simple bipartite graph G on 2n vertices. If any component has odd order the perfect-matching count is zero, so return zero directly. Replace each original edge uv by **two internally disjoint paths of length three**, using four private internal vertices. Call the resulting graph G*. This remains simple and bipartite. The old degrees double and every internal degree is two, so every vertex degree is even. Each component order has increased by a multiple of four, so it is still even. Mark **every** vertex of G*. Then b is nonzero, H1=0, and Hx=b is consistent. By the reflected Pascal dictionary this is precisely a nonempty complement-symmetric affine defect, with neither constant address included, hence agreeing endpoints in a physical realization.

On each length-three path, the internal edge matches the two internal vertices if no old endpoint uses the path. If either old endpoint uses the path, the other must also use that same path, because otherwise its other internal vertex remains unmatched. Hence each matched original edge offers two choices of path, and each unused gadget has one internal completion. Therefore
```
#PM(G*) = 2^n #PM(G).
```
If there are N vertices in G*, then every T-join has at least N/2 edges and equality holds precisely for perfect matchings. Thus
```
[z^(N/2)] F(H,b;z) = 2^n #PM(G).
```
[Valiant's permanent theorem](https://www.math.cmu.edu/users/af1p/Teaching/MCC17/Papers/permanent.pdf) gives #P-hardness under polynomial-time counting reductions. The coefficient is in #P: guess its edge subset and check forest independence and the marked span over F₂. The *leading* coefficient is also #P-complete on these succinct inputs: its degree is computable by the T-join algorithm, and for hardness one can first check whether a perfect matching exists, returning zero when it does not. When it exists the displayed coefficient is the leading one.

This is not an assertion that evaluating the integer prime wall is #P-hard. It separates two well-defined operations within the affine binary mask model.

## Even the total unweighted report count is #P-complete on simple Eulerian bipartite graphs

The leading coefficient can be recovered from only *total* count queries. Given the simple Eulerian graph G* above, replace each old edge by j private two-edge paths, with a fresh **unmarked** middle vertex on each path. The result is simple, bipartite (old vertices versus new vertices), remains Eulerian, and has the same marked parity in each component. In a reporting forest the set of old edges carrying a complete two-edge path must itself be a reporting forest on the old graph. Two complete paths in the same edge gadget would form a 4-cycle. Partial paths add only unmarked leaves and impose no further condition; an unused middle vertex can also be isolated.

Thus each old edge not selected by the old forest has 3^j expansions (empty or either one-edge choice per path). A selected old edge has j·3^(j−1) expansions (which complete path, then arbitrary partial states on the rest). If E is the number of old edges, the total unweighted count on the new graph is exactly 3^(jE) F(H,b;j/3). Query j=1,...,E+1 and interpolate the original degree-at-most-E polynomial over the rationals. The inflated matrices and all queried integers have polynomial bit length. This proves #P-hardness under polynomial-time Turing reductions and membership follows by guessing a physical report subset. The total count and the least report degree remain different computational tasks.

## Independent archive bridges

- [Petersen friezes and paired covers](https://github.com/eliottcassidy2000/math/blob/31b2eb1caf1e510da80d2477b06b557cd2888118/05-knowledge/results/petersen_frieze_345_20261206/README.md): endpoint-preserving comparison is stricter than generic independence. The gadget here enforces the original endpoint pairing.
- [The six-phase signed cyclotomic register](https://github.com/eliottcassidy2000/math/blob/fc69a4317659550d74bf1f8c1308e0ea14458d12/research/ramanujan-twin-chowla-short-shores-signed-full-octave.md) keeps the marked parts through a quotient. Here a tree component's marks, rather than its size, determine whether it reports.
- [Nested seven-name triangle banks](https://github.com/eliottcassidy2000/abstract-structures/blob/7e3d86ba28fabe1ff96effe9926231345b983fe6/research/carousel-seven-names-exact-error-erasure-frontier.md) distinguish deciding what is readable from counting physical witnesses. Here the separation is formal: shortest matching is tractable while counting optimal witnesses contains the permanent.
