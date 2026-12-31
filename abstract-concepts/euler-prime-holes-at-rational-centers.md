# Simultaneous gaps around rational positions in Euler's square problem

For n ≥ 1 consider N=8n+3 and representations N=a²+2p with p prime. The general assertion is [Euler E566, problem 11 of Hua's survey](https://hexagonmath.org/pdf/2612.07130v2#page=5), with the unit convention removed. No all-N proof is claimed. The result below extends [the composite prefix construction](https://github.com/eliottcassidy2000/abstract-structures/blob/6ca3f9e283ff75b091215fb108cfb40163d0cac8/abstract-concepts/euler-square-twice-prime-long-composite-prefix.md) to a growing set of interior positions and both ends simultaneously. It does not need a prime-pair conjecture or the estimates for almost all N.

**Theorem.** There is an absolute c>0 and an unbounded family of N≡3 mod 8 such that:

1. N has an actual prime representation.
2. Every such representation satisfies

       | |a| − (j/b) √N | > c log N log log N

   simultaneously for every integer pair 0≤j≤b, 1≤b≤c log N. This includes both endpoints. The distance is in the square-root coordinate, not a gap in N.

There are order (log N)² distinct reduced rational centers. They all use the same local covering calculation. A large total number of representations would not by itself ensure that one lies near one of these centers.

## Small example using exactly the two odd anchors 3 and 11

Take A=3659040=2·66·lcm(1,…,11), u=163 and N=A²+u=13388573721763. There is a representation with a=A−9 and p=32931401. Every jA/b for b≤11 is an even multiple of 33. For odd offsets d of absolute value 1,3,5,7 about any of those centers, gcd(163−d²,33) is respectively 3,11,3,3. The actual candidate is larger than these divisors. The upper end and lower end are covered at the same time, with the next upper offset −9 giving the exhibited prime. These anchors were motivated by the [odd-square bracket computation](https://github.com/eliottcassidy2000/math/commit/7370058893142cccffa3561bfa6fc720e2986ce0); the argument here uses their residue classes, not the size of their old bracket.

## 1. One square-residue cover

Take y a large integer and L=floor(y log y/10), using natural logarithms. For each odd prime ℓ≤y choose uniformly from all (ℓ+1)/2 square residues, counting **zero once**. Choose independently at the different primes. For any fixed positive odd d≤L, the probability that no chosen residue is d² at its prime is exactly

    ∏_{3≤ℓ≤y prime} (ℓ−1)/(ℓ+1)
      = ∏ (1−1/ℓ)² / (1−1/ℓ²) ≤ 8/(log y)².

Indeed the reciprocal Euler product over all primes up to y contains the harmonic sum up to y. Omitting 2 costs a factor 4 after squaring, and the reciprocal product for exponent two is below 2. Thus some deterministic choice leaves at most (0.4+o(1)) y/log y positive odd offsets uncovered. By the prime number theorem there are (1+o(1)) y/log y primes in (y,2y]. Assign a different one to each uncovered d with residue d². The same choice automatically covers −d. No independence between different offsets was assumed.

Let M be the product of all odd primes used. By CRT choose 0<u<8M with u≡3 mod 8 and the chosen residues at all primes. For every odd |d|≤L some ℓ|M divides u−d².

## 2. Put a prime witness on the same progression

Write H=lcm(1,…,y) and B=2HM. It is divisible by 4 for y≥2. The old cover does not by itself guarantee that any candidate is prime. To obtain a witness set

    d₀=(2u+1) ∏_{ℓ|M prime, ℓ∤u} ℓ,     h=(u−d₀²)/2.

Here d₀ is odd, d₀>u, and h<0 is 1 mod 4. Also gcd(h,d₀B)=1. In fact d₀ is coprime to u, hence to h. Each odd prime of B divides M; if it divides u then it does not divide d₀, and otherwise it divides d₀ but not u.

By [Linnik's theorem](https://arxiv.org/abs/0906.2749) choose a prime p≡h mod d₀B with p≪(d₀B)^C for an absolute C. Set

    A=(p−h)/d₀,     N=A²+u.

Then A is a positive multiple of B, and N=(A−d₀)²+2p. Also N≡3 mod 8. The prime number theorem in its usual Chebyshev-function forms gives log H ∼ y, log M = O(y), so log d₀ and log p are O(y). Thus log N is bounded above and below by constant multiples of y. Since u<8M and A≥2HM, we have 0<√N−A<2/H for large y.

## 3. Simultaneously eliminate the neighborhoods

For b≤y, the integer jA/b is a multiple of 2M. Suppose a representation has ||a|−(j/b)√N|≤L−1. Then d=|a|−jA/b is odd and |d|≤L. Hence some ℓ|M divides u−d², and therefore divides (N−a²)/2. But |a| is odd and √N<A+1, so |a|≤A−1. Consequently

    (N−a²)/2 ≥ (2A−1+u)/2 > 2y ≥ ℓ.

This contradicts primality, including the small-prime equality case. Taking c sufficiently small now gives both claimed bounds. The construction is an obstruction to a restricted search strategy, not a counterexample to Euler.

### Reproducible finite check

```python
from math import gcd, isqrt, lcm
A=2*66*lcm(*range(1,12))
u=163
N=A*A+u
p=9*A+41
assert N==13388573721763 and N%8==3
assert N==(A-9)**2+2*p and p==32931401
assert all(p%i for i in range(2,isqrt(p)+1))
for b in range(1,12):
    for j in range(b+1):
        center=j*A//b
        assert center*b==j*A and center%66==0
        for d in [-7,-5,-3,-1,1,3,5,7]:
            a=center+d
            if 0<=a<=A:
                q=(N-a*a)//2
                assert q>11 and gcd(q,33)>1
```
