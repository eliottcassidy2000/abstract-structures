# Erdős #25: exact saturation at bounded factor rank

Use the [semiprime graph saturation theorem](https://github.com/eliottcassidy2000/math/blob/8a0f6cd864abc99bb4ed679fe5658169272e4558/05-knowledge/results/erdos25_semiprime_graph_saturation_and_relative_compression_erdos_20261211.md), the [virtual envelope distinction](erdos25-virtual-envelope-and-dense-thin-boundary.md), and the [original problem](https://www.erdosproblems.com/25). This extends the semiprime density-one test to arbitrary fixed factor rank, with **composite divisor covers** replacing graph vertex covers. It does not assert existence of logarithmic density at intermediate Haar masses.

**Theorem.** Let all distinct moduli m≥2 in a board have at most R prime factors **counted with multiplicity**, for some fixed R. The activated excluded union has natural density 1 **for every residue assignment** iff there is no bank of divisors d≥2, with Σ1/d finite, such that every modulus m is divisible by at least one bank member. For squarefree moduli of rank R, this is a finite-price cover of the prime hyperedges by nonempty faces. For a semiprime the permitted faces are its vertices and the whole edge; for triples, a shared prime pair can be indispensable.

## Finite weighted bound

For a finite modulus bank, define τ to be the minimum sum of 1/d over its nontrivial divisor covers. Write K=2^R−1, an upper bound on the number of nontrivial divisors of one modulus. Then in the all-zero Haar model
```
τ / (τ + K²)  ≤  P(some m divides z)  ≤  min(1,τ).
```
For τ=0 interpret the lower bound as zero. The upper bound uses the divisor cover. For the lower bound relax the cover to a fractional cover of cost τ*. Each constraint has at most K terms, so selecting all variables at least 1/K rounds at cost ≤Kτ*. The dual packs x_m≥0 with Σ_(m:d|m) x_m≤1/d for each d≥2, and Σx_m=τ*. Lift it to the random weighted hit count X=Σ_m m x_m·1[m|z]. Then E X=τ*, while the second moment is
```
E X² = Σ_(m,n) x_m x_n gcd(m,n).
```
The factor gcd is at most one plus the sum of its nontrivial divisors (just the gcd term suffices when it exceeds one). For each fixed m, summing each d|m of those terms over n costs ≤d·(1/d)=1 by the packing constraint. Thus E X²≤(τ*)²+Kτ*. The second-moment inequality yields the displayed comparison, including the integrality factor. This charges joint overlap on the shared divisor instead of requiring disjoint supports or bounded individual degrees.

## Exhaustion and arbitrary residues

If no summable cover exists, the finite-prefix values τ are unbounded. Otherwise take finite-prefix covers of uniformly bounded cost, extend them by zeros on the countable divisor address bank, and take a coordinatewise convergent subsequence. Each fixed modulus has only finitely many covering addresses, so it is still covered in the limit; finite partial costs give a summable cover. The contradiction proves unboundedness. The finite lower bound therefore gives centered full Haar mass.

Conversely, a summable divisor cover leaves positive Haar complement for the centered union: choose a finite prefix of that cover with residual reciprocal sum below 1/2, and forbid all primes involved in that finite prefix. This is a positive-probability cylinder. Tail divisibility events involving those primes are now impossible, and the other tail probabilities are unchanged, so a union bound leaves positive conditional probability.

For each finite family, the usual coordinate compression aligns residues at zero and can only shrink the Haar union: with all other prime coordinates fixed, the allowed p-adic balls can be nested by moving them to zero, reducing their union to the largest one's mass. Finite truncation then transfers centered saturation to arbitrary residues, and activated finite prefixes give natural density 1. In the opposite direction the centered board with a summable cover has logarithmic density strictly below 1 by [Davenport–Erdős](https://www.renyi.hu/~p_erdos/1936-04.pdf), so cannot have natural density 1. Arbitrary activation delays finite per modulus do not affect the saturation direction.

## Why composite cover addresses really matter

Select disjoint prime pairs (p_i,q_i) from a divergent-reciprocal bank so that Σ min(1/p_i,1/q_i)=∞ (pair successive primes of that bank). From a separate divergent-reciprocal bank select disjoint finite leaf sets L_i with Σ_(r∈L_i)1/r≥p_i q_i. Use all triple moduli p_i q_i r with r∈L_i. The pair-core cover costs Σ1/(p_i q_i)<∞, while every block carries full modulus reciprocal mass at least 1.

No summable cover using only **primes and whole triple moduli** works. A finite-priced prime selection cannot pick a core prime in all but finitely many blocks, because the cheapest choices have divergent sum. Its selected leaf weight is finite across all blocks. In each of infinitely many blocks with neither core selected, the unselected leaves still force a whole-modulus cost at least 1/2 for all sufficiently large i, by the total bound on selected leaf weight. Hence the whole-modulus cost diverges. A two-prime face is a genuinely cheaper virtual address, not just a change in the description of a singleton screen.

The bound R is used explicitly to round the finite cover and control the packing overlaps. It is not a uniform estimate over all moduli, or an upper bound on startup leakage.
