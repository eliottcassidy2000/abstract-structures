# A marked Tutte decoder for affine reflected Pascal traces

The [affine matroid trace rule](https://github.com/eliottcassidy2000/math/blob/5918673ceba1d9dd3ae5014bb8ff73164291841f/research/gilbreath-reflected-pascal-affine-matroid-trace.md) says that the Pascal coefficient at S of the indicator of Hx=b is one exactly when the columns at S are independent and span the marked b. Here are two exact counting consequences, including a weighted formula that works for any number of coupled evaluation blocks.

## A one-element extension gives the full trace enumerator

Let I(A;z)=Σ z^|S| over independent subsets of the named binary columns A, and let F(A,b;z) count just those independent subsets that span b. For b≠0, append b as an extra *named* column (even if a parallel copy is already present), and form A/b by projecting A to the quotient by b. Then

    F(A,b;z) = I(A;z) − I(A/b;z)
             = I(A;z) + z I(A/b;z) − I(A+b;z).

Indeed the quotient preserves independence of a named set exactly when that set was independent and did not span b. The second identity is independent-set deletion/contraction at the appended column. For b=0 use F=I. For a nonzero original column e, there is also the positive recursion F(A,b;z)=F(A−e,b;z)+z F(A/e,b mod e;z); a zero column is simply skipped. This is not a formula from the unmarked rank list alone: the quotient has to be at the actual target. The same formulas allow selection cost per physical column by using a separate variable for each, including a separate weight on the appended column in the second identity.

## Count coupled complement blocks by their projection ranks

In the alternative block model of the cited note, let V⊂F₂^k be the actual affine space of permitted block choices. For block i of length s_i, with reference word of weight w_i, the exclusive monomials for its two options number E_i(0)=2^(s_i−w_i)−1 and E_i(1)=2^w_i−1; the full monomial is their sole shared monomial. On any set J of blocks using the shared full monomial, write C=[k]−J. For each fixed choice v on C, the coefficient of every corresponding monomial is the parity of the fiber of V above v. Therefore the exact trace weight is

    Σ_(C⊆[k]: projection_C has zero kernel on V−V)
      Σ_(v∈projection_C(V)) ∏_(i∈C) E_i(v_i).

The omitted block choices are not assigned arbitrary default values: they are summed out, and they vanish exactly when a nontrivial direction stays invisible. This gives a deterministic procedure consisting of a rank test on each block subset and one weighted affine code enumeration on each surviving subset. It recovers the product law when the choices are independent; only C=[k] then passes. For the single full-support four-block parity relation, exactly complements of zero or one removed block pass, recovering the cited explicit correction. It works equally with several overlapping parity relations.

This identifies a shared dictionary with the marked tournament readouts: forgetting a subset is safe for this parity trace only if the remaining observations separate the entire direction space. It is a theorem about affine binary defects, not about actual prime gaps.
