# A named BSD jet source can lengthen or shorten the ambient clock

**Exact ordinary local model, not a transfer or a BSD proof.** In [the rank manuscript, Chapter 15](https://github.com/openai/math/blob/82134501e62799757b9ca899d24403885c3dd1bf/preprints/The-rank-conjecture-of-Birch-and-Swinnerton-Dyer-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L61310-L61355), the ordinary comparison passes through a named common kernel and reduced embeddings. A clock on a full jet lattice does not automatically survive restriction. This refines [the ambient least-period calculation](https://github.com/eliottcassidy2000/math/blob/b5e4b316f2f24f6fbbf263f3b88ccbe9b1e4f72d/research/nemenyi-bsd-ordinary-jet-sharp-smith-period.md).

Set R=Z_p[g]/(g^t), t≥2, a≥1, A=1+g/p^a and H=max_{1≤i<t}(ai+v_p(i)). Work over Q_p initially. The slope-normalized named image at exponent m is A^m K for a full lattice K. A positive period N is equivalent to A^N K=K; by determinant 1, inclusion is sufficient. The integer return times form a subgroup.

**Sharp universal bound:** If p^b R⊆K⊆R, then the least period divides p^(H+b). Equality occurs by restricting only coefficient i* modulo p^b, where i* maximizes ai+v_p(i). In fact, for N=p^r≥t−1, v_p(binomial(N,i))=r−v_p(i): the product formula gives v_p(N−j)=v_p(j) for 1≤j<i. Hence A^(p^(H+b))−1 has coefficients divisible by p^b. At N=p^(H+b−1), applying to 1 has coefficient i* of valuation b−1, which fails the named condition. Both powers meet N≥t−1 because H≥t−1 and 2^(t−2)≥t−1. This works also at b=0 with K=R.

**Exact staircase:** For K with basis p^h_j g^j and h_0≤...≤h_(t−1), the least period is p^L, where
```
L = max_{i>=1, j>=0, i+j<t} (ai + v_p(i) + h_(i+j) - h_j).
```
For N=p^r≥t−1, the coefficient in row j+i after moving to the lattice basis has valuation r−v_p(i)−ai−h_(i+j)+h_j. Thus r=L succeeds, and r=L−1 fails. Here L≥H, so both powers lie in the valid range. The general nonmonotone profile can instead be checked directly with the same binomial matrix, including zero coefficients when i>N.

**Small falsifier:** At p=5, a=1, t=3, the ambient clock is 25. The lattices named by (1,0,0) and (0,0,1) both have Smith exponents (0,0,1), but their clocks are 5 and 125, respectively. For the first, exponent 5 yields the integral matrix in its lattice basis, while exponent 1 sends g to g+g²/5 and fails. For the second use the staircase formula. Direct binomial checks covered 19,215 nondecreasing profiles (p=2,3,5,7,11; a=1..3; t=2..8; heights 0..4).

**What to test in the manuscript:** If K is a g-stable ideal of the full ordinary packet, the ambient unit and its inverse are polynomials in g over Z_p, hence the ambient clock does work. More generally test (A^(p^H)−1)K⊆K in the actual common-source basis, before applying any reduced embedding. No claim is made that the Chapter 15 common source admits this scalar presentation.

## Three older mechanisms and the specific links

- [Two-port return induction](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/two_port_return_induction_20261103/INCOMING.md) distinguishes a formal row-lattice predecessor from a physical positive source. Here the exact replacement for the formal return is testing the unit on the actual named rows of K rather than on R alone.
- [Zeckendorf prefix selection](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PREFIX_SELECTION.md) keeps a named branch rather than its capacity alone (the archive's p-adic address chart sees the first divergence). Here the telescoping interval charge h_(j+i)−h_j retains which cut a jump crosses, not just the histogram of heights.
- [Golden budget's projective return](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/gold_budget_golden_golay_20261019.md) conjugates one step to −β but two steps to β², before asking whether a comparison can realize those budgets. Here the normalization p^(−am) removes the linear slope just as a coordinate change exposes the clock; realizing a return still requires preserving the source.
