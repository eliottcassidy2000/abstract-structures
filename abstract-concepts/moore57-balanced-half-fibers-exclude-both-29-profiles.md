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
