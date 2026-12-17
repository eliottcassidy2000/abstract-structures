# Whole-octave Chowla energy on balanced roots suffices

Here are compatible parts of [the balanced-root criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/d8b4c9a6205147b32d07a945d1a483298a3fe554/research/twin-chowla-criterion-balanced-named-root-factors.md), [the full-block transfer](https://github.com/eliottcassidy2000/math/blob/f4c3fcab962de5f683fdd18c0af01553accd3eb8/research/hardy-littlewood-pooled-full-block-chowla-criterion.md), and [the fixed-log prefix-energy proof](https://github.com/eliottcassidy2000/abstract-structures/blob/fe6e26b03b625711cdd60431e5571048906e9f36/abstract-concepts/twin-chowla-root-pooled-quadratic-prefix-energy.md). The norm transfer incurs no extra factor of log y.

Fix 37/38<τ<1 and κ>0. For every large real y read only the full-octave sums
```
S(q,r;y) = sum_{y<n≤2y, n odd, n≡r mod q} λ(n)λ(n+2).
```
Allow q odd, q≤y^τ, and q|r(r+2), with both gcd(q,r), gcd(q,r+2) at most y^(1/2+κ). If the single signed-read energy Σ_{q,r}q|S(q,r;y)|² is o(y²/log⁶ y), then Dirichlet GRH implies the twin-prime Hardy–Littlewood asymptotic. This sufficient input allows neither a moving endpoint inside the octave nor a rootwise bound. The energy assumption is open.

## Transfer

Choose 37/38<θ<τ and 0<κ'<κ. Use as labels at height X only q≤X^θ and roots with both factors ≤X^(1/2+κ'). Choose α<1 close enough to 1 that ατ>θ and α(1/2+κ)>1/2+κ'. Take K with 2^K comparable to X^(1−α), for example the floor of its log₂. For every X≤t≤2X, telescoping expresses its cumulative vector as
```
C(X,t) = Σ_{1≤j≤K} [S(t/2^j)−S(X/2^j)]
          + C(X/2^K,t/2^K).
```
Every full-octave vector contains every required label, as all its heights are ≫X^α. Equip the fixed label set with the weighted Euclidean norm with weights q. The hypothesis gives ||S(y)|| = o(y/log³ y), uniformly over y in this lower range as X→∞. By the triangle inequality and geometric summation, ||Σ_j (S(t/2^j)−S(X/2^j))|| = o(X/log³ X), not just o(X/log² X).

The terminal vector has interval length O(X^α). In each progression its magnitude is at most O(X^α/q+1). With ρ(q)=2^ω(q), its squared norm is O((X^(2α)+X^(2θ)) log² X), using Σ_{q≤Q}ρ(q)/q≪log² Q. This is power smaller than X²/log⁶ X. Therefore the restricted prefix-energy criterion at the smaller parameters θ,κ' follows on integrating over t. Under Dirichlet GRH the cited criterion gives the result. In the pooled all-root variant the same argument uses energies o(y²/log⁵ y); its terminal occupancy is multiplied by ρ(q), still only polylogarithmic in the squared norm. No moving endpoints are inserted into the conjectural read in either variant.

The archive analogies are [dyadic Gaussian tournament sampling](https://github.com/eliottcassidy2000/math/blob/803fca20242a63f92008f9d0f27058326037ba00/research/dedekind-grh-polylogarithmic-tournament-sampling-gaussian-clock.md), [projecting exact conductors on one shared board](https://github.com/eliottcassidy2000/abstract-structures/blob/84f7c6ea3e78455032db05886ef80a7fff39b896/research/grh-exact-conductor-energy-unweighted-tournament-slices.md), and [bounded-rank marked period truncation](https://github.com/eliottcassidy2000/math/blob/be5f2ebda05ed5f8b13187a7442b423452b07cb7/research/nemenyi-marked-period-tensor-two-independent-prime-power-delays.md). The operative features here are geometric decay, a shared label set, and an explicitly bounded terminal remainder, not equality of the underlying theories.
