# The cap-six wheel kills height four at depth 28, without a shadow restriction

Take any consecutive block of primes greater than 17 in which every gap is at most 12. Start from its integer half-gaps. **Every cell at depth 28 or later has height at most 3.** Depth here counts absolute-difference operations from the half-gap row, not from the primes.

[Littlewood's alphabet-wide bound](https://github.com/eliottcassidy2000/math/blob/196765339d74eacf4507e876af4ad38078d6b731/research/littlewood-gilbreath-cap-six-extreme-cooling-mod-fifteen.md) puts every cell at depth 3 in [0,4]. A later 4 has a unique parent 4 and another parent 0. This turns a search over all length-29 words into a search extending only admissible hot parents, one entry on either end. Full residue coverage is impossible modulo any wheel prime, because all actual primes exceed 17 and rescaling the half-gap offsets by 2 is invertible. The test uses {3,5,7,11,13,17} and is a necessary condition, not a model for prime adjacency. In fact the argument excludes every admissible cap-six word, not just actual gaps; no Euler/parity shadow is fixed.

At lengths 4 through 29 the exhaustive counts of height-four wheel survivors are:
```
18 18 24 40 76 80 46 66 94 140 96 140 202
144 78 80 118 68 60 70 42 34 24 12 10 0
```
The wheel cutoff for apex 4 is sharp within this relaxation: at length 28 one survivor is `3432123456165432123454543212` (no prime realization claimed). Using primes only through 11 still kills every candidate, at length 34 (depth 33). With primes only through 13, length 30 (depth 29) suffices.

Replay (exact integers):
```python
from itertools import accumulate, product

def admissible(w, ps):
    z = (0, *accumulate(w))
    return all(len({x % p for x in z}) < p for p in ps)

def apex(w):
    while len(w) > 1:
        w = tuple(abs(a-b) for a,b in zip(w,w[1:]))
    return w[0]

def replay(ps):
    alphabet = range(1,7)
    S = {w for w in product(alphabet,repeat=4)
           if admissible(w,ps) and apex(w)==4}
    ans = [len(S)]
    while S:
        C = {v for w in S for a in alphabet for v in (w+(a,), (a,)+w)}
        S = {w for w in C if admissible(w,ps) and apex(w)==4}
        ans.append(len(S))
    return ans

assert replay((3,5,7,11,13,17)) == [
 18,18,24,40,76,80,46,66,94,140,96,140,202,
 144,78,80,118,68,60,70,42,34,24,12,10,0]
assert len(replay((3,5,7,11))) == 31
assert len(replay((3,5,7,11,13))) == 27
```

Completeness holds by induction: full admissibility implies parent admissibility, and the [0,4] bound forces at least one hot parent. Once the maximum drops to 3 it can never increase. This does not rule out heights 2 or 3, unrestricted gaps, or the infinite wall from prime 2.