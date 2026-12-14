# Erdős #25: fractional covers by realized gcd cores

The [semiprime heavy-star proof](https://github.com/eliottcassidy2000/math/blob/a7704a6cc9aaecb8a129079fefecde912713ca9c/research/erdos25_squarefree_semiprime_marked_graph_density_20261214.md) and the [prior bounded-prime-rank argument](https://erdosproblems.ai/wiki/research/erdos_25/bounded_prime_rank) use the actual protected congruences, not rectangle marginal approximation. Bounded prime rank and even [bounded numbers of exponent-one factors](https://erdosproblems.ai/wiki/problems/integer_sequences/E0025/claims/2026_10_19_plasma_ai) are already recorded. The different condition below is on the **realized common divisor classes**, and can allow arbitrarily many exponent-one factors. Fractional core covers are an alternative mechanism and give a numerical certificate.

## The criterion

A rule C_i=[a_i]_(m_i) activates at T_i≥m_i. For each compatible pair of rules, including a rule with itself, take its common gcd class [a_i]_d with d=gcd(m_i,m_j)>1. Compatibility means their residue conditions have a common solution. Call these classes the *realized cores*. Record **all** realized cores containing C_i, including those arising from pairs not involving i. Suppose a fixed integer B bounds the number of cores containing any one rule. Then the activated union has natural density equal to its unactivated Haar mass μ; it is approximable from inside by finite activated unions in upper natural density. Hence logarithmic density also exists, including in every periodic chart. This is a restricted criterion for Erdős #25, not a full solution.

If μ<1 and there is no modulus-one rule, there is a countable fractional assignment z_S≥0 to the cores with
```
Σ_(S contains C_i) z_S ≥ 1 for every i,       Σ_S z_S μ(S) ≤ B μ/(1−μ).
```

## Proof: the dual second moment gives a protected screen

For a finite rule subfamily solve the fractional covering LP using the underlying board's cores that contain at least one selected rule. There are finitely many by hypothesis. Its dual puts y_i≥0 on rules, subject to Σ_(i:C_i⊆S) y_i≤μ(S) for each core. Let M=Σ y_i and Z=Σ [y_i/μ(C_i)]1_(C_i) on profinite Haar space. Then E Z=M. For a compatible pair, its contribution to E Z² is y_i y_j gcd(m_i,m_j); for an incompatible pair it is zero. Coprime pairs contribute at most M² altogether. Every compatible noncoprime pair (including the diagonal) has its gcd face among the cores, so
```
E Z² ≤ M² + Σ_S (Σ_(i:C_i⊆S)y_i)²/μ(S)
     ≤ M² + Σ_S Σ_(i:C_i⊆S)y_i
     ≤ M²+B M.
```
There is harmless overcounting when multiple cores contain both rules. Since Z vanishes off a set of measure μ, Cauchy–Schwarz gives M≤B μ/(1−μ), and finite LP duality proves the budget. Clamp each primal coefficient at 1, which preserves feasibility. Compactness on the countably many core coordinates, with finite constraints on each i and finite partial cost bounds, yields the same budget for the full board.

## Proof: induction on core incidence, not modulus rank

If μ=1, finite periodic approximants prove the density and approximation immediately. A modulus-one rule is also immediate, as is the empty board. Otherwise retain a finite set of cores with omitted total price below ε. Every hit not already in one of the retained core subboards (the union of rules *contained* in that core) has a witnessing rule none of whose cores were retained. That witness has total omitted price coefficient at least one. Its hit is at n≥m_i≥d for each witnessing core [r]_d. Each protected core contributes at most X/d hits through X: the j-th hit on or after d is at least jd. So the total omitted price bounds the normalized actual error by ε, at every cutoff. The same estimate bounds the Haar error.

Within a retained core S=[r]_d, use n=r+dt with 0≤r<d. For each rule contained in it, m_i=dm'_i; the quotient residue is well-defined, and n≥T_i≥m_i implies t≥m'_i. Distinct moduli stay distinct. Each nontrivial realized quotient core lifts to an original realized core strictly inside S: the compatible gcd of two quotient moduli d' lifts to original modulus dd'. Thus the quotient has at most B−1 global cores containing any rule, because all of its lifted cores are original ones, and S itself contained each rule and is no longer counted. By induction each retained subboard in its quotient is approximable from inside in natural density. The affine embedding back into the chart multiplies densities by 1/d. Finite unions preserve approximation by the union bound on omitted actual hits. Finally let ε→0. Chart and logarithmic versions follow by restriction and partial summation.

## A genuinely unbounded-factor example

Partition some primes into finite disjoint nonempty core blocks Q_j of increasing size and disjoint infinite private banks P_j, each with divergent reciprocal sum. Such banks can be allocated by taking finite blocks with reciprocal sum at least one for each bank infinitely often in a diagonal schedule, setting aside core primes each round. Let d_j=∏_(p∈Q_j)p and use all moduli d_j p, p∈P_j, with the same fixed residue mod d_j for the j-th bank and arbitrary residues mod p. Across banks gcd is one; within a bank a pair of distinct rules has gcd exactly d_j, and the remaining realized cores are the rules themselves. Thus B=2. Every fixed bound on the number of exponent-one primes misses infinitely many banks, each with divergent reciprocal moduli. The example illustrates the changed hypothesis; its density can also be obtained by treating its stars separately. In general overlapping nonlaminar cores need not have that star form.

## Three archive parallels

- [Deep augmentation Parseval energy](https://github.com/eliottcassidy2000/math/blob/00b7fb1765752771a6ff19801a6a606005f2c884/01-canon/theorems/THM-2572-deep-augmentation-parseval-energy-and-nonlinear-holotopy-obstruction.md) shows why squaring before forgetting a color recovers information erased by a linear total. Here the second moment uses actual gcd compatibility before aggregating dual weights.
- [Collatz mod-six row typing](https://github.com/eliottcassidy2000/math/blob/b2c49e0d15f8773fbde845c9ca4c843fc91bcd10/05-knowledge/results/collatz_mod6_20260917_synthesis.md) keeps different branch restrictions distinct even when a coarse residue count matches. Here only a quotient inside a named gcd class preserves activation and lowers the incidence budget.
- [Pythagorean coding of Mills siblings](https://github.com/eliottcassidy2000/math/blob/6df313bd4c2dc38feb46423b72ca9a1368d2ef74/05-knowledge/results/chanpak_collatz_pythagorean_mills_20261128/README.md) distinguishes a preserved physical sibling move from a cubic parent jump. Here dividing by a retained common core preserves the rule, unlike replacing arbitrary overlapping cylinders by independent marginals.

## Truncate the kernel before buying gcd marks

A complementary [conditional second-moment theorem](https://github.com/eliottcassidy2000/math/commit/4b7c8d7fdbcb36be707fb24e6a3d2dc465fea1ad) uses a cheap baseline D for all small gcds and charged weights 1−D/d for large ones. Absorbing the baseline into the Cauchy–Schwarz inequality gives class cost (1+2B_D)β/(1−Dβ) whenever Dβ<1. This is a transfer estimate, not a core-screen construction. Projective-plane congruence boards demonstrate unbounded improvement of the coefficient.
