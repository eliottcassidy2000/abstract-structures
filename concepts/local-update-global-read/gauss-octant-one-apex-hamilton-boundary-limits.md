# The Gauss octant cap has three unmarked Hamilton boundary limits

This is the lattice **octant**, not the quarter-circle. In coordinates u=x−y, v=y, put S=floor(R/√2). Encode the two nested row-length lists as boundary words (0=column, 1=row), in the same rectangle with R+1 columns and S+1 rows. The two lengths at row y are

    L_out(y) = floor(sqrt(R²−y²))−y+1,
    L_in(y)  = R−ceil(R*y/S)+1.

The [one-apex construction](https://github.com/eliottcassidy2000/math/blob/07a94f16bcc4b5ca405c321ffc8776816bab2be3/research/chorded-gauss-cap-one-apex-hamilton-and-long-collatz-joins.md) gives a tournament for each word: the word vertices form a transitive chain, and the apex beats exactly the 1's. Its marked read counts one path per inversion 10. The difference of these marked reads is exactly the cap area. Here H is the *unmarked* count of all directed Hamilton paths, and n=R+S+2 is the length of the word (one less than the tournament order).

## An edge-to-edge factorization

For a word w of length n, index positions i,j from zero and define the two binary fractions

    A(w) = Σ_j w_j 2^(−j−1),
    B(w) = Σ_i (1−w_i) 2^(i−n).

The contribution of an inversion j<i to H is 2^(i−j−1). Thus H/2^n agrees with A(w)B(w) except for the product terms with j≥i and for the at most n+1 adjacent 01 forms (including sentinels) that do not come from inversions. The missing product is at most n/2^n, by summing the geometric tail for each j. In particular,

    H/2^n = A(w) B(w) + O(n 2^(−n)).

For a fixed top row y, its 1 occurs at position y plus the number of columns already emitted. For the outer boundary those column counts converge to 0 at y=0 and to y+1 at every y≥1. For the inner boundary they converge to ceil(√2 y). Therefore

    A_out → 7/12,
    A_in  → Σ_(y≥0) 2^(−1−y−ceil(√2 y)).

The complement of B is the value of the reversed word. For the 1 at distance t rows from the bottom, the number of zeros preceding it in the reversed word is L(S−t). Hence the inner limit at this end is

    B_in → 1−Σ_(t≥0) 2^(−2−t−floor(√2 t)),

since L_in(S−t) = 1+floor(R*t/S) and √2 t is not integral for positive t. All these limit exchanges follow from geometric tails: after m rows the omitted bits have total weight at most 2^(−m).

## The bottom finger distinguishes radii

Write f=R/√2−S. For fixed t as S grows,

    sqrt(R²−(S−t)²) = S+t+2f+O_t(1/S).

If f tends to a point of (0,1/2), the outer bottom row lengths stabilize to 2t+1. If f tends to a point of (1/2,1), they stabilize to 2t+2. Both types occur infinitely often by the density of the fractional parts of integer multiples of 1/√2. Thus B_out tends to 5/7 and 6/7 respectively, by summing a geometric series of ratio 1/8. For the Pell radii R²−2S²=1, the expansion alone would miss the first rounding bit: the difference of the squared radical from (S+t)² is 1−2t². At t=0 the outer length is 1, and for each fixed t≥1 it stabilizes to 2t. This gives B_out→19/28.

The resulting normalized differences (H_out−H_in)/2^n have the following three distinct limits:

| Radius subsequence | B_out | Limit |
| --- | ---: | ---: |
| R²−2S²=1 | 19/28 | 0.007175510353176… |
| f→ any point of (0,1/2) | 5/7 | 0.028008843686509… |
| f→ any point of (1/2,1) | 6/7 | 0.111342177019843… |

The difference between the interior-regime limits is exactly 1/12. No claim is made here about all subsequential limits at the transition points. This quantifies why even good estimates for the *unweighted* area are not a direct estimate for the one-apex contribution to the [Chan–Pak spectrum question, §6.5](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17). It does not give cofinite coverage or an orbit descent theorem.

## Three archive routes and one exact reversal of perspective

- [March S112, pair data versus simplicial data](https://github.com/eliottcassidy2000/math/blob/8057cff9af0764f3743725fab9e3f3a28ea76b8c/04-computation/federation_simplicial_s112.py): here every inversion is literally a directed triangle on the apex and its two endpoints. Counting these triangles gives the marked area, without mistaking a Hamilton path for a globally order-consistent simplex.
- [Frieze precision transition images](https://github.com/eliottcassidy2000/math/blob/0580939a01f2208fd82d89d654c02a2c356bb839/research/frieze-gauge-precision-descent-finite-fibers-shrink.md): retain the actual observable under change of precision. At fixed precision 2^k the opposite locality holds: the inversion formula for H uses only distances i−j≤k plus the rise term. Most-significant *normalized* bits instead depend on the two extremities. One precision model cannot substitute for the other.
- [November Golay-contact order-parity lemma](https://github.com/eliottcassidy2000/math/blob/b47fcdd3568e2a7c63a00dceb1c26db05e3f49be/05-knowledge/results/chanpak_tiling_viewpoint_20261123/ORDER-PARITY.md): the source reads path precedence from directed cycles. In the one-apex family the entire polynomial is also a cycle enumerator, not just its parity: a cycle through the apex is an inversion and an arbitrary ordered subset of the intervening chain. Coefficient q^r counts cycles of length r+3. Taking r=0 recovers the cap read. In a modular multiplication page, the corresponding discipline is to retain both the residue and its quotient carry; agreeing on residues does not imply a shared height crossing.

## Integer replay on the Pell subsequence

```python
from math import isqrt
from fractions import Fraction

def word(R, S, outer):
    cols = R+1
    out = []
    for y in range(S+1):
        length = isqrt(R*R-y*y)-y+1 if outer else R-(R*y+S-1)//S+1
        out.extend(('0'*(cols-length), '1'))
        cols = length
    return ''.join(out) + '0'*cols

def H(w):
    total = prefix = 0
    prev = '0'
    for bit in w:
        total += prefix if bit == '0' else (prev == '0')
        prefix = 2*prefix+int(bit)
        prev = bit
    return total+(prev == '0')

R,S = 3,2
for _ in range(6):
    a,b = word(R,S,True),word(R,S,False)
    result = Fraction(H(a)-H(b), 2**len(a))
    print(R, float(result))
    R,S = 3*R+4*S,2*R+3*S
```
