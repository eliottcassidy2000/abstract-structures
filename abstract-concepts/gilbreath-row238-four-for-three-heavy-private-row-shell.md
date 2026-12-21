# Four-for-three exchange shell with one heavy private row

In the [109-paid-class row-238 bank](https://github.com/eliottcassidy2000/math/blob/1436eeb8247a950a5bcb06fe78124cc1eb88cbeb/research/shannon-gilbreath-row238-109-prime-three-for-two.md), delete three rows with exactly two private holes each and one row with **at least four** private holes. Keep the three small old phases fixed; allow reuse of any deleted prime, arbitrary new prime sizes, and reassignment of the four old singleton channels. Over **295,260** deletion sets the minimum number of holes after three replacements is **six**. This includes [Hardy's exactly-four-private shell](https://github.com/eliottcassidy2000/math/blob/24897ced4af318954042e7d145830e86556975c5/research/hardy-gilbreath-row238-four-for-three-nine-private-holes.md) and adds **170,940** sets with five or more private holes on the heavy row. At this shell, simply summing the three largest class sizes permits four holes; the actual union test excludes it.

Exact sharpness: delete (19,5),(229,114),(293,151),(373,354), then restore the first three. The residual is {1822,1846,2592,2650,3546,3666}. This is a local exchange census, not a global exclusion of 108 classes.

## Replay

Use F, flex, U, Q, base, prime from the pinned bank. Private holes are relative to both the paid rows and the three fixed little old rows. A class covering more than one remaining offset has prime dividing half a difference; arbitrary singleton options cover the other possibility. Labels -1,-2,-3 below represent distinct fresh primes beyond the window, whose singletons may target any unused holes.

```python
from itertools import combinations
from collections import defaultdict
names={p:i for i,(p,r) in enumerate(F)}
M=defaultdict(list)
for u in sorted(U):
    if any(u%p==r for p,r in flex[:3]): continue
    a=tuple(i for i,(p,r) in enumerate(F) if u%p==r)
    if len(a)<=4: M[a].append(u)
light=[i for i in range(len(F)) if len(M[(i,)])==2]
heavy=[i for i in range(len(F)) if len(M[(i,)])>=4]
assert (len(light),len(heavy))==(37,38)
P=[p for p in range(3,2242,2) if p not in base and prime(p)]
blocked={p:{q%p for q in Q} for p in P}
factors=[[] for _ in range(2242)]
for p in P:
    for j in range(p,2242,p): factors[j].append(p)
count=0; relaxed=10**9
for B in combinations(light,3):
    for h in heavy:
        D=tuple(sorted((*B,h)))
        R=sum((M[T] for k in range(5) for T in combinations(D,k)),[])
        options=defaultdict(int)
        for i,j in combinations(range(len(R)),2):
            for p in factors[abs(R[i]-R[j])//2]:
                if p in names and names[p] not in D: continue
                r=R[i]%p
                if r not in blocked[p]: options[p,r]|=(1<<i)|(1<<j)
        a=sorted(((m.bit_count(),p,m) for (p,r),m in options.items()),reverse=True)
        a += [(1,-j,0) for j in (1,2,3)]
        count+=1
        relaxed=min(relaxed,len(R)-sum(z[0] for z in a[:3]))
        need=len(R)-5
        for i,(c,p,m) in enumerate(a):
            if 3*c<need: break
            for j in range(i+1,len(a)):
                d,q,n=a[j]
                if c+2*d<need: break
                if p==q: continue
                for e,r,o in a[j+1:]:
                    if c+d+e<need: break
                    if r==p or r==q: continue
                    assert (m|n|o).bit_count()+(p<0)+(q<0)+(r<0)<need
assert count==295260 and relaxed==4
survive=[(p,r) for p,r in F if p!=373]+[tuple(z) for z in flex[:3]]
assert {u for u in U if all(u%p!=r for p,r in survive)}=={
    1822,1846,2592,2650,3546,3666}
```

This does not cover two heavy rows or patterns involving several three-private rows and a heavy one. Nor does a composite fence certify the primality of its marks.
