# The sixth-order pair statistic in recursive extinction trees

Work in the abstract abelian 2-group recursive shortest-listing model of [Shannon's exact defect recurrence](https://github.com/eliottcassidy2000/math/blob/ffec3ae44ad7834b23554db2062ca0d5b50ff3d6/research/shannon-shortest-extinction-tree-defect-polynomial.md), with fixed quotient Q of order q≥4 and torsion size h tending to infinity. Let C and E be the normalized order-four defect polynomials for C4 and C2² respectively. Write B4=(3z^4+z^3)/4. Then E/C=1+2B4/h³+O(h⁻⁴).

At each quotient node of order at least eight, choose an index-two subgroup K with weight proportional to R(K)², and give **both** children type K. Thereafter let their choices be independent, conditional on K. At order four, stop. Write L=q/4 for the number of terminal nodes and X for the number of elementary terminals. This is a small finite branching process on the quotient alone. Each leaf has the same probability p of being elementary, namely the random-chain terminal probability. The first-order signal in X gives the cubic fingerprint. The next new statistic is a positive terminal correlation.

In absolute coefficient norm,
```
Z_Q(h;z) = E_tree[C^(L-X) E^X] + O_Q(h^-7).
```
The reason: above order four, the direct non-torsion term in the exact recursion is O_Q(h^(1-q')) with q'≥8. Normalized polynomials have uniformly bounded norm for fixed q', and finite induction through the branching average of products preserves the O_Q(h^-7) error. Conditional independence is precisely what gives the square for a fixed child type. It does not give independent terminal types.

Subtract the benchmark with the same one-leaf marginal and independent terminals:
```
Z_Q - [(1-p)C+pE]^L
 = 4 B4² h^-6 sum_{i<j} Cov(1_{i elementary},1_{j elementary})
   + O_Q(h^-7).
```
Indeed, put d=E/C−1 and expand C^L E_tree[(1+d)^X] through d² in the power-series coefficient norm (division is legitimate for large h since C=1+O(h^-1)). The linear terms agree exactly, and the quadratic difference is E binom(X,2)−binom(L,2)p². Here C^L=1+O_Q(h^-1) and d²=4B4²h^-6+O(h^-7). Thus this removes not only the cubic marginal effect but all its higher corrections up through the comparison order.

**The coefficient is strictly positive for every noncyclic, nonelementary Q.** Given the type K chosen at their lowest common ancestor, the two leaf indicators have conditionally independent outcomes and the same conditional expectation p(K). Their covariance is Var(p(K))≥0. For strictness, every mixed Q has a subgroup C4×C2 (take an order-four element and an involution outside its span using the finite abelian 2-group decomposition). It is reached via index-two steps with positive probability. Choose a sibling pair. Its parent type is C4×C2 with positive probability, and then its shared order-four type is sometimes cyclic and sometimes elementary with positive probability. Consequently that pair has positive covariance. For cyclic or elementary Q all indicators are deterministic, so there is no correlation term.

At q=8 in type C4×C2, R(C4)=2, R(C2²)=6; thus p=36/(36+4+4)=9/11. Here X is either zero or two. The difference from independent terminal mixing is exactly (72/121)B4²/h⁶+O(h⁻⁷). This is identifiability beyond single-terminal statistics; it does not assert that the full group type is recovered from one coefficient, nor a result about uniformly sampled unrestricted shortest words or actual prime gaps.

## Independent archive lenses

[Hadamard's oriented minor sidecar](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/hadamard-multitoggle-oriented-minor-sidecar-20260815.md) motivates subtracting the independent model to isolate a genuine pair interaction. [The quartic conductor's retained triple](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/jc2-exceptional-quartic-seminormalization-conductor-fibre-quartic_niche-20260903.md) offers another example of a shared fiber retaining information after a marginal count. [The round-tournament necklace restriction](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/lrc-is-a-round-tournament-necklace-s523.md) reminds us that structured samples need not have the unrestricted law. The [public Principia frontier](https://github.com/PrincipiaMathOrg/collatz/blob/main/agent-code/collatz-frontier/most_promising_approaches.md) similarly keeps a common terminal mark in its lifted corner packets; no quantitative transfer is claimed.
