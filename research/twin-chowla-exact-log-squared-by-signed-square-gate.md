# The root-summed Chowla criterion needs only little-o at log squared

The [subpower-loss criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/0ef513e771a0d011b1caef709dd1c23009ea5766/research/hardy-littlewood-marked-chowla-subpower-log-loss.md) bounded the squarefree gate by its number of choices. With smooth divisor cutoffs in the proved slack ranges, the choices have signs and can instead be paired. Under Dirichlet GRH, at the same level θ>37/38, the following estimate on the [two-short-factor named roots](https://github.com/eliottcassidy2000/abstract-structures/blob/d8b4c9a6205147b32d07a945d1a483298a3fe554/research/twin-chowla-criterion-balanced-named-root-factors.md) suffices for the full Hardy–Littlewood twin asymptotic:

    Σ_(q≤X^θ, q odd) S_q = o(X/(log X)^2),

where S_q sums the absolute maximal prefix discrepancies over the eligible roots. No subpower loss and no fixed extra log saving are needed. This is a proved implication, not the Chowla estimate.

## Smooth only inside the already removable sectors

Fix δ<κ/4, and choose a smooth cutoff of log(a)/log X which is zero below 1/2−δ and one above 1/2−δ/2, and the identical cutoff for b. Choose the product cutoff in log(ab)/log X with transition entirely between 2−θ and 39/38, with fixed slack at both ends. Multiply these three cutoffs to get W(a,b). The difference from the hard-cutoff determinant sum is negligible by the existing power-saving thin-shore and paired-product cutoff arguments. Indeed a monotone smooth cutoff is an average of its hard thresholds (layer cake): the thin estimate allows hard cuts on the individual variables, and the paired-product argument is uniform on rectangular boxes and product prefixes. Use the same log-weight partial summation. Thus replacing hard cutoffs with W assumes no new cancellation. The original cutoff D is redundant wherever W is nonzero.

For a named root of q=q_0 q_2, a squarefree gate choice e splits as e_0 e_2, with e_i²|q_i. Write u=q_0/e_0² and v=q_2/e_2². Then a=n e_0²/q_0, b=(n+2)e_2²/q_2; the sign λ(uv)=λ(q) is independent of e. The exact coefficient of λ(n)λ(n+2) in this root, before the common sign λ(q), is

    K(n;q_0,q_2)=Σ_(e_i squarefree, e_i²|q_i) μ(e_0)μ(e_2)
          log²(q/(e_0e_2)²) W(n e_0²/q_0,(n+2)e_2²/q_2).

We may sum **all** gate choices in this coefficient on the retained root bank. To see this, first truncate e_0e_2≤log^K X using the established square-divisor tail, which also works with weights bounded by one. For truncated choices supported by W, both q_i≤X^(1/2+κ) and q≤X^θ by fixed slack. Extending to all choices on this bank costs the same tail bound again. All congruences hold exactly, even at nonreduced roots.

## Pair one small squared-prime choice

Norm the coefficient by its sup plus total variation in n on [X,2X]. For squarefree q the norm is O(log² X). For q with m=ω₂(q)≥1 and a squared prime p|q, pair the terms of K differing only by insertion of p into the appropriate e_i. There are 2^(m−1) pairs, with opposite signs. In logarithmic coordinates log(e_i)/log X, the smooth log²-weighted cutoff has a first derivative O(log² X), and its n derivative after that differentiation is O(log² X/X), with constants depending on the fixed cutoffs. This follows directly from the chain rule; all normalized log inputs lie in fixed compact ranges for q≤X^θ and e_i²|q_i. The insertion changes that coordinate by log p/log X. Thus the norm of K is O(2^m log X log p). The unconditional crude bound is O(2^m log² X).

There are now three cases besides squarefree q:

1. If there is no squared prime ≤log^10 X, charge the crude bound using S_q≪X R(q)/q, R(q)=2^ω(q). An Euler-product union bound gives Σ_(q containing some p² for p>log^10 X) 2^m R(q)/q ≪ log² X · Σ_(p>log^10 X) 1/p² ≪log^−8 X. This part is o(X).
2. If m≥ceil(3 log log X/log log log X), use the crude norm and the [distinct-prime occupancy tail](https://github.com/eliottcassidy2000/abstract-structures/blob/0ef513e771a0d011b1caef709dd1c23009ea5766/research/hardy-littlewood-marked-chowla-subpower-log-loss.md). The log⁴ X pre-factor is beaten by exp(−(6+o(1))log log X). This part is o(X).
3. Otherwise a small squared prime can be paired and 2^m=log^o(1) X. Hence the paired norm is O(log^(1+o(1)) X), in particular O(log² X) uniformly on this range.

Partial summation in each marked root now costs O(log² X) times the hypothesized total S_q on the squarefree and paired good banks, and the two discarded banks cost o(X). This proves the exact logarithmic target. The key cancellation is not cancellation across distinct roots: it is between signed choices of the same prime-square gate *within one root*. Choosing either sign without its companion would restore the old multiplicity loss.
