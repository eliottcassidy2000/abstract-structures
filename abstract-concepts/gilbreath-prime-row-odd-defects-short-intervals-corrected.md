# Actual prime rows have many odd defects, not just expensive residue repairs

**Corrected version.** This supersedes the [initial note](./gilbreath-prime-row-odd-defects-short-intervals.md): its uniform depth range was too broad. Maynard's denominator has exponent exp(Cm) on the base 2q, and the short-span parameter must be less than one for the modulus condition.

The [Maynard repair obstruction](https://github.com/eliottcassidy2000/math/blob/ae4f131d584d77b84af144ef5b25cf08d046676e/research/fermat_gilbreath_prime_ending_repair_maynard_20261214.md) shows that an entire prime-3 prefix can be far from an even row, but that alone does not count the odd cells. Here a second ingredient forces actual defects. For any fixed 0<ε<1/4 there is c>0 such that, uniformly for 0≤d≤c log log log X, the depth-d normalized half-gap row has at least X^(14/15−ε) odd cells supported by odd primes ≤X, for sufficiently large X. This is sublinear and says nothing about the leftmost apex, cap two, or positive density.

## Deterministic bridge

Let e encode consecutive prime endings modulo four, with opposite residues coded by opposite bits. With Δ=1+T, row d has parity Δ^m e where m=d+1. Let P be the least power of two ≥m. If every row-d cell supported on a segment vanishes, then Δ^P e=Δ^(P−m)Δ^m e vanishes wherever its input fits in that segment. Thus the segment is P-periodic. A block of P equal endings followed anywhere in the segment by an opposite ending cannot satisfy this condition. This extracts at least one actual odd cell, with its complete support inside the segment.

## Short-interval packing

Use [Maynard, Dense clusters of primes in subsets, Theorem 3.3](https://doi.org/10.1112/S0010437X16007296): for P≤2(d+1), at least X/(log X)^B starts of strings of P consecutive 1 mod 4 primes with diameter ≤log X occur below X/2. The constant B can be fixed over the indicated depth range by taking c small enough; the denominator for fixed modulus is exp(exp(O(P))), which is at most a fixed power of log X in this smaller range. Discard starts below X/(log X)^(B+2), leaving the same lower-bound order. For ε here use Maynard's interval parameter 1/2, independently of the target exponent. For P=1 apply the two-prime version and keep its first prime.

Cover the remaining starts by dyadic ranges [Y,2Y), with Y at least X/(2(log X)^(B+2)). Put H=ceil(Y^(1/15+ε/2)) in each range. By [Koukoulopoulos, Primes in short arithmetic progressions, Theorem 1.3](https://arxiv.org/abs/1405.6592), the number of exceptional integer starts t in [Y,2Y] for which (t,t+H] contains no 3 mod 4 prime is O_A(Y/log^A Y) for every fixed A. Use the theorem with x=2Y, Q=4 and its ε parameter smaller than ε/2. Its total exceptional count bounds the exceptions for each fixed modulus in the range. Only existence, not a short-interval asymptotic, is needed.

Partition each [Y,2Y) into consecutive H-bins and ignore its last four bins (and any partial bin). Call a candidate bin [b,b+H) bad if there is no 3 mod 4 prime in (b+2H,b+4H]. Each bad bin contributes the disjoint interval [b+2H,b+3H) of exceptional integer starts, so the bad bins have total length O_A(Y/log^A Y). Counting possible integer starts by total bin length plus the number of bins, they discard only O_A(Y/log^A Y) Maynard starts. The discarded bins at all dyadic endpoints cost O(X^(1/15+ε/2) log X), negligible. Taking A large leaves ≫X/log^B X starts in good bins.

A good occupied bin gives a run and a later opposite ending in [b,b+4H]; the run diameter is less than H. Choose a largest residue class of bin numbers modulo 5 within each dyadic range. The resulting intervals are disjoint, including across ranges, and their number is ≫X/(X^(1/15+ε/2) log^B X) since each bin holds O(H) integer starts. The deterministic bridge gives a different odd cell in each interval. Absorbing the logarithm proves the exponent. No assumption on sampling the exceptional set at primes is needed; the conversion is by whole bins.

## Boundary

This advances the actual-prime lane by separating an edit-distance lower bound from a lower bound on real parity defects. It excludes a uniformly fixed sparse promise for whole rows in this range, not a local sparse certificate within an apex cone. No independent law for prime gaps or assumption about the Gilbreath conjecture enters.
