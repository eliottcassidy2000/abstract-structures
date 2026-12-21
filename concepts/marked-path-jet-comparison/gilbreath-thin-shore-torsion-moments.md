# Rare but large: the thin-shore torsion moment transition

In the [uniform full two-matching model](https://github.com/eliottcassidy2000/abstract-structures/blob/b07e27ad2a4eb79f0579a69be6788e5fe9484e19/concepts/marked-path-jet-comparison/gilbreath-thin-shore-random-torsion-law.md), the torsion order H is the gcd of the cycle lengths of a uniform derangement of n. Although H converges in probability to 1, its mean tends to 1+e along *all* integers n, not just one parity or divisor class. More generally for fixed real s>0,

    E[H^s] → 1                      (0<s<1),
    E[H] → 1+e,
    E[H^s]/n^(s−1) → e              (s>1).

The probability of any torsion is sensitive to small prime divisors of n, but the leading moment law is not.

## Divisor weighting

For real s>0 define J_s(d)=d^s product_{p|d}(1−p^(−s)), so J_s(d)≥0 and sum_{d|h} J_s(d)=h^s. The latter follows first on each prime power by telescoping and then multiplicatively. Thus, from the exact divisibility law,

    E[H^s]−1 = (n!/D_n)/n · sum_{d|n, d≥2} J_s(d) P(n,d),
    P(n,d) = product_{j=1}^{n/d−1} (1+1/(d j)).

Here D_n counts derangements; the product is exactly one when d=n. Without the product weights the sum is n^s−1. Let U=ceil(log² n). For d≥U, 1≤P(n,d)≤exp((1+log n)/U)=1+O(1/log n) uniformly. For 2≤d<U, we have P(n,d)≤e sqrt(n), and J_s(d)≤U^s. The sum of weighted terms in this small-divisor range is at most O(sqrt(n) U^(s+1)). For s≥1 this is o(n^s), proving E[H^s]−1 ∼ e n^(s−1).

For 0<s<1, the small-divisor error after division by n is O(U^(s+1)/sqrt(n))=o(1); the large-divisor part is O(n^(s−1))=o(1). Thus the limiting distribution is trivial but not its first moment. This is a particular way that reporting only frequency discards the magnitude of the integral subgroup. Nothing here models the sampling of actual consecutive primes.

## First parity correction to the mean

For s=1, the d=2 term (if present) contributes e sqrt(2/(π n)) above the unweighted main term, up to O(1/n). The other divisors d<U give O(U² n^(−2/3)) because P(n,d)≤e n^(1/3) there. For d≥U, P−1≤C log n/d, hence after division by n the error is O(τ(n) log n/n), using J_1(d)≤d. The elementary τ(n)≤2sqrt(n) does not isolate the parity term, but τ(n)=O_ε(n^ε) for every ε>0 does: for sufficiently large primes p, (k+1)≤2^k≤p^(ε k); for the finitely many smaller primes the ratios (k+1)/p^(ε k) have finite suprema. Consequently, uniformly in n,

    E[H] = 1+e + 1[2|n]·e sqrt(2/(πn)) + O(n^(−2/3) log^4 n).

The mean correction inherits the even-parity signature even though the limit itself forgets it.
