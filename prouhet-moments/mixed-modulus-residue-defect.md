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

## Exact sieve-compatible version

For m with at least two distinct prime divisors, the example can be supported entirely on units modulo m **if and only if m is not 2 mod 4**. It can also avoid any prescribed additional finite list of prime divisors. The fixed discrepancy below may be translated from the one above. The binaryization does not preserve the first construction's size bound.

**Necessity.** If m=2n with n odd, every residue modulo n has exactly one odd lift modulo m. A discrepancy supported on units modulo m that vanishes modulo n is therefore zero.

**Prepare the fixed defect.** Put e_p=m/p. Choose a modulo m so that both a and a+e_p are nonzero modulo p for each p|m. For an axis with p^2|m the two residues are identical mod p and any nonzero a works; for an odd p occurring to exponent one there are at most two forbidden residues, leaving a choice. CRT combines the choices. The target is B' = T^a product_p (1−T^e_p) mod T^m−1: all its subset exponents are units, and the earlier proper-divisor and nonvanishing arguments still apply.

**Raise the moments while paying only one prime.** Fix any desired vanishing order D. For a single p|m, choose M_p a power of p clearing the denominators of binom(1/p,j), 0<=j<D. No other primes occur in those denominators: at any prime ell!=p approximate 1/p by a nonnegative integer n modulo ell^L with L>v_ell(j!); the numerator falling factorial then agrees with that of the integer binomial coefficient modulo ell^L. The polynomial
```
F_p(T) = M_p [sum_{j<D} binom(1/p,j) (T^m−1)^j − T^e_p]
```
has integer coefficients and vanishes to order at least D at 1 by the Taylor series of (1+u)^(1/p), since T^e_p=(T^m)^(1/p) near T=1. Modulo T^m−1 it equals M_p(1−T^e_p), and all its exponents are congruent to 0 or e_p. Therefore T^a F_p times the other original factors is supported on unit exponents, vanishes to order D, and has discrepancy M_p B'. Do this at two distinct primes p,q. Their M_p and M_q are coprime; the integer Bezout combination has discrepancy exactly B', with the same moment and support properties.

**Make the coefficients binary.** For each unit copy of a monomial ±T^n in the integer polynomial, take a product Q of D factors (1−T^l) whose lengths are superincreasing positive multiples of m. Replace that copy by ±T^n(1−Q). The replacement has zero coefficient at n and has only ±1 elsewhere. Its difference from the original vanishes to order D, and is zero modulo T^m−1. Make the smallest l large enough for this replacement to sit strictly beyond all previous replacements. All copies together are thus a difference of binary tapes in the original allowed residue classes. For any extra finite list of primes not dividing m, carry out a final affine reindexing n→An+b with A≡1, b≡0 mod m and A≡0, b≡1 mod each extra prime. This preserves moments and the fixed residue defect and excludes all those divisors. It is a finite sieve obstruction, not a prime-supported or prime-density construction.

**Tape span can still be singly exponential.** For fixed m, take M_p=p^(D+v_p(D!)); direct expansion bounds the sum of absolute coefficients of each cleared F_p by M_p(2^D+1), since |binom(1/p,j)|<=1. Standard bounded Bezout coefficients give an integer polynomial with exp(O_m(D)) total signed copies and degree O_m(D). To binaryize without repeatedly growing the old span, use lengths m t, 2m t,...,2^(D−1)m t for each copy at n. The new terms are n+mt j, 1<=j<2^D, pairwise distinct. Each old occupied location rules out at most 2^D−1 integer values of t. With J old locations, choose t<=J(2^D−1)+1. Since J never exceeds the total number of copies times 2^D, the final tape span is exp(O_m(D)). A fixed additional finite sieve multiplies the span by at most a fixed constant after the affine change. This is an upper bound only.
