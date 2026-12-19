# Rigidity of the hidden sum atom at every central arity

This extends [Paley's simplex-tail rigidity](https://github.com/eliottcassidy2000/math/blob/387ea6e9a8a80db89b7a2518cc0231b7d2830ec9/research/sum-filtration-extremizer-rigidity-simplex-tails.md) using a higher-moment certificate in place of the simplex variance. Let V_1,…,V_r have independent uniform proper marginals on [0,1), with r≥3. Write S for their sum and T_i=S−V_i. Call c central when c=r/2 for even r, and (r−1)/2≤c≤(r+1)/2 for odd r.

**Theorem.** At every central c, the unique joint law maximizing P(S=c) is the modular coupling: take V_1,…,V_(r−1) independent uniform and V_r=(c−T_r) mod 1. If the atom misses the optimum by ε, this law is within O_r(√ε) in Wasserstein distance for the product circle metric. This latter statement uses each coordinate on R/Z; it is not a claim about total variation.

**Proof.** Let E={S=c} and B_i={c−1<T_i≤c}. Then E⊂B_i up to null sets. Every B_i has the same fixed probability, and the modular coupling attains it since it has only sums congruent to c modulo 1. Its proper marginals are independent: after discarding a coordinate other than V_r, the discarded independent uniform is still available to make V_r a uniform translate, independent of all retained coordinates.

At equality every B_i=E almost surely. Outside E the T_i must all be ≤c−1 or all >c, since their pairwise differences have absolute value strictly below one. Denote the common lower and upper events by L and U. For any monomial in the coordinates of total degree at most r−1, choose a coordinate i not present. Its integral over L is then determined by the law of the proper tuple together with T_i≤c−1. The same works for U. These integrals therefore agree with those under the modular law.

For c>1 put h=ceil(c−1). Under the modular law on L, the only sums are c−1,…,c−h, ignoring zero-probability endpoints. The polynomial
```
P_-(s) = prod_(j=1..h) (s−(c−j))²
```
is nonnegative and has degree 2h≤r−1 at a central threshold. Its integral over L is zero for the modular law, hence zero for any maximizer. Thus the original S also belongs to this finite root list on L. At c=1 the lower event is null. Reflect all coordinates to get the upper certificate at threshold r−c. Together with E, all sums are congruent to c; the last coordinate is then fixed by the first r−1. This proves uniqueness.

For stability, discard the bad set union_i(B_i\E), of probability at most rε. On its complement the same lower and upper descriptions apply. Each monomial integral on the common lower event differs from the corresponding proper-marginal integral by at most rε because the two events differ only in the bad set; analogously for the upper. The fixed polynomial coefficient norms are bounded in terms of r. Thus both squared-polynomial expectations are O_r(ε). Each certificate dominates a constant times squared distance to its roots: away from a nearest root, every other factor has magnitude at least 1/2, since the roots are spaced one apart. Off the tails and E, squared circle distance is bounded by 1/4 and the mass is O_r(ε). It follows that E[d_(R/Z)(S,c)^2]=O_r(ε). Couple to the modular law by leaving the first r−1 coordinates in place and replacing the last by (c−T_r) mod 1. Its circle transport cost is exactly d_(R/Z)(S,c); Cauchy–Schwarz proves the claim.

## Archive translations

* [Three-site Smith clock](https://github.com/eliottcassidy2000/abstract-structures/blob/85b6eec2df52d37fd627ad846735c7f2d649f3ee/research/moonshine-three-site-four-read-exact-smith.md): choose sufficiently high moments to expose a hidden register; here the degree ceiling is r−1.
* [Named-page covariance](https://github.com/eliottcassidy2000/abstract-structures/blob/865cf0ac54beabf543647d90b039953402775f67/research/moonshine-named-page-covariance-exact-alternating-components.md): separate a common surviving event from mismatched configurations; here the near-optimal bad mass is at most rε.
* [Arbitrary-arity circuit obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/67dd1b775e1f9610918660d368e60d85c8e8ad4e/research/cauchy-filtration-circuit-arbitrary-arity-associator.md): proper reads can miss the top relation of finite flags. The measure-algebra uniqueness here needs the extra information of a maximized atom, not simply higher precision on the same marginals.

This is scalar rank extremizer rigidity, not a cross-prime descent assertion.
