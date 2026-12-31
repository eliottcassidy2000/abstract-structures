# A logarithmic-squared-scale obstruction for Euler's square-plus-twice-prime problem

The question is whether every N=8n+3 with n≥1 is a²+2p for a prime p. N=3 is an exception if n=0 is included. The positive-n conjecture is not established here. This note proves **there are infinitely many N that do have a representation, but in every representation |a|≫log N·log log N**, with an absolute implied constant. Thus an all-N proof cannot use a fixed multiple of log N as its square-root cutoff. This does not obstruct the N^(1/12+ε) almost-all window described in the screenshots.

## Build one long block of forced composites

Let B grow and put L=floor(B log B). Start with N≡3 mod8 and N≡1 modulo every odd prime ≤B. For an odd candidate a=2t+1, 0≤t<L, write

    (N−a²)/2 = (N−1)/2 − 2t(t+1).

Hence the candidate has a named divisor whenever either of the consecutive integers t,t+1 has an odd prime factor ≤B. At t=0 take the divisor 3 for (N−1)/2. At all other t that this initial wheel misses, the odd neighbor is either 1 or a prime >B, because t+1≤L<B². The even neighbor is either a power of two or 2^j p with p a prime >B and j≥1, by the same size bound on its odd part. Cases with odd neighbor 1 or even neighbor a power of two give O(log L) exceptions. Each remaining exception gives two primes p and 2^j p±1, both >B, with p≤L/2^j. The factor 2^j belongs to the named even neighbor, not to a random independent phase.

The standard two-dimensional [Selberg upper-bound sieve](https://www.math.tau.ac.il/~rudnick/courses/sieves2015/SelbergSieve_first_application.pdf) gives O((L/2^j)/log²B) such pairs, uniformly in j with L/2^j≥B. To check uniformity, apply it to m(2^j m±1) up to Y=L/2^j. Modulo every odd prime there are exactly two forbidden residues, distinct since the constant term of the second form is ±1 and its leading coefficient is a power of two. At 2 there is one. On squarefree d the counts are Yρ(d)/d+O(ρ(d)), with ρ(d)=Π_{p|d}ρ(p), independent of j and sign in the bound. Take a fixed small power of Y as sifting level; primes >B survive because Y≤B log B. This is the same local density and remainder bound as for twin primes, so the implied constant is absolute. Summing over j uses Σ2^(-j)=1. The uncovered set has size O(L/log² B+log L)=O(B/log B).

For each uncovered t choose a different prime q_t in (2L,4L) and require N≡(2t+1)² mod q_t. There are more than enough such primes by the prime number theorem, and none is among the old guards. The congruence classes are compatible by CRT. The modulus M=8·Π_{3≤p≤B}p·Π_t q_t has log M=O(B). The resulting progression covers every positive odd a≤2L−1 by a named prime divisor of (N−a²)/2. At N>4L²+8L, each candidate exceeds all named prime divisors, hence all these candidates are composite. This is one literal simultaneous obstruction, not absence of surviving classes in a complete wheel.

## Ensure the target really is represented

Let r be the CRT residue modulo M. For each odd prime q|M choose a_0 mod q outside the at most two roots of a_0²=r, and require a_0 odd. Take such an a_0 in [M,2M]. Then (r−a_0²)/2 is a reduced class modulo M/2: modulo each odd guard it is nonzero and modulo four it is 1. By [Linnik's least-prime theorem](https://arxiv.org/abs/0906.2749), take a prime p_0 in that class with p_0≪M^C for an absolute C. Put N=a_0²+2p_0. This N lies in the specified hard progression, exceeds 4L²+8L for large B, and satisfies log N=O(B). It is explicitly represented, but every other representation also needs |a|>2L−1. This proves the stated lower scale without assuming Euler's conjecture.

## What the three-square screenshot measures

For N≡3 mod8 all three coordinates in N=a²+b²+c² are odd. The marked transform x=(b+c)/2, y=(b−c)/2 gives (N−a²)/2=x²+y². If the latter is a prime then it is 1 mod4, so for each positive odd a there are exactly eight signed ordered (x,y) and sixteen signed ordered triples with this absolute first coordinate. Consequently the number of successful marked triples is exactly 16 times the number of distinct eligible positive a. The ordinary three-square count controls the denominator of a proportion, not the existence of a successful marked triple.

For a small check incorporating 2,3,11, N=8611 is 3 mod8, 1 mod105, and 9 mod11. The candidates at a=1 and a=3 are 4305=3·1435 and 4301=11·391; every other odd a≤19 is eliminated by 3,5,7. Direct trial division gives its first witness at a=33, p=3761.

Compare the archive's [2,3,11 marked bracket](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md), which keeps the prime responsible for a bound; [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), which separates a filled bulk from its residual; and [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), which price the depth of a tested prefix. None gives the missing pointwise prime-existence estimate.
