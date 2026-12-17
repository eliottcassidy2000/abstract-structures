# Affine mirror defects: a sharp sparse-report law on disjoint circuit codes

[Gauss's reflected Pascal frontier](https://github.com/eliottcassidy2000/math/blob/6fd24015add643a8cdd6d3608736c5ec65912d8e/research/gauss-gilbreath-binary-reflected-pascal-sparse-trace-frontier.md) identifies trace sparsity with the number of monomials of a complement-invariant Boolean polynomial. The balanced pattern-or-complement witnesses are affine subspaces in the index cube. The following computes their optimality against **all affine defects with at most two extra active coordinates**, and more generally whenever the constraint code is a direct sum of circuits. It does not rule out arbitrary non-affine masks or affine masks with larger, intersecting circuit spaces.

## Lift the report to a column matroid

Let the mirror defect be the indicator of Hx=b on the m-bit address cube, where H has rank d and b≠0. Delete its zero columns (inactive coordinates). Complement invariance is H·1=0, so the surviving columns sum to zero and the all-one vector lies in the kernel. The address endpoints agree since x=0 and x=1 lie off this flat. There are exactly 2^(m−d−1) mismatched mirror pairs, attaining the usual degree-d truth-table minimum.

The Pascal report on a column subset S is the parity of the number of restricted solutions H_S x_S=b. Hence that report is 1 exactly if the columns on S are independent and b lies in their span. Otherwise there are zero solutions or a positive even number. Equivalently, the cost is the number of independent supersets of all independent representations of b; such supersets belong to exactly one representation. This distinguishes what the affine codimension forces from what the report sparsity sees about the kernel.

## The sharp circuit costs

Define F(d)=2^floor((d+1)/2)+2^ceil((d+1)/2)−2. In a circuit of rank d (d+1 columns with their sum as the only relation), each nonzero b is represented by two complementary nonempty sets of sizes w,d+1−w. Every proper subset of all columns is independent. The exact report count is therefore 2^w+2^(d+1−w)−2, minimized at F(d). If this component's target is zero, instead count all proper subsets, giving 2^(d+1)−1.

For a direct sum of e rank-positive circuits their costs multiply, since both independence and spanning the target split. For fixed total rank d and e, the minimum is
`2^(e−1) F(d−e+1)`.
Indeed F(a)F(b)≥2F(a+b−1): check a=1 (equality) and a=2 using F(b+1)≤2F(b); the recurrence F(t+2)=2F(t)+2 proves the induction by steps of two. Replacing two ranks by 1 and their sum minus 1 never raises cost. Sharpness uses e−1 rank-one circuits (paired identical columns) and one balanced remaining circuit; choose a nonzero target component on each.

If there are just d+1 active coordinates, the kernel is spanned by the all-one vector and there is one circuit. If there are d+2, choose a second kernel vector of support S. The two nontrivial disjoint supports S and Sᶜ give exactly the two circuits, since the only nonzero kernel vectors are their indicators and the all-one vector. Neither can be a singleton after deletion of zero columns. Thus all affine defects on d+2 active coordinates need at least 2F(d−1) reports. In particular for a minimum-weight codimension-four flat, five active bits need ten reports, while six active bits need twelve. At codimension five these numbers are fourteen and twenty.

Checks: systematic binary matrices [I|A] with 1–3 extra nonzero columns and total column sum zero were exhaustively tested through rank 5 by literal restricted-solution counts and binary zeta transform, validating the formulas whenever the kernel is one or two circuits. A third extra column can produce overlapping circuits; the classification above makes no claim about it. As with the original Pascal collar frontiers, this is a fixed binary-strip theorem, not a theorem about the prime-2 leading wall.
