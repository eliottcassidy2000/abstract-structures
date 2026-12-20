# The full isolated ternary trit occurs on consecutive primes at sharp span 80

[Cauchy's exact lower bound](https://github.com/eliottcassidy2000/math/blob/c83e3908fc453b44140a3fbdace32a7a754a416f/research/cauchy-gilbreath-first-ternary-full-trit-shape-fiber.md) excludes any shorter span for three values of one depth-eight carry trit with the pointwise mod-9 prime marks, two lower ledgers, and other eight trits fixed. His second admissible family already had actual prime examples in shapes 0 and 2 at phase 8 mod 9. A targeted CRT search found the missing phase-8 example in shape 1, at **985,726,953,503**. This attains the global span-80 lower bound unconditionally, and is stronger than the [span-64 output-only fiber](https://github.com/eliottcassidy2000/math/blob/e1260c42a57fa7de94eab413e4c68d3c65dd64ac/research/lagrange-gilbreath-ternary-all-apex-residues-global-span64.md).

| Selected trit | Starting prime | Prime offsets (full window) | Integer half-gap apex |
|---|---:|---|---:|
| 0 | 3,926,578,283 | 0,6,8,14,18,24,26,36,56,80 | 1 |
| 1 | 985,726,953,503 | 0,6,8,14,18,24,26,54,74,80 | 4 |
| 2 | 3,391,113,563 | 0,6,8,14,18,24,26,54,56,80 | 7 |

The common mod-9 word is (8,5,7,4,8,5,7,8,1,7). The ordinary signed linear term is (193,436,517) and the signed zero-carry ledger is (−69,−132,−204), so their residues are (4,3) throughout. The carry vector in row order is (1,0,1,0,0,0,0,0,t), where the final slot is (4,2). This is a common lower key, not a union of individual slot witnesses from distinct keys.

To find the middle start, enumerate the odd phase-8 classes satisfying the selected-prime residue tests at 5,7,11,13,17,19,23. There are 15,120 classes modulo 669,278,610. Filter additional small prime divisors, then test complete intervals for any remaining candidate. The following short verifier uses trial division throughout, independently of the search filters:
```python
from math import isqrt, comb
start=[3926578283,985726953503,3391113563]
marks=[8,5,7,4,8,5,7,8,1,7]
tail=[[36,56],[54,74],[54,56]]
def prime(n):
    return n>1 and (n==2 or (n%2 and
                all(n%d for d in range(3,isqrt(n)+1,2))))
for t,p in enumerate(start):
    H=[j for j in range(81) if prime(p+j)]
    assert H == [0,6,8,14,18,24,26]+tail[t]+[80]
    assert [(p+j)%9 for j in H]==marks
    a=[(y-x)//2 for x,y in zip(H,H[1:])]
    L=sum((-1)**i*comb(8,i)*x for i,x in enumerate(a))
    S=0; C=[]
    for n in range(7,-1,-1):
        b=[]
        for j in range(n+1):
            v=a[j+1]-a[j]
            f=max(0,-v); m=comb(n,j)
            if m%3: S+=(-1)**(n-j)*m*f
            else: C.append(f%3)
            b.append(abs(v))
        a=b
    assert (L%9,S%9,C,a)==(4,3,[1,0,1,0,0,0,0,0,t],[1+3*t])
```
These are interior prime windows and do not prove the leading prime-2 wall.
