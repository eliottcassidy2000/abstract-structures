# The eventual 6/7 tail of π: a sharp moment test and two no-go transfers

**Status: the π question remains open here.** These are exact targets and counterexamples to tempting proof transfers, not evidence that π itself has a restricted tail.

## What the two supplied preprints actually control

- Sayed Barez, [Mahler's classification in the algebraic closure of the field of E-values](https://hexagonmath.org/2612.05855v1), v1, Theorems 1–2. The paper constructs simultaneous small linear forms by Padé approximation in a stable subspace, then uses the exterior product for its intersection with the polynomial multiple space. The stated consequence is a Mahler S-number bound for transcendental numbers algebraic over the broad E-value field, with a separate polynomial value bound for tuples. Neither a proof that π belongs to that field nor an exclusion of a two-symbol decimal language is supplied. Even granting membership and the claimed estimates, the language obstruction below shows these invariants are not enough on their own.
- Sayed Barez, [The digits of e and finite automata](https://hexagonmath.org/pdf/2612.05926v1), v1, especially Lemma 2, Proposition 3, §5 and the appendix. The proposed repetition argument builds a real box estimate for rational exponential scalings using weighted Padé approximants. A bounded window of separated heights at the finite places plus a product-theorem argument excludes the repetitions that low factor complexity would force for e^ρ, ρ rational and nonzero. It does not extend automatically to π. Moreover, avoiding all digits except 6 and 7 does not imply low factor complexity or an automatic digit sequence: the binary coding may realize all 2^k blocks at every length. Both texts are preprints, and these scope comparisons do not require endorsing their proof claims.

## A sharp deterministic moment witness

For x real put r_n={10^n x} and u_n=r_n−13/18. Let d_(n+1)=floor(10 r_n). Then
```
10 u_n − u_(n+1) = d_(n+1) − 13/2.
```
If the next digit is 6 or 7, its square is exactly 1/4. If the digit is different, the square lies between 9/4 and 169/4. For a length-L window starting at n let V=Σ u_j², δ=u_(n+L)²−u_n², and A=Σ(d_(j+1)−13/2)², all sums over n≤j<n+L. Expanding squares gives the exact identities
```
10 Σ(u_j+u_(j+1))² = 121 V + 11δ − A,
10 Σ(u_j−u_(j+1))² = A − 81 V − 9δ.
```
When every digit there is 6 or 7, A=L/4, so (L/4−11δ)/121 ≤ V ≤ (L/4−9δ)/81. In particular, for an eventual 6/7 tail, every late limiting window second moment lies in [1/484, 1/324]. The endpoints are attained by the alternating tail .6767… and either constant tail. These are sharp for the restricted language, not probabilistic assumptions. The two identities are Pythagorean sum/difference charges of successive *physical fractional parts*, not of unrelated digits.

There is also an unconditional finite-window lower bound on the number e of exceptional digits. Since A≤L/4+42e,
```
e ≥ (81 V+9δ−L/4)/42.
```
Thus a bound limsup_N N^(-1) Σ_(0≤j<N) ({10^j π}−13/18)^2 > 1/324 would prove **positive upper density** of exceptions, much weaker than normality as an input. Alternatively a liminf of the same moments below 1/484 rules out eventual restriction. Euler's exact gap test for late tail differences and the second identity above are complementary: his test excludes a single lag in a forbidden interval, while the moment test pools the signed nearest-neighbor lags through their actual physical fractional parts. The arithmetic step still missing is any π-specific proof of one of these strict inequalities. A simpler spectral target is a nonnegative limsup of the averages of sin(2π·10^j π): the restricted tail would keep every term ≤−√3/2. This is a one-frequency estimate, not a demand for full equidistribution.

## Why a Mahler or subword-complexity bound cannot settle this by itself

Let K be the Cantor set of all .d_1d_2… with every digit 6 or 7, and take the fair independent digit measure μ with dimension s=log(2)/log(10). Equal contraction and disjoint branches give O(r^(−s)) intervals of length r covering K and a bound O(r^s) for the μ-mass of any length-r interval. It is a friendly measure by Kleinbock–Lindenstrauss–Weiss, [Theorem 2.3 and Proposition 7.10](https://people.brandeis.edu/~kleinboc/Pub/friendlyjournal.pdf#page=32). Thus μ-a.e. x in K is transcendental with **w_j(x)=j simultaneously at every degree**. This attains the basic Dirichlet lower bound, rather than merely obeying some finite S-type bound.

Independently, for each fixed denominator q only O(q^s) gridpoints p/q are within distance 1/q of K (use the 1/q cover and grid separation). For η>0 the total μ-mass of the q^(-1−η)-approximation events at this q is therefore O(q^(−ηs)). For denominators supported on any fixed finite prime set S this is summable by the Euler product. Borel–Cantelli, followed by a countable intersection over S and rational η, shows that μ-almost every x in K obeys the exponent-one lower approximation bound for **every** fixed smooth-denominator alphabet and η>0. In particular it obeys it in every base. This directly shows that even treating the results of [Yu's exponent-one preprint](https://arxiv.org/abs/2612.06532) as hypotheses does not force an escape from K.

Finally, disjoint independent k-blocks almost surely realize all 2^k words, for each k, giving p_10(k)=2^k simultaneously for all k. The same x can therefore satisfy the strongest generic Mahler exponent conclusion, all the smooth-denominator bounds, and exponential factor complexity while using only the two digits. The metric construction is a boundary for proof methods, not an assertion about the arithmetic identity of π. To get a proof, a new estimate must single out π or control the named two-digit language, not just rule out too much rational approximation or too little complexity.

## Archive routes

- [Decimal Cantor plane flip geometry](../concepts/marked-binary-matrix-halves/decimal-cantor-plane-flip-geometry.md) is the atlas input: a digit flip preserves its coordinate and time. Its local two-coloring does not impose a global obstruction on the π orbit; the moment test keeps two adjacent time coordinates.
- [July's seven-clock circle partition](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8) motivates testing a fixed signed arc rather than demanding all arcs have the right frequencies.
- [Primitive reciprocal Pythagorean faces](https://github.com/eliottcassidy2000/math/commit/ff0b31074061d4e0ed2e75d5ff16009ae6a36ff2) retain the actual signed projections; the sum/difference identities similarly keep two names and a boundary term, so their sharp constants survive a shift.
- [Entropy occupancy in translated height intervals](https://github.com/eliottcassidy2000/math/commit/f424d5cdf976e4ae06a9d949f4a7812c0aaeab7d) suggests pricing intervals by actual occupied cells. The smooth-denominator proof counts only the gridpoints meeting the Cantor cover, not all q numerators.
