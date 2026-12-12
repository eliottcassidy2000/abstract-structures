# A mixed-modulus residue defect survives arbitrarily many matched moments

**Proved for two binary tapes.** This complements the [prime-power Prouhet precision law](https://github.com/eliottcassidy2000/translations/blob/a57c2ce64bc6aee84feb6f8146b99968bd52756f/twin-primes/prouhet-prime-power-residue-constraints.md). At any modulus m with at least two distinct prime divisors, there is a fixed, nonzero discrepancy vector of residue counts realizable by two binary tapes matching arbitrarily many ordinary power moments. All proper-divisor residue counts agree exactly.

Write z for a primitive m-th root of unity. In the cyclic polynomial ring Z[T]/(T^m−1), set
```
B = product_{p divides m, p prime} (1−T^(m/p)),
U = product_{1<=a<=m, gcd(a,m)=1} (1−T^a).
```
B vanishes at every nonprimitive m-th root (its order divides m/p for some p), and B(z) is nonzero. At every primitive m-th root, U(z)=Phi_m(1)=1 because m is not a prime power. Thus B U^k=B in the cyclic ring for every k; equality follows by evaluation at the m distinct complex roots followed by monic reduction. The same B projects to zero modulo T^d−1 for every proper d|m.

For each of the r+k phi(m) factors of B U^k choose an actual positive exponent of the required residue modulo m, successively larger than the sum of the previous exponents. The resulting product P has coefficients in {−1,0,1}, since all subset sums are distinct. Its positive and negative coefficients are two binary tapes. P has a zero of order r+k phi(m) at 1, so the two tapes match all power sums below that order. Yet P mod T^m−1=B exactly, independent of k. Choosing each lift at most m larger than the previous sum gives tape length O(m 2^(r+k phi(m))); there is no assertion of length optimality.

At m=6 the fixed signed residue vector in order 0,…,5 is (1,0,−1,−1,0,1). It vanishes on reduction to both 2 and 3. The alternating lift residues for each new unit block are 1 and 5.

This construction does not produce prime tapes or predict primes. It separates exact one-point information at mixed moduli from the ramified digit constraints and from displacement data.
