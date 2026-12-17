# Exact integral corridor for a balanced three-strand comparison extended to many strands

The [two-route Hurwitz example](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/research/braided-glyph-vs-copy-tensor-marked-integral-hexagon.md) shows that rational endpoints can agree while one route leaves the integral lattice. A balanced two-type bank gives an exact criterion for whether *any* ordering stays integral.

Over Z_p, move a marked invertible matrix A ∈ GL₂(Z_p) across a list of commuting diagonal matrices by adjacent Hurwitz moves (A,B) → (B,B⁻¹AB). The diagonals can be put in any order by swapping adjacent ones, with no effect on their entries. Let the two types have exponent differences a and −b, a,b>0, where the difference is the first minus the second diagonal exponent. For example take diag(p^a,1) and diag(1,p^b). Write g=gcd(a,b). Use b/g copies of the first type and a/g of the second, so the final accumulated exponent difference is zero. The rational endpoint of the transported A is the same in every order. We consider schedules that move A past each diagonal once, not unrestricted braid words.

Assume the off-diagonal entries of A are nonzero and put u=v_p(A₁₂), v=v_p(A₂₁). At a stage with accumulated difference d, its off-diagonal valuations are u−d and v+d. Thus the true named corridor is −v ≤ d ≤ u. There is an ordering with all intermediate matrices integral **if and only if**
```
floor(u/g) + floor(v/g) + 1 ≥ (a+b)/g.
```
More generally the minimum maximum denominator exponent across the route is the least integer t≥0 with
```
floor((u+t)/g) + floor((v+t)/g) + 1 ≥ (a+b)/g.
```
Here t means that multiplying each transported matrix by p^t clears all denominators; it is not an assertion that those scaled matrices are unimodular.

**Necessity.** Both allowed steps are congruent to a modulo a+b. The first (a+b)/g partial sums, including zero and not counting the repeated endpoint, are therefore in distinct residue classes, all multiples of g. The corridor (or its t-enlargement) must contain that many multiples of g.

**Sufficiency.** Pick (a+b)/g consecutive multiples of g in the allowed interval containing 0. Advance by a modulo a+b using exactly this set as representatives. Every actual step is +a or −b. The rotation returns to 0 after (a+b)/g steps and visits each representative once. Zero total change then forces exactly b/g positive steps and a/g negative steps. The route is a finite rotation on a marked register, not a test on the final product alone.

For instance take p=3 and A=[[1,1],[1,2]], with a=3,b=2. Every full route returns A, but one needs t≥2 because the zero-budget corridor has only one allowed multiple of g. The route of partial sums 0,−2,1,−1,2,0 attains t=2. This makes the prior [marked common-index gluing rule](https://github.com/eliottcassidy2000/abstract-structures/blob/f222fa7f2f5dea1f2421b9ea495b7de2e7944a41/research/braided-glyph-shared-index-tensor-holonomy-and-precision.md) quantitative: one extra running exponent is enough in this two-type model, but final holonomy and an anonymous copy tensor retain none of that budget. No global height or shtuka claim follows.
