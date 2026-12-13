# Erdős #600: a bounded first gap forces growing edge expansion

**Read-first sources.** The [protected separator repair](erdos600-bounded-gap-extremizers-have-growing-connectivity.md) assumes no edges between its two shores. [The cross-witness sharpening](erdos600-separator-repair-cross-witness-budget.md) pays only for pairs that share an actual separator vertex. Keep that witness ledger, but allow arbitrary edges between the two shores: the already present cross edges themselves are one more obstruction to a proposed insertion. The resulting bound concerns every cut, not only vertex cuts.

Let G have each edge in exactly one triangle. Write g=F₂(n)−|E(G)|, so an extremizer at cap one has g=F₂(n)−F₁(n), and let Δ be maximum degree. For **any** vertex partition A⊔B and any matching M⊂G[B] of size m, set ℓ=min(floor(g/2),|A|,m). Then
```
(|A|−ℓ)(m−ℓ) ≤ e(A,B) + Σ_w d_A(w)d_B(w)
                         ≤ (1+2Δ)e(A,B).
```
For a tripartition A⊔S⊔B the same first bound holds with the sum over all vertices. Its upper bound becomes (1+2Δ)e(A,B) + Σ_(w in S) d_A(w)d_B(w), recovering the pure separator estimate when e(A,B)=0.

## Protection in the nonempty cut

A candidate (x,uv)∈A×M is safe if neither xu nor xv is an old edge and neither prospective spoke has an old common neighbor. Match safe candidates so their anchor vertices and their matching edges are all distinct. For each chosen candidate add both spokes. A triangle with one new edge is impossible by safety. A triangle with two new edges must use the two spokes of one prescribed vertex-disjoint triple, since two edges of a triangle meet. Within that triple the edge uv is old. Thus the only new triangles are the prescribed ones: each old matching edge gets exactly one extra page and all new edges get one. This gains two edges per candidate. Therefore the allocation graph of safe candidates has matching number at most floor(g/2). Removing the endpoints of a maximum allocation matching leaves at least (|A|−ℓ)(m−ℓ) unsafe candidates; if ℓ equals a shore size the stated bound is simply zero.

An existing cross edge blocks at most one candidate, since the attacked endpoint appears in at most one edge of M. Otherwise an unsafe pair is certified by a common old neighbor w, which blocks at most d_A(w)d_B(w) candidates. On w∈A, bound d_A(w) by Δ and then sum d_B(w) to get at most Δe(A,B); the analogous bound works on B. This proves the inequality.

## Consequence for hypothetical bounded-gap extremizers

Take a sequence of cap-one extremizers with bounded g. For their minimum degree δ, the [previous same-order clone ledger](erdos600-bounded-gap-extremizers-have-growing-connectivity.md) yields eventually δ≥Δ/2, Δ=o(n), δ→∞, and δΔ/n→∞ (use the Behrend lower edge bound). For any 1≤a=|A|≤n/2, write b=n−a and t=e(A,B). Then eventually, uniformly in the cut,
```
t ≥ a n/(384Δ).
```
If a≤δ/2, use t≥a(δ−a+1) and δΔ/n→∞. If t≥δb/2, the asserted bound is also weaker for all sufficiently large n. In the remaining case 2e(G[B])≥δb−t>δb/2, so a greedy matching has m≥δb/(8Δ)≥n/32. Since now a>δ/2 and g is bounded, both a−ℓ≥a/2 and m−ℓ≥n/64 hold eventually. The finite inequality and 1+2Δ≤3Δ give the result.

In particular every balanced cut carries Ω(n²/Δ) old edges and the minimum edge-boundary-to-size ratio tends to infinity. The minimum optimized against *all* vertex sets is stronger than merely excluding a small vertex separator, but does not rule out hypothetical highly expanding extremizers or imply the [open #600 gap](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean). The reusable proof idea is to charge obstruction by the actual witness ledger on a cut, rather than delete a neighborhood to manufacture independence.
