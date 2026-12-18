# How many integer lags approach the upper quadratic sieve edge?

Let D(t) be the log deficit from the upper edge of the residual quadratic (even-base Armstrong) sieve, with the prime 5 omitted as usual. Put L=log T and, for fixed C>0, let

    N_C(T) = #{1 ≤ t ≤ T : D(t) ≤ C/(L² log L)}.

For **every fixed C>3/8**, there is an exact logarithmic counting law:

    N_C(T) = T^(1 − sqrt(3/(8C)) + o(1)).

For fixed 0<C≤3/8, the same argument gives N_C(T)≤T^o(1), not a positive lower bound. The latter upper also holds when C=3/8+o(1), so the split-primorial bound puts every actual minimum into a subpolynomial-sized set of candidate lags. None of this counts primes represented by the chart or proves a twin-prime asymptotic.

## Upper bound: charge any nontrivial local label

At a split prime p, the [local overlap chart](https://github.com/eliottcassidy2000/math/blob/53c533d02614b5d957c0cafe8cd3ad522bfc4990/research/narcissistic-quadratic-residual-covariance-signs.md) has at most five active residues: t=0, t²=−1, or t²=−4 mod p. Call these active, whether or not they attain the local maximum. An inactive prime contributes (6+o(1))/p³ to D(t), and every contribution is nonnegative. In contrast to the [minimum-height bound](https://github.com/eliottcassidy2000/abstract-structures/blob/3518f02b7a5a01b264198b56f9c1dcd4ebb68f4c/abstract-concepts/narcissistic-upper-sieve-edge-integer-lag-height-cost.md), it suffices for this argument to charge all nonzero labels the same way.

Let β=sqrt(3/(8C)). Fix any 0<b<β, and choose a fixed B>2b sufficiently large, depending only on b and C. If the active primes up to BL have total log-cost less than bL, the largest mass they can remove is obtained by filling the smallest split primes first, allowing a fractional last prime. Indeed the benefit-cost ratio p⁻³/log p decreases. The [prime number theorem in arithmetic progressions](https://link.springer.com/book/9780387950976) puts this prefix cutoff at (2b+o(1))L. Partial summation gives the residual lower bound from inactive split primes up to BL:

    ( 3/(8b²) − 3/(2B²) − o(1) )/(L² log L).

Small primes can be omitted before applying the uniform local asymptotic, costing o(L) of the prefix budget. Since b<β, take B so large that the displayed leading constant exceeds C. Thus every admissible lag has active modulus at least T^b from primes up to BL alone.

There are at most 6^π(BL)=T^o(1) descriptions of the active residues in this finite wheel: for each prime choose one of the at most five active residues, or record only that the prime is inactive. Each description sits in a single CRT class modulo the product of its active primes; not specifying the inactive residues only enlarges the class. Consequently it contains at most 1+T^(1−b) eligible integers up to T. Let b approach β from below. If β≥1, using b below 1 and arbitrarily close to 1 gives the subpolynomial bound. This whole argument is deterministic; it never replaces t by a random number in a much longer complete CRT period.

## Matching lower bound for C>3/8

Now β<1. Choose β<b<1 and take P to be the product of all allowed split primes up to 2bL. Then P=T^(b+o(1)). Every nonzero multiple of P reaches the local maximum at those primes. Its remaining deficit is at most

    (3/(8b²) + o(1))/(L² log L),

which is strictly below the allowed threshold. Counting all multiples up to T and letting b decrease to β proves the matching exponent. For example C=3/2 gives T^(1/2+o(1)) lags.

The tool here is a truncated CRT **count** using a mandatory active modulus. The [upper-edge random law](https://github.com/eliottcassidy2000/abstract-structures/blob/6b4228ce442cc7f931e19f271c70ee179fd2c592/abstract-concepts/narcissistic-residual-sieve-upper-edge-small-window-law.md) instead describes Haar-random residues. [The three-budget rigidity bound](https://github.com/eliottcassidy2000/abstract-structures/blob/8c704fd328e40fdea6f0b7ce40eb4f0cf43f0743/abstract-concepts/narcissistic-upper-sieve-edge-three-nested-prime-budgets.md) excludes C<89/600 and describes what an extremizer at that endpoint would need. The counting law leaves the existence and sharp minimum inside [89/600,3/8] open.

There is a precise point of contact with the Haar result. At deficit δ=C/(L² log L), one has δ log(1/δ)=(2C+o(1))/L². The Haar exponent (√3/2)/√(δ log(1/δ)) is therefore (√(3/(8C))+o(1))L. For C>3/8, multiplying the Haar prediction by T gives the same logarithmic count as the actual integer theorem. This agreement is proved without assuming uniform distribution at the growing full CRT modulus; it stops giving an affirmative count at the critical exponent.
