# The systematic-chart cutoff: three erasures in every rank, four in rank six

A rank-(r) integer column bank of margin (d) generates the full lattice after any (d-1) deletions. This is equivalent to every nonzero linear form over every prime field taking nonzero values on at least (d) columns. We prove a stronger determinant-one guarantee in the cases below. This is local lattice recovery, not an absolute-shtuka or Frobenius construction.

## Every binary code lifts at margins at most four

Choose a systematic binary generator [I | A] and take its literal zero-one lift. If an erasure loses (s) identity columns, retain all the other identity columns. The missing row set projected to the surviving parity columns has binary rank (s), because the original erasure had size less than the distance. Therefore it has an odd (s)-minor. For (sle3) that minor is ±1: border the matrix with ones to form an order-(s+1) sign matrix whose determinant has magnitude (2^s) times the original determinant; Hadamard's inequality gives magnitudes at most 1, 1, 2 for (s=1,2,3). Appending the retained identity columns yields a unimodular basis. The case (s=0) is immediate.

Consequently the shortest length equals the binary minimum at margins 1–4 for every positive rank. The lengths are (r), (r+1), (r+t_3), (r+t_4), where (t_3) is the least (t) with (r+tle2^t-1) and (t_4) the least (t) with (r+tle2^{t-1}). Indeed, for margin three the parity-check columns must be distinct and nonzero. For margin four they must also be sum-free: if the set is S and a belongs to S, S and a+S are disjoint. Both bounds are attained: use a set of distinct nonzero check columns or a subset of the affine coset with first coordinate one, including a basis to give full check rank.

## First exceptional prime, but exact rank-six answer

At margin five, any four-erasure pattern losing fewer than four identity columns is already repaired. If all four erased columns are identity columns, an odd 4-minor has magnitude 1 or 3 (the same bound is (5^{5/2}/16<4)). The only prime that needs testing is 3. This exception is real: [I₄ | J₄−I₄ | J₄−I₄] has binary distance five (nonzero binary input of weight (w=1,2,3,4) produces weights 7,6,5,12), but when all four identity columns are erased the all-ones functional annihilates every remaining column modulo 3.

**Rank six, margin five: the exact length is 14, and all 1,001 four-erasure patterns leave a unimodular basis.** Use [I₆ | A] with the following rows, obtained by systematic reduction over F₂ of the first six shifts of 1+x⁴+x⁶+x⁷+x⁸, then lifting the bits to integers:

```text
11001110
01100111
10111000
01011100
00101110
00010111
```

Lower bound: a shorter binary code could be padded to length 13. Adding an overall parity coordinate would give a binary even-weight [14,6,≥6] code. Its minimum must be six: distance at least eight violates the radius-three Hamming bound, since (2^6(1+14+91+364)>2^{14}). Puncture the six positions of a weight-six word; the puncturing kernel is exactly its span. In each nontrivial coset modulo that word, one representative has at most three ones in those six positions, so the residual code is [8,5,≥3]. This violates the radius-one Hamming bound (2^5(1+8)>2^8).

Exact replay of the upper bound, with only projected minors needed:

```python
from itertools import combinations
A = [[int(c) for c in s] for s in """
11001110
01100111
10111000
01011100
00101110
00010111
""".split()]
def det(M):
    if not M: return 1
    return sum((-1)**i * v * det([R[:i]+R[i+1:] for R in M[1:]])
               for i,v in enumerate(M[0]) if v)
count = 0
for E in combinations(range(14),4):
    R = [i for i in E if i < 6]
    S = [j for j in range(8) if j+6 not in E]
    assert any(abs(det([[A[i][j] for j in T] for i in R])) == 1
               for T in combinations(S,len(R)))
    count += 1
assert count == 1001
```

## Atlas connections and next obstruction

This complements [all-prime coordinate-cube punctures](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9b9078ce7612b64221fc7b2597e50b4fd631a447/sources/robust-integral-punctured-cube-all-prime-solomon-stiffler.md) at the opposite end of the margin scale. Compare also the [affine simplex-product cut repair](https://github.com/eliottcassidy2000/abstract-structures/blob/1cafd523aedc1e1794d3f0202854dd8ea3fe7098/abstract-concepts/affine-simplex-product-repair-parity-law.md): there a chosen incidence basis provides determinant ±1; here its replacement is a projected minor.

- [March diamond codec](https://github.com/eliottcassidy2000/math/blob/2867a7b760f99dc3e4eb8ba210584f6e76b2fdf3/05-knowledge/results/diamond_codec_s315.out): a different scan can preserve all bits while changing the cost of the read. Here choosing the scan by missing systematic rows turns a full-rank test into a minor of order at most the erasure size. Mod-2 row reduction itself is not claimed to be an integral relabeling of an existing lift.
- [July moving-root pivot](https://github.com/eliottcassidy2000/math/blob/b16cad0565b659340edb43c189e08abdede81aff/01-canon/theorems/THM-2357-degree-eighteen-h2-moving-root-reduction.md): isolate the vanishing pivot instead of accepting generic elimination globally. The explicit exceptional chart here is the four lost identity columns in characteristic three.
- [October tournament frieze/chirotope audit](https://github.com/eliottcassidy2000/math/blob/096df1601dbeb58f09e5453c0204d38eb822a64b/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): the Pfaffians ±1 and ±3 have the same mod-2 shadow but separate mod 3. This matches the arithmetic of the first exceptional minor, not an identification of the Pfaffian and determinant configurations.

For the Gilbreath track, one can protect chosen linear Pascal reads by applying the same systematic storage argument to the read values. That is an exact erasure certificate, not a bound on the absolute heights: mod-2 agreement alone cannot distinguish an odd wall value 1 from 3. Next lattice test: determine how far the rank-six exact frontier extends below the large-margin cube construction.
