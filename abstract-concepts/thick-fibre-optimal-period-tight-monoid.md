# The least rounding period on a thick-fibre ray

Extends [the exact finite profile and rational-ray periodicity theorem](https://github.com/eliottcassidy2000/math/commit/70a82b13068978bd26541eea1c25023fb2e24ba6). Fix a positive integral shore ray (b,c)=(un,vn) and let F(n) be its exact maximum score, with rational LP slope λ and at least one tight finite block. Then the **least eventual period** of λn−F(n) is exactly

    g = gcd{ n≥1 : F(n)=λn }.

No positive-loss value is needed to determine it.

Proof: gluing corresponding named centers makes F superadditive. Thus T={0}∪{n≥1:F(n)=λn} is an additive monoid, and adding any t in T cannot increase the deficit. The deficit is nonnegative and takes values in a fixed discrete lattice. On each progression of step t it eventually stabilizes, making t an eventual period. A finite subset of T has gcd g, so g is an eventual period too (combine eventual periods by the Euclidean algorithm on a sufficiently far tail).

For minimality, T contains every sufficiently large multiple of g: scale the finite gcd-generating subset by g and use the numerical semigroup property. For completeness, reducing modulo one positive generator m of this scaled set gives all residue classes, because the finite additive monoid of residues is a subgroup and the gcd is 1. Select one attainable representative per residue; adding copies of m gives all large integers. Since every tight level is divisible by g by definition, the zero set of the eventual loss is exactly the zero class modulo g. Every eventual period must preserve that zero class, so it must be a multiple of g.

The exact finite profile conditions make T Presburger-definable: if λ=a/b in lowest terms, add the linear equality b F=a n to the attainable-score system, using a fresh variable for the attained score. No maximization condition is needed because the LP already bounds the score above. Periodic elimination on this tight-only set, or integer semigroup computation from it, determines g. Computing a single convenient tight block may overestimate the least period; differences of enough tight block sizes recover it. This is limited to the fixed rational ray and its gluing operation, not the shared-fibre allocation of unrestricted Erdős #600.
