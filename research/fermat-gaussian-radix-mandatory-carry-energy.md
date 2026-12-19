# A second Fermat orientation cannot be lifted with a small digit budget

Only five Fermat primes are known: 3, 5, 17, 257, 65537. Their primality is elementary (trial division suffices). This note does not prove that every later Fermat number is composite. For background and the open status see [Granville, Cyclotomic primes](https://www.sciencedirect.com/science/article/pii/S0022314X25001258). This is a different obstruction from the [angular offset sieve](https://github.com/eliottcassidy2000/math/blob/cf9c344ded6711e2dc74c00f808821dddfaa71f2/research/fermat-second-orientation-uniform-angular-exclusion.md): it applies to all second orientations, including ones far from the axis. 

## The digit-energy bound

Let n≥k≥1, X=2^(2^(n−k)) and d=2^(k−1). Then F_n=X^(2d)+1. Write a Gaussian integer of norm F_n as C(X), with
```
C(T)=sum(c_j T^j, j=0,...,d),  c_j in Z[i],
E=sum(|c_j|², j=0,...,d).
```
Use any such digit representation, including signed digits. If E≤X, the only possible C(T), up to a Gaussian unit and conjugation, is T^d+i. Thus every noncanonical orientation in these charts has E≥X+1, so some real or imaginary digit has absolute value at least sqrt((X+1)/(2d+2)). In particular no bounded-height fixed-rung polynomial family can produce second orientations at arbitrarily high Fermat rungs.

**First-carry proof.** Write P=C times its coefficientwise conjugate. Its coefficient at T^j is a real integer
```
p_j = sum(c_i conjugate(c_(j−i)) over i).
```
Extend c by zeros outside 0,...,d. By Cauchy–Schwarz |p_j|≤E. If P(T)−T^(2d)−1 is not identically zero, let j be its first nonzero coefficient. That coefficient is a nonzero multiple of X by evaluating at X and removing the factor X^j. If j=0, p_0=|c_0|² and therefore p_0≥X+1, impossible. If j=2d, the norm difference is a single monomial and cannot vanish at X. Otherwise |p_j|=E=X, p_0=1, and equality in Cauchy–Schwarz forces c_i=±conjugate(c_(j−i)), with the same sign everywhere. In particular c_j is nonzero and all coefficients above j are zero. So j≤d. If j<d, then
```
|C(X)|² <= X sum(X^(2i), i=0,...,d−1)
         = X (X^(2d)−1)/(X²−1) < X^(2d),
```
contradicting the target. If j=d, reversal in degree d sends C to ±its conjugate, making P palindromic in degree 2d. Its coefficients below d already match 1+T^(2d), hence so do those above d. Only the middle residual remains, also impossible at X. This explicitly eliminates the boundary E=X, not just smaller energy.

**Polynomial norm case.** The two factors T^d±i are irreducible over Q(i). For instance a primitive 2^(k+1)-th root ζ with ζ^d=i generates the cyclotomic field of degree 2d over Q, containing Q(i); its degree over Q(i) is d. Conjugation gives the other factor. In P(T)=T^(2d)+1, conjugation interchanges the two distinct factors, and the leading coefficient of C has norm 1. Thus C is a unit times one of the two factors.

## What an all-index proof would still need

For n≥1, F_n has a second primitive positive orientation (unordered pair) precisely when it is composite. Its odd prime factors split in Z[i] because F_n is a sum of two coprime squares. Each primitive Gaussian orientation chooses exactly one conjugate over each rational prime, keeping its whole exponent. Distinct choices modulo total conjugation give 2^(ω(F_n)−1) orientations. A composite F_n cannot be a prime power: an even exponent would give a square strictly between X^(2d) and (X^d+1)^2, and an odd exponent greater than one gives an odd factor >1 in (p^a−1)/(p−1), which cannot divide F_n−1. The digit theorem is therefore a restriction on the *form of an existence proof*. It does not rule out second orientations. To use this approach constructively, one needs to force a high-energy lift, rather than search for a stable polynomial on a fixed set of earlier rungs.

**Replay.** Exhaustive signed Gaussian coefficients at 2≤X≤14, d∈{1,2,4}, E≤X: 4,876,903 digit arrays, with precisely the 312 canonical solutions. The moduli here are generic radices, testing the stronger underlying lemma. Direct square enumeration at F_5 finds (1,65536) and (20449,62264); the latter has signed base-256 digit energy 10,667, well beyond the required 257.

**Archive lenses.** [Odd-cycle Hamilton observer](https://github.com/eliottcassidy2000/math/blob/19db6b02146ba889e7b14e78ea9d6cc07f0843ad/04-computation/fast_h_correct.py): corrections survive a truncation precisely where its combinatorial exclusion fails. [K6 occupancy law](https://github.com/eliottcassidy2000/math/blob/5fa232c866a3595af070125f190e897a03432e9d/05-knowledge/hypotheses/HYP-7024-resonant-peel-occupancy-extremal.md): a scalar marginal misses the marked interaction; digit energy constrains the full reflected coefficient vector rather than only the evaluated norm. [Hoffman–Singleton phase charts](https://github.com/eliottcassidy2000/math/blob/db2af165b02b90b3395c4c747358237b92f47819/05-knowledge/results/moore_fixed_order_spectra_20261124/EXACT-PHASE-CHARTS.md): an exact finite address can encode every permitted phase without demonstrating the existence of a source beyond the chart.
