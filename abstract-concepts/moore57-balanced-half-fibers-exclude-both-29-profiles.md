# Both 29-break profiles fail for balanced half-fibers

Use the [marked-completion atlas](moore57-399-coclique-extension-and-edge-grid-397.md), [Neményi's 29-break profiles](https://github.com/eliottcassidy2000/math/blob/bf9f7c51663c0c8faa7ff72e69d99ac1a5927e7c/research/moore57-approximate-block-systems-29-broken-matchings.md), and the [fractional projector question about 602 mismatches](https://github.com/eliottcassidy2000/math/blob/0fb12b89c640b6943efae9e96bb7d28b24025dab/research/moore57-fractional-projector-marked-mixing-budget.md). For a hypothetical degree-57 Moore graph, choose arbitrary 28|28 splits in all 57 rooted leaf branches. **At least 30 unordered branch matchings must mix the two halves** even when a whole swap is free. This removes both support patterns at 29; it does not exclude arbitrary layouts or assert a count for general multicolor partitions.

Write s_i for the ±1 vector of branch i and W_i for its span. The matching P_ij maps j to i. It is clean iff P_ij s_j=±s_i. Write R_ij for the orthogonal projection of P_ij s_j onto W_i^⊥ (within the centered branch space). For each source and target branch the direct and 55 two-step matchings give every slot exactly once. Hence their matrices sum to zero on contrasts, or to the all-ones matrix in slot coordinates. On s_i their correlations with the target sign vector sum to zero. In particular, a route bank cannot have exactly one mixed route: 55 clean routes give an odd integer in the normalized correlation and one contribution strictly between −1 and 1 cannot cancel it.

## Twenty-nine affected branches: all cycles would have to be 4-cycles

In this case the broken support is 2-regular on 29 vertices, with 28 branches touching no broken matching. Fix an affected j with broken neighbors a,b. For any globally clean branch i apply the projected j,i route identity to s_i. Only the routes through a and b contribute, giving ε_a R_ja+ε_b R_jb=0 with ε_a,ε_b in {±1}. Fix a test vector y in W_j^⊥ with v_a≠0, where v_a is the adjoint of the leakage map W_a→W_j^⊥ applied to y, and define v_b similarly; these have equal norms and are nonzero. Equivalently the adjoint of the full projected j,i identity gives

    P_ia v_a + P_ib v_b = 0   for each globally clean i.

In the route bank from a to b, these are 28 transports taking v_a to −v_b. The complete route identity makes the sum of the other 28 transport values equal 28v_b. Every summand has norm ||v_b||, so equality in the triangle inequality makes every remaining transport take v_a to +v_b. Thus **every route from a to b is clean between its prescribed half-splits**, since v_a and v_b span their marked lines.

The direct seam a,b is clean, hence j is not on a broken triangle. The other broken neighbor of a must also be a broken neighbor of b: if its seam to b were clean, the two-step route through it would mix. This forces j's broken component to be a four-cycle. The total of 29 affected branches cannot be partitioned into four-cycles.

## Fifty-seven affected branches: the degree-two vertex cannot balance three leaking routes

The only other 29-edge support is a two-edge path a–j–b and 27 isolated single edges. In the route bank from a to b, every route except possibly the route through j is clean. By the odd-correlation rule it too must be clean, so P_ja s_a and P_jb s_b coincide up to sign. Their two nonzero leakage vectors R_ja,R_jb therefore coincide up to sign.

Choose i in an isolated broken pair with mate k. In the projected route equation from i to j, only the three routes via a,b,k can contribute:

    ε_a R_ja + ε_b R_jb + P_jk R_ki = 0.

The third term is nonzero because i–k is broken and k–j is clean. Thus the first two terms cannot cancel and must add to ±2 R_ja. But for any broken matching acting on a balanced ±1 vector the leakage infinity norm is exactly 1+|ρ| with ρ the normalized input/output sign correlation: the coordinate magnitudes 1+ρ and 1−ρ both occur, and |ρ|<1. Hence ||2R_ja||∞≥2 whereas ||P_jk R_ki||∞<2, contradiction.

The earlier argument already leaves only these two support profiles, so neither 29-break half-fiber is possible. This answers the 602-mismatch comparison without needing an upper bound on its individual mismatches (that case never arises). It is a conditional completion obstruction, not a disproof of the Moore graph. The graph may use 30 or more broken seams on every chosen system of halves.

## The next budget: only three affected-branch counts survive at 30

The degree inequality d(t−1)≥56 from the cited atlas leaves t∈{15,20,29,30,57} if there are at most 30 breaks. The first two also fail for half-fibers.

* **t=20**: all affected degrees are three and there are 37 clean branches. Test a broken star j with a perpendicular vector and call the magnitudes of the three resulting v_k on their marked lines a,b,c. On any clean branch the three arrive in one line and cancel with signs. Hence either the largest is the sum of the other two, or one magnitude is zero and the other two coincide. In either case (a+b+c)²≤(8/3)(a²+b²+c²). In the squared clean-boundary identity the 19 omitted unitary transports bound each pair's cross term by 19 times the product of its magnitudes. Therefore 37≤19(8/3−1)=95/3, impossible.
* **t=15**: all affected degrees are four and there are 42 clean branches. The original star Cauchy–Schwarz bound is sharp at 42=3×14. Equality requires four equal nonzero magnitudes and, for each pair of distinct broken neighbors a,b of j, all 14 omitted routes from a to b to align (equality in the operator and pair bounds). In particular each omitted route is clean between the two lines; all routes through clean branches are clean as well. Thus a,b are nonadjacent twins in the broken support for every pair of neighbors of j, as in the degree-two equality. A regular graph with this property has complete bipartite components: the neighbors of j are independent and all have the same neighbor set, and degree four forces K₄,₄ components. They cannot cover 15 vertices.

At t=29 and exactly 30 breaks, every vertex of degree two still attains equality, so its two neighbors must be nonadjacent twins. The degree sum allows one degree-four vertex or two degree-three vertices. A degree-four vertex would be adjacent to a degree-two vertex, whose other neighbor would need degree four too; impossible. Each degree-three vertex must have a degree-two neighbor, so the degree-three vertices are nonadjacent twins with three common neighbors; this gives K₂,₃. All remaining components are C₄. Therefore the **only possible 29-affected support at 30** is K₂,₃ plus six squares.

At t=57 there are always many isolated broken pairs. Any star component K₁,d with even d≥2 is impossible in their presence: any two of its leaves have only one potentially mixed route, through the center, so all their signs transported to the center agree up to sign and their leakage vectors there coincide up to sign. Test the center against a vertex of an external isolated pair. The nonzero leakage coming via its mate must cancel h copies of the common leakage vector for an integer h congruent to d mod 2. A nonzero even h has |h|≥2, impossible by the infinity-norm comparison above. This removes the K₁,₄ support and every support containing a three-vertex path component. The remaining degree inventories have precisely one nontrivial component besides isolated pairs: the five-vertex tree of degrees (3,2,1,1,1), the five-vertex path, or the triangle. These are only survivors of this support calculation, not realized marked completions. At t=30 the support must still be a disjoint union of cycles.

## Binary clean-compression obstruction eliminates the remaining 29-affected support

There is a shorter contradiction that kills **every degree-two equality star when the number of clean branches is 28**, not just the 29-edge case. Keep the notation a,b for the two broken neighbors. Choose the sign of s_b so that the direct route P_ba sends s_a to s_b. By the equality argument above, all routes from a to b through *affected* intermediate branches send s_a to s_b as well; all 28 routes through clean intermediates send it to −s_b.

In the full branch-contrast space, let w have s_a at a, −s_b at b and zero elsewhere. Put z=(M+I)w. The direct seam cancels the I term at a,b. The equal augmented routes cancel at every other affected branch: P_bi P_ia s_a=s_b is equivalent to P_ia s_a=P_ib s_b. Thus z is supported on clean branches and belongs to their marked lines. On the other hand, the exact Moore equation gives Mz=56w, so z is nonzero and its image under the clean-to-clean compression is zero. On the marked lines that compression is a 28×28 integer matrix with zero diagonal and every other entry ±1. Modulo 2 it is J+I, invertible since 28 is even and J²=0 in characteristic two. Hence the compression is invertible over Q, contradiction.

Consequently with exactly 29 affected branches every affected vertex has broken degree at least three and there must be at least **44 broken seams**. In particular the K₂,₃ plus six squares suggested by the weaker support screen cannot occur. At the total budget of 30, only the 30- and 57-affected cases remain. The same clean-compression argument also applies at an even number of clean branches to the fully tight higher-valence stars from the squared clean-boundary inequality (choose any two nonzero marked lines whose omitted transports all align). No new assumption about the graph or its symmetries is used.

## The all-affected 30-break case also fails: an irrational leakage block is too large

Here is an independent trace argument for the remaining supports with no clean branch. It needs no classification of the exceptional transitions. It only needs at least 52 branches in isolated broken pairs, and at least one other branch. At the 30-edge boundary this follows from the support screen above: the possible exceptional components have at most five vertices. The [separate one-clean-branch argument](https://github.com/eliottcassidy2000/math/blob/d7fc19efa6671572ce4fb473edbfda6ca9f26d6b/research/moore57-thirty-mixed-links-cannot-have-clean-branch.md) covers the other case.

Across two distinct isolated broken pairs, choose one branch from each. Their route bank has precisely two mixed routes, via their respective mates, and 54 clean routes. The clean correlations sum to an even integer, whereas the mixed sum has absolute value strictly smaller than two. Thus the mixed correlations cancel and the two isolated pairs have the same absolute correlation γ. This holds for all isolated pairs. As each sign vector has 56 entries and is balanced, γ=k/14 for an integer 0≤k≤13.

Normalize the sign lines, write H for the 57×57 compression of M to their span, and D for the perpendicular leakage. The exact Moore equation gives

    H² + H + DᵀD = 56I.

In particular H commutes with DᵀD. Every column of D indexed by an isolated-pair endpoint is nonzero only in its mate's perpendicular row block, which no other column touches, so that coordinate is an eigenvector of DᵀD of eigenvalue λ=1−γ². The whole λ-eigenspace is H-invariant and contains all at least 52 isolated coordinates. It has at least one more direction: H sends any isolated basis vector to a vector with nonzero exceptional coordinates (all those seams are clean with coefficient ±1). Thus its rational dimension r is at least 53.

On that eigenspace the eigenvalue polynomial of H is x²+x+λ−56. Its discriminant is (10829+k²)/49. For 0≤k≤13 its numerator is strictly between 104² and 105², so this quadratic is irreducible over Q. Because the eigenspace and H are rational, r is even and the trace there is −r/2. Thus r≥54. The rest of the 57-dimensional compression has eigenvalues at most 7 by the parent Moore spectrum, so can contribute at most 7(57−r)≤21 to the trace. This cannot cancel −r/2≤−27 since H has zero diagonal. Contradiction.

Combined with the separate one-clean-branch result, **every balanced half-fiber system must have at least 31 mixed matchings**. This strengthens the partial-construction obstruction, not existence or nonexistence of the unrestricted graph.
