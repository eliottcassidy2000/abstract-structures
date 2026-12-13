# Below 78,557: an exact obstruction to smooth-period Sierpiński covers

[PrimeGrid’s Seventeen or Bust status](https://www.primegrid.com/forum_thread.php?id=13913) lists five remaining odd multipliers below 78,557: 21,181, 22,699, 24,737, 55,459, and 67,607. The task is to exhibit a prime term k·2^n+1 for each, or to prove compositeness for all n for one of them. Neither is done here.

## A covering bank must use a large factor of an order

**None of the five candidates can have a covering by primes all of whose orders of 2 are 11,328-smooth** (meaning that the order has no prime factor greater than 11,328). Each row below gives a particular exponent n for which no prime divisor of N=k·2^n+1 can have such an order.

| k | n |
|---:|---:|
| 21,181 | 68 |
| 22,699 | 190 |
| 24,737 | 487 |
| 55,459 | 130 |
| 67,607 | 531 |

For the verification take L to be the product, over all primes l≤11,328, of the largest power of l strictly less than N. If p|N has smooth order, that order is less than N and divides L; consequently p divides 2^L−1. Thus gcd(N,2^L−1)=1 excludes all such p in one test. There is no need to factor N or to choose a cutoff on p itself. Each of the five displayed N is **composite** independently: it fails Fermat's base-two test. This is a covering restriction, not a prime witness. For four rows (all but 24,737), the same n even works with cutoff 100,000, an optional benchmark.

## Sharper common cutoff: one million

Starting from the [100,000-smooth benchmark](https://github.com/eliottcassidy2000/math/commit/9ee7f6f01579366e97c105a620352a76e6e7763e), the same exact test passes at **B=1,000,000 for every candidate**, using the respective exponents 620, 190, 991, 130, 531 in table order. Again all five terms fail the base-two Fermat test and are known composite. In particular any cover for each smaller candidate needs an order with a *prime factor* above one million, not merely an order above one million. The improvement uses different witnesses for 21,181 and 24,737. For example the old witness exponent 607 for 24,737 fails at this cutoff: the modular gcd is 1,310,116,867,831. No minimality conclusion follows.

## Known cover at 78,557, and a failed claimed cover at 22,699

For 78,557 the table (prime, period, exponent residue) is
```
(3,2,0), (5,4,1), (7,3,1), (13,12,11),
(19,18,15), (37,36,27), (73,9,3).
```
Checking 1 through 36 suffices. Every divisor is smaller than its term, so this proves that 78,557 is a Sierpiński number, not that it is the least.

Section 4 of [Deloin’s paper](https://www.scienpress.com/uploadfiles/RS_numbers%20-%20English_v01.pdf) claims the primes 3,5,7,11,13,17,19,53,73 cover 22,699. At n=190 the term has remainders 2,2,4,7,11,2,13,30,66, respectively. None is zero. In particular the period assigned to 53 is not valid: 2 has order 52 modulo 53. This is a counterexample to the stated cover, not a disproof that 22,699 could be Sierpiński.

## Reproduction (Python 3)

```python
from math import gcd, isqrt

def primes(B):
    a = bytearray(b'\x01') * (B+1)
    a[:2] = b'\x00\x00'
    for p in range(2, isqrt(B)+1):
        if a[p]:
            a[p*p:B+1:p] = b'\x00' * ((B-p*p)//p+1)
    return (p for p in range(2, B+1) if a[p])

def smooth_gcd(k, n, B):
    N = (k << n) + 1
    z = 2
    for p in primes(B):
        e = p
        while e*p < N:
            e *= p
        z = pow(z, e, N)
    return gcd(z-1, N)

W = [(21181,68),(22699,190),(24737,487),(55459,130),(67607,531)]
for k,n in W:
    N = (k << n) + 1
    assert smooth_gcd(k, n, 11328) == 1
    assert pow(2, N-1, N) != 1
for (k,_),n in zip(W,[620,190,991,130,531]):
    N = (k << n) + 1
    assert smooth_gcd(k, n, 1_000_000) == 1
    assert pow(2, N-1, N) != 1
C = [(3,2,0),(5,4,1),(7,3,1),(13,12,11),(19,18,15),(37,36,27),(73,9,3)]
assert all(pow(2,m,p)==1 and (78557*pow(2,r,p)+1)%p==0 for p,m,r in C)
assert all(any(n%m==r for p,m,r in C) for n in range(1,37))
D = [3,5,7,11,13,17,19,53,73]
assert [((22699<<190)+1)%p for p in D] == [2,2,4,7,11,2,13,30,66]
assert next(i for i in range(1,53) if pow(2,i,53)==1) == 52
```
