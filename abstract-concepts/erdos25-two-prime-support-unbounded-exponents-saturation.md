# Erdős #25 saturation for two-prime supports with unbounded exponents

The [bounded-factor-rank divisor cover](https://github.com/eliottcassidy2000/abstract-structures/blob/1e662e19b5a992825bc8df37492a36e7f9fc9895/abstract-concepts/erdos25-bounded-factor-rank-exact-saturation-divisor-cover.md) charges the number of divisors. This proof instead uses the two prime **coordinates** and extends the [squarefree semiprime graph test](https://github.com/eliottcassidy2000/math/blob/8a0f6cd864abc99bb4ed679fe5658169272e4558/05-knowledge/results/erdos25_semiprime_graph_saturation_and_relative_compression_erdos_20261211.md) to completely unbounded exponents.

**Theorem.** Suppose each modulus has at most two distinct prime factors. The activated excluded union has natural density one for every residue assignment iff there is no summable divisor cover. Moreover the cover may be required to use only prime powers and whole moduli. These are reciprocal prices, not a bound on the number of addresses. This is saturation only; the arbitrary-mass case of [Erdős #25](https://www.erdosproblems.com/25) remains open.

## Finite estimate with no dependence on exponents

First take a finite bank of two-prime moduli. For each unordered support {p,q}, discard exponent pairs dominated coordinatewise by a smaller pair; they are redundant for the centered bank and any divisor cover of the retained moduli covers them. Consequently each remaining pair with a given p-exponent has a distinct first coordinate, and its q-exponents decrease along increasing p-exponents.

Let X_p be the independent Haar valuations, with Pr(X_p≥a)=p^(-a). For each integer a≥0 define
```
L_p(a)=Σ_(q≠p) q^(-b_pq(a)),
b_pq(a)=min{ b : p^i q^b is retained with i≤a },
```
with missing coordinates contributing zero. Let a_p be the first exponent with L_p(a_p)≥1, or infinity if none. Pay for p^a_p if finite. A remaining light modulus p^a q^b has a<a_p and b<a_q. Let W be the summed reciprocal mass of the paid prime powers, and M_L that of light moduli. These purchases plus the whole light moduli give a divisor cover of cost W+M_L.

**The heavyweight bound.** Randomly split the prime coordinates into two shores. Conditioning p to be on the left, the right-neighbor weight at a_p has mean L_p(a_p)/2 and second moment at most (L_p(a_p)^2+L_p(a_p))/4. With probability bounded below it is at least 1/4. Fix a split in which left primes with that property have total paid power weight ≫W. Reveal the left valuations first. With probability ≫min(1,W), some such a_p is reached; choose the first. Its right neighbors are still independent and at least one hits its required b with probability bounded below. This produces a centered modulus hit, with probability ≫min(1,W).

**The light bound.** For each support {p,q}, let Y_pq indicate a hit of at least one light modulus on that support, requiring also X_p<a_p and X_q<a_q. Given X_p=x, the sum over q of the conditional probabilities of Y_pq is <1 (or zero if x≥a_p). Disjoint supports are independent. For the sum Y of all pair indicators, Var(Y)≤3 E Y: the diagonal contributes at most E Y, and all ordered overlaps at p contribute at most the expectation of the square of that conditional sum, bounded by the sum itself. Moreover E Y≥M_L/4. For each single support, the light moduli p^a q^b have distinct a, so count their disjoint strips X_p=a and b≤X_q<a_q. Each such strip weighs at least (1−1/p)(1−1/q)p^(-a)q^(-b), at least a quarter of the reciprocal modulus. The second-moment inequality now gives hit probability ≫min(1,M_L).

Thus the finite centered hit probability is comparable, with absolute constants, to min(1, W+M_L) as a **lower bound**; the canonical cover gives the upper bound in terms of its cost. In particular it is bounded below by a constant times min(1, the minimum permitted cover price).

## Countable bank and transfer to phases

For a globally nonsummably coverable bank, every tail after removing finitely many prime coordinates also lacks a summable cover: otherwise add those primes as covering addresses. In a tail the finite cover costs grow without bound, by diagonal compactness of incidence bits (each modulus has finitely many eligible divisors). Each such tail therefore has hit probability at least an absolute constant. The decreasing events of a hit wholly outside every finite prime set have a common positive probability, and their intersection is a prime-coordinate tail event. Its probability is one by independence. This is the extra step beyond the finite comparison, which has only a constant lower bound. Conversely any summable cover leaves positive centered survivor mass, by forbidding all primes of a finite initial cover and controlling its reciprocal tail.

Unary prime powers cause no difficulty: retain the smallest exponent for each prime. If their summed reciprocal weight diverges, those independent coordinates already saturate. If it converges, buy them in the cover and apply the two-prime result to the remaining bank.

Finally finite coordinate compression gives the smallest Haar hit union when all residues are centered at zero (conditional balls on a single p-adic coordinate can all be nested). Full centered Haar mass then forces density one in every activated phase assignment by finite prefixes. With a summable cover, the centered union has logarithmic density equal to its strictly smaller Haar mass by [Davenport–Erdős](https://www.renyi.hu/~p_erdos/1936-04.pdf), so does not have natural density one. The nonlinear light indicator is essential: counting light *moduli* in the variance calculation would double-charge overlapping levels of the same prime pair.
