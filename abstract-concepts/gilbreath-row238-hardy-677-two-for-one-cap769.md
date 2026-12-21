# The unique two-for-one patch to the Hardy 677 fence

In the pinned [Hardy cap-677 bank](https://github.com/eliottcassidy2000/math/blob/9bc8fe0d6d99237452bebef049ef8c9f0983a67f/research/hardy-gilbreath-row238-rephased-integer-fence-cap677.md), remove (619,105) and (653,477), and add (769,524). Reassign the four old singleton primes, in increasing order, to 558, 3742, 4408, 4438. The new bank has **110 paid primes at cap 769**. Keep Hardy's 111-prime bank for the smaller cap 677. The unrestricted cardinality bracket becomes [96,110]; the rephased cap bracket stays [607,677] after [Littlewood's lower exclusion](https://github.com/eliottcassidy2000/math/blob/c0b6fa542aebd0759d25ee74675cb6a3c4807f9f/research/littlewood-gilbreath-row238-nine-leaf-integral-cap-cuts.md). This does not improve the [separate fixed cap-727 construction](https://github.com/eliottcassidy2000/abstract-structures/blob/864bc764930f4f77da5da4fbe2d780cd26714d2e/abstract-concepts/gilbreath-row238-integral-fence-switches-683-and-727.md).

## Exact uniqueness in the two-for-one neighborhood

Keep the little old phases at 61,71,809 as in Hardy's bank; only delete two paid guards, add a previously unused prime, and freely reassign the four large old singleton guards. Let R be the residual offsets following removal. The two removed rows determine R: include exactly those offsets whose prior owners were both in the deleted pair, those with just one owner in the pair, and the four original singleton holes. A replacement prime must cover at least |R|−4 such offsets in one residue avoiding every mark. All pairs leave at least six offsets. Thus the new prime must be at most 2241, since the even offsets in [0,4482] cannot share a residue modulo a larger odd prime.

```python
# Q, x, rigid, base, prime, F and flex from Hardy's pinned replay.
from itertools import combinations
from collections import Counter
U = sorted(d for d in range(0,4483,2) if d not in Q
           and all((x+d)%p for p in rigid))
rows = F+flex[:3]
owners = {u: frozenset(i for i,(p,r) in enumerate(rows) if u%p==r) for u in U}
used = base | {p for p,r in F}
free = [p for p in range(2,2242) if p not in used and prime(p)]
blocked = {p: {q%p for q in Q} for p in free}
out=[]
for i,j in combinations(range(len(F)),2):
    deleted={i,j}
    R=[u for u in U if owners[u]<=deleted]
    assert len(R)>=6
    for p in free:
        for r,c in Counter(u%p for u in R).items():
            if r not in blocked[p] and len(R)-c<=4:
                out.append((F[i],F[j],(p,r),[u for u in R if u%p!=r]))
assert out==[([619,105],[653,477],(769,524),[558,3742,4408,4438])]
paid=[(p,r) for p,r in F if p not in (619,653)]+[(769,524)]
old=[(p,(-x)%p) for p in [2]+rigid]+flex[:3]+list(zip(
    [5897,2628827,2702879,63968039],[558,3742,4408,4438]))
allrows=paid+old
assert len(paid)==110 and len(allrows)==len(dict(allrows))
assert all(prime(p) and 0<=r<p and all(q%p!=r for q in Q) for p,r in allrows)
assert all(any(d%p==r for p,r in allrows) for d in range(4483) if d not in Q)
z,M=0,1
for p,r in allrows:
    z+=M*((-r-z)*pow(M,-1,p)%p)
    M*=p
assert len(str(M))==309
assert z>max(dict(allrows))
assert all((z+r)%p==0 for p,r in allrows)
```

Uniqueness here is for this specified local patch with an unused prime. It is not uniqueness of a fence at either budget. The CRT computation makes each nonmark composite and does not make the marks prime.
