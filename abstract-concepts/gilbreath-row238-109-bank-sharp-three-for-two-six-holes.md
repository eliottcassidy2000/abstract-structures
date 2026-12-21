# Shannon's 109-class fence: sharp six-hole barrier to another three-for-two exchange

The pinned [109-class rephased bank](https://github.com/eliottcassidy2000/math/blob/1436eeb8247a950a5bcb06fe78124cc1eb88cbeb/research/shannon-gilbreath-row238-109-prime-three-for-two.md) cannot be reduced to 108 by deleting any three paid rows and inserting any two, even allowing either new name to be a deleted prime at a different phase or an arbitrarily large prime. Keep the three small old phases fixed, and permit the four old singleton channels to be assigned afresh. Among **209,934** deleted triples, the best replacement leaves **six** holes before singleton assignments. This is exact for this bank only, not a new global lower bound. The current unrestricted cardinality bracket is **97–109**, using [Fermat's integral 96-exclusion](https://github.com/eliottcassidy2000/math/blob/4deeed469b56274379ae060a7265fce5a9b7b867/research/fermat-gilbreath-row238-cardinality96-integral-exclusion.md).

The two largest class sizes separately give only five holes on the worst triple. The exact pair union (one class per prime) gives six. Sharpness uses the deletion of (19,5),(23,7),(229,114) and reinsertion of the first two rows. What remains is {1488,1822,2650,3546,3666,3778}.

## Replay

Use Q, base, U, F, flex and prime from the pinned source. For each offset, keep all old covering names; an offset is exposed exactly when all those names were deleted. Since offsets are even and lie in [0,4482], a single class with at least two hits has prime p≤2241 and p divides half their nonzero difference. Include all such primes except the old observer primes and paid names not being deleted. To get a singleton when needed, arbitrarily large unused primes are available, and are never blocked by Q at a hole. Thus reducing to multisite masks plus free singletons is exact.

```python
from collections import defaultdict
from itertools import combinations
F=[tuple(row) for row in F]
fixed=[tuple(row) for row in flex[:3]]
idx={p:i for i,(p,r) in enumerate(F)}
groups=defaultdict(list)
for u in U:
    if any(u%p==r for p,r in fixed): continue
    support=tuple(i for i,(p,r) in enumerate(F) if u%p==r)
    if len(support)<=3: groups[support].append(u)
P=[p for p in range(3,2242) if prime(p) and p not in base]
factors=[[] for _ in range(2242)]
for p in P:
    for k in range(p,2242,p): factors[k].append(p)
blocked={p:{q%p for q in Q} for p in P}
count=0
relaxed=10**9
for D in combinations(range(len(F)),3):
    count+=1
    x,y,z=D
    R=sum((groups[s] for s in [(),(x,),(y,),(z,),(x,y),(x,z),(y,z),D]),[])
    M=defaultdict(int)
    for i,j in combinations(range(len(R)),2):
        for p in factors[abs(R[i]-R[j])//2]:
            if p in idx and idx[p] not in D: continue
            r=R[i]%p
            if r not in blocked[p]:
                M[p,r] |= (1<<i)|(1<<j)
    a=sorted(((m.bit_count(),p,m) for (p,r),m in M.items()),reverse=True)
    upper=sum(([c for c,p,m in a[:2]]+[1,1])[:2])
    relaxed=min(relaxed,len(R)-upper)
    assert len(R)-2>=6                           # two singleton primes
    assert not a or len(R)-a[0][0]-1>=6           # one class plus a singleton
    if len(R)-upper>=6: continue
    n=len(R)-5
    for i,(c,p,m) in enumerate(a):
        if 2*c<n: break
        for d,q,t in a[i+1:]:
            if c+d<n: break
            assert p==q or (m|t).bit_count()<n
assert count==209934 and relaxed==5
remaining=[(p,r) for p,r in F if p!=229]+fixed
assert {u for u in U if all(u%p!=r for p,r in remaining)}=={
    1488,1822,2650,3546,3666,3778}
```

Like [Cauchy's cap-769 result](https://github.com/eliottcassidy2000/math/blob/f7bfe47f480850fd7d352dc1c93de2bced5c371e/research/cauchy-gilbreath-row238-cap769-three-for-two-exact-barrier.md), this is an exchange obstruction for one starting bank. It does not eliminate new phases at 61,71,809, four-for-three moves, other 108-class banks, or prime adjacency. The arithmetic observes forced composite holes only.
