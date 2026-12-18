# Translation density for a fixed quadratic Gilbreath plateau

Fix an [admissible dyadic binary quadratic rail](https://github.com/eliottcassidy2000/abstract-structures/blob/988c2bf6bee5dd69dec61a6e6637f948f26616bd/abstract-concepts/gilbreath-quadratic-plateau-sharp-monotone-curvature.md) with coefficients A,B,c and binary period P. The two symbols must both occur. We vary the **translation T of the prime candidates**, not A. For a prefix of at least Pz sites, the exact fraction delta(z) of translations passing every wheel p≤z satisfies
```
delta(z) ~ C * 4^(-pi(z)) / (log z)^(3−epsilon),
epsilon = 1 if 2Bc is a rational square, and 0 otherwise.
```
Here C>0 depends on B,c. This is a different density from the [linear-site shift density](https://github.com/eliottcassidy2000/abstract-structures/blob/980e9855c6bb682f4941d6d02dc8ca166fcb3e9d/abstract-concepts/gilbreath-binary-site-shift-density-prime-wheel.md), which varies the gap parameter and not the candidate-prime translation.

There is an unconditional sparse-translation consequence stronger than CRT when the prefix is long: for some fixed K, if N≥KP X^(1/4), the number of T in [X,2X] for which **all N sites are prime** is O(X^(1/4)). No consecutiveness is assumed. This is a count of possible translations, not a uniform maximum length for one translation.

## The exact local factor

Write offsets as u_i=2[Ai+B binom(i,2)+c(S_i−S_0)]. For every odd p≤z, each desired phase of S visits every index residue modulo p within Pp sites, so the finite prefix already has the whole infinite wheel image. At good primes p not dividing 2Bc, a translation may occupy
```
nu(p) = (p−3+chi_p(2Bc)+chi_p(−2Bc))/4
```
residue classes: complete the square, and take the complement of the two translates of the square set. The finite bad primes have their actual nonzero complements by admissibility. The factor at p=2 is one half.

CRT yields delta(z)=product_(p≤z) nu(p)/p. At the good primes, the logarithm of four times the local fraction is
```
[−3 + chi_p(2Bc) + chi_p(−2Bc)]/p + O(p^(−2)).
```
The positive character is principal exactly in the stated rational-square case; the negative character is never principal. The harmonic prime sums of nonprincipal fixed-modulus characters converge, by partial summation from the [fixed-modulus prime number theorem](https://academic.csuohio.edu/soprunov-ivan/wp-content/uploads/sites/93/2023/02/primes.pdf#page=1) with its classical error term. [Mertens' theorem](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/) treats the principal sums. This proves the asymptotic with a positive constant. In particular the moduli controlling admissibility themselves were fixed from the offsets; no unknown prime correlations in T were assumed.

For example when B=3,c=1 the exponent on log z is 3. When B=2,c=1 and A even the shift may not meet the mod-3 condition, so that pair is not an admissible example; B=18,c=1,A=18 is admissible and has exponent 2.

## From CRT to the larger sieve

Over an interval of X possible translations, the wheel count is
```
X delta(z) + O(delta(z) product_(p≤z) p).
```
The error comes from at most one extra element per admissible residue. For z=alpha log X, 0<alpha<1, and N≥Pz, this gives the unconditional upper bound
```
X exp[−(alpha log 4 + o(1)) log X / log log X]
```
on actual all-prime translations. Every site exceeds the checked primes for X large, so divisibility indeed rules it out.

For longer prefixes use [Gallagher's larger sieve](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/18/0/97714/a-larger-sieve). If M translations all pass, group their ordered pairs by residue at each checked prime. At least M²/nu(p)−M distinct ordered pairs are equal modulo p. For any distinct pair, the sum of log p over checked primes dividing the difference is at most log X. Thus
```
M (sum_(p≤z) log(p)/nu(p) − log X)
   <= sum_(p≤z) log(p) − log X.
```
Here sum log(p)/nu(p)=4 log z+O(1): the good-prime corrections O(log(p)/p²) are summable and the finite excluded factors only change the constant. Take z=K X^(1/4) with K fixed large enough to make the left parenthesis at least one. The prime number theorem bounds the right side by O(z). This proves the asserted O(X^(1/4)) count for the corresponding prefix lengths.

The known [one-guard conditional result](https://github.com/eliottcassidy2000/math/blob/94109677ce441bf014231a0ba00ebe7bc848e3a3/research/littlewood-gilbreath-binomial-quadratic-plateau-2adic-prime-ceiling.md) and [unconditional Burgess result](https://github.com/eliottcassidy2000/math/blob/98c0627d9199c8fe02957f945be65e474240bd57/research/gilbreath-quadratic-periodic-prime-prefix-burgess-obstruction.md) bound the length at one translation. The estimate here addresses a different question: how many translations can even be exceptional at a given length.
