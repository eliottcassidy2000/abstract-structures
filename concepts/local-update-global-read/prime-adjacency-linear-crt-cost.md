# Prime adjacency is not determined by a carry chamber and a marked prime tuple

## An actual-prime comparison at fourteen levels

Mark offsets A={0,6,12}. The translated marked triples at 626947 and 395107 are all prime. The starts are both 97 mod 210 and have exactly the same first fourteen *integer* dyadic Zeckendorf carries, not only their parities:

```
-1,0,1,-1,0,0,-1,0,0,1,-1,0,0,0
```

Use B(n)=floor(alpha(n+1)), alpha=(sqrt(5)-1)/2, and c_i(n)=B(2^(i+1)n)-2B(2^i n) from i=0. For exact replay B(n)=(isqrt(5(n+1)^2)-(n+1)) // 2. Thus the starts are in the same fourteen-level marked carry chamber of the [growing sandwich sieve](https://github.com/eliottcassidy2000/math/blob/41687579f318080982e4c11b93888a40460c3c00/research/zeckendorf-dyadic-sandwich-growing-wheel-chamber-sieve.md), and the chosen marked differences have identical magnitudes and signs. But the first triple is consecutive: the four unmarked odd positions 626949,626951,626955,626957 are struck by 3,13,3,23. The second has the extra prime **395111**, at offset 4; all the other unmarked odd positions are composite (3,3,23 at offsets 2,8,10). Trial division through the integer square root certifies the seven prime values. This only concerns an interior block, not the prime-2 wall.

## Simultaneous exclusion of all unmarked offsets at linear log-cost

Let A be any admissible nonempty subset of the integer interval [0,H]. Admissible means its residues do not exhaust any prime. Let Q be a fixed wheel and prescribe n=r mod Q with gcd(r+a,Q)=1 for every a in A. For all sufficiently large H relative to the fixed Q, there is a progression n=b mod M extending that wheel such that

1. gcd(b+a,M)=1 for every a in A;
2. every integer offset v in [0,H] outside A has a designated prime dividing b+v and M;
3. log(M/Q)=O(H), with an absolute implied constant when H exceeds the largest prime divisor of Q.

For each prime p<=sqrt(H), remove exactly one residue class of offsets that misses A, using -r mod p if p divides Q. By the [arithmetic large sieve](https://www.cambridge.org/core/books/abs/multiplicative-number-theory-ii/large-sieve/FB31A4B49C6B5F1DA3050135EE2EF1D5), the remaining offsets in [0,H] number at most
```
(H+1+z^2)/sum_(q<=z) mu(q)^2/phi(q)  =  O(H/log H),  z=floor(sqrt(H)).
```
Here the excluded fraction at p is 1/p, and the denominator is bounded below by a constant times log z using phi(q)<=q and positive density of squarefree integers. Give each remaining unmarked offset its own prime in (H,C H], with C an absolute large constant. There are enough by the prime number theorem, and no such prime identifies two different offsets in [0,H]. Set n to the negative of the removed residue at each small prime, or the negative of the assigned offset at each fresh prime, combining these with the preassigned wheel by CRT. Small primes cost O(sqrt(H) log H) even by a trivial bound; fresh primes cost O(H/log H)*O(log H). At large positive n each designated divisor is proper. The construction retains the entire designated set, not one chosen survivor or an unspecified large subset of candidates.

For p outside M, the affine forms M t+b+a remain admissible, by translating and multiplying by a unit; at p|M all are nonzero. **Conditional on Dickson's conjecture**, all designated forms are prime simultaneously infinitely often, and the intervening positions are composite, making the marked primes consecutive. No irrational phase equidistribution is asserted for those conditional prime outputs. Unconditionally the linear forms are admissible and one may run a fixed-tuple lower-bound sieve with a sufficiently small power cutoff; this gives bounded almost-prime marked flanks, not actual prime occupancy at every mark. The restriction left for a Gilbreath proof is not simply a finite wheel guard on the intervening offsets.

This also describes chosen insertions: whenever A union B is admissible, run the construction on A union B rather than A to request exactly those additional marked positions. The finite test above exhibits this distinction unconditionally and keeps the carry mark.

## Reusable archive connections

- [Two-sided Rankin guard](https://github.com/eliottcassidy2000/math/blob/41687579f318080982e4c11b93888a40460c3c00/research/weil-gilbreath-shiu-two-sided-near-rankin-guard.md) keeps one survivor very cheaply before using Shiu. Here the goal is arbitrary retained addresses, at a weaker general cost.
- [Growing prime core and exterior guards](https://github.com/eliottcassidy2000/math/blob/41687579f318080982e4c11b93888a40460c3c00/research/gilbreath_prime_collar_rankin_two_scale_decoupling_20261215.md) yields true consecutive primes from a surviving subset. The boundary of this transfer is demanding **all prescribed addresses** simultaneously.
- [Dyadic first hit and rejoin](https://github.com/eliottcassidy2000/math/blob/41687579f318080982e4c11b93888a40460c3c00/research/gilbreath-dyadic-first-hit-and-rejoin-consecutive-prime-witnesses.md) shows that identical parity can conceal a prior interior height-three hit. Here the equality is on all fourteen integer carry signs and the entire marked three-point geometry; the hidden bit is whether the geometry includes every prime.
- [Exact guard budget for the cap-108 word](https://github.com/eliottcassidy2000/math/blob/41687579f318080982e4c11b93888a40460c3c00/research/gilbreath-cap108-ten-site-exact-35-crt-guards.md) optimizes the number of guarded classes for one tape. The uniform large-sieve bound trades exact optimality for a guaranteed logarithmic cost for arbitrary admissible tapes.
