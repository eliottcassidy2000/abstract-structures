# Shared-prime switches: the common-root chamber and the two-root chamber differ

The [actual span-16 switch](https://github.com/eliottcassidy2000/math/blob/2e786eccab3b57c63dcdfd7bea6fed35c61d8aa8/research/gilbreath-shared-actual-prime-shortest-two-tape-switch.md) uses primes at offsets 0,6,10,12,16 and no other primes in the span. The two tapes based at x and x+6 share the gap word (6,4); the latter skips the former's last prime. One can mark the golden chamber of the **enclosing start**, or independently mark each tape's **own** start. These are different readouts.

## Exact two-root obstruction

Put alpha=(sqrt(5)-1)/2 and B(n)=floor(alpha(n+1)). The first K signed dyadic carries are B(2^(i+1)n)-2B(2^i n), i=0,...,K-1. On the interval (alpha-1,alpha) of E=B(n)-alpha n their boundaries are the cuts E=(alpha-j)/2^i at levels i=1,...,K (equivalently the floor of alpha-2^i E changes). This is the [marked chamber partition](https://github.com/eliottcassidy2000/math/blob/41687579f318080982e4c11b93888a40460c3c00/research/zeckendorf-dyadic-sandwich-growing-wheel-chamber-sieve.md). The signs/carry transcript identifies the chamber: telescoping supplies each B(2^i n)-2^i B(n), and any fixed values of these floors define an interval intersection.

The largest K-level chamber has width exactly 2^(-K). The finest grid gives the upper bound and has 2^K-1 full interior cells. Earlier levels make only 2^K-2 cuts, leaving at least one such cell uncut. (Distinct levels cannot coincide because alpha is irrational.) In this circle coordinate translating a root by integer s translates its phase by -s alpha. Write delta=distance(s alpha,Z). For K>=1, two roots at separation s can have the same signed transcript **iff delta<2^(-K)**, if roots may be unrestricted integers. Necessity follows from the largest-chamber bound. For sufficiency place both phases inside a widest chamber; the overlap is open and irrational rotation hits it even in any prescribed fixed congruence class for the first root. This sufficiency does not impose primality. More generally the phase measure of legal two-root agreement is the sum over chambers J of max(0,|J|-delta); this follows from overlap of the interval with its translated copy, since |J|<=1/2 and the opposite circular displacement is at least 1/2.

For the shift s=6 in the span-16 switch, delta=4-6alpha, strictly between 1/4 and 1/2. Agreement is therefore impossible at depth two or higher, for *all* seed sizes, even without primality. At level one the widths are alpha/2, 1/2, and (1-alpha)/2. The exact measure of matching the two starts is (25alpha-15)/2. The switch at x=31 gives actual agreement at level one. In general the elementary golden bound ||s alpha||>=1/(3s) forces s>2^K/3 to match the two roots at depth K. Conversely there are even shifts of order 2^K permitting such agreement in the unconditional phase model: use every third Fibonacci convergent denominator F_j, which is even and satisfies ||F_j alpha||=alpha^j for j>=2. So this rigidity gives a shift scale, not a prime theorem.

## Exact enclosing-start census

Enumerate odd starts up to 10,000,000 with a sieve through 10,000,016. Require primality at 0,6,10,12,16 and compositeness at 2,4,8,14 (all odd offsets give even composite numbers). There are 268 genuine switches, at starts 31, 97, 157, 181 mod 210 with respective counts 73,47,65,83. The enclosing start reaches all 31 signed chambers at depth four by x=6,346,777. At depth five there are 59 of 63, and at depth six 105 of 127 within the finite sweep. Exactly 64 switches have their two roots in the same *first* chamber; zero do at the second. The enclosing-start coverage cannot alter that zero.

Replay the signed carries with integer square roots:
```python
from math import isqrt
def B(n):
    m=n+1
    return (isqrt(5*m*m)-m)//2
def word(n,K):
    return tuple(B((2*n)<<j)-2*B(n<<j) for j in range(K))
def check(prime, limit=10_000_000):
    x=[n for n in range(3,limit+1,2)
       if all(prime[n+i] for i in (0,6,10,12,16))
       and not any(prime[n+i] for i in (2,4,8,14))]
    assert len(x)==268
    assert [len({word(n,K) for n in x}) for K in range(1,7)]==[3,7,15,31,59,105]
    assert sum(word(n,1)==word(n+6,1) for n in x)==64
    assert not any(word(n,2)==word(n+6,2) for n in x)
```
Here prime is the Boolean Eratosthenes sieve table. The bound does not claim the four missing chambers at depth five stay empty beyond this cutoff.

Three archive comparisons: [wavefront prediction vs entropy](https://github.com/eliottcassidy2000/math/blob/07b7981c5be194926375f89e3678f74c936686ee/07-reflections/prediction-vs-entropy.md) distinguishes accurate local readings from preserving the order that makes them informative; [AMM dyadic closure](https://github.com/eliottcassidy2000/math/blob/19f6cb648258f18da0808fea09de293134885ac5/01-canon/theorems/THM-3329-r128-triple-closure-attractor-rule-and-golden-attainment-to-1023.md) removes a parity obstruction at selected scales but retains separate box constraints; [signed Farey routes](https://github.com/eliottcassidy2000/math/blob/5203e9bb98bdf3dead96ba22bd6c200ef16e1ff2/05-knowledge/results/prime_brackets_collatz_2311_20261122/FAREY-SPARSE.md) require exact positivity and height in both coordinates, not just consistency of one parity word. Here the common root and the two own-root phases are explicitly different registers. None proves a bound at Gilbreath's prime-2 wall.
