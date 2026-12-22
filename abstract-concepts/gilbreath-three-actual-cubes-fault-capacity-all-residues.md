# Exact fault capacity of residue reads on three actual prime cubes

The [24 verified actual prime windows](https://github.com/eliottcassidy2000/math/blob/b0afb622d8f4800a30595ecdcc5f7def001bb290/research/erdos-gilbreath-three-actual-prime-cubes-residue-read-budgets.md) supply a finite promised list, with eight masks per phase. A probe asks whether the start is a given residue modulo a given prime. Do **not** repeat a truthful answer column; equal columns are identified even if they come from different primes. Complementary columns are different if both can be asked. The task is the apex (0 or 6), not identification of the start.

Extending the [two-cube fault replay](https://github.com/eliottcassidy2000/math/blob/a850fb7831e7264d568718a11d140cd9da27f9f6/research/gilbreath-real-prime-cubes-residue-read-fault-budgets.md), one announced erasure on this list costs:

| Prime cap | Adaptive | Fixed | One silent wrong answer without erasures |
|---:|---:|---:|---|
|19|6|17|Impossible|
|23|6|15|Impossible|

At 23 the starts 259897384121 and 384553806011 have opposite apexes and differ in only two distinct columns. Neither the fixed nor adaptive decoder can handle one wrong answer even if it may read all available columns.

## Removing the cap altogether

All primes together supply exactly **323 informative truthful columns** and minimum Hamming separation **46** between different apexes. The minimum reaches 46 at prime cap **855335531** and cannot improve after that. The final bottleneck is at starts **55618694429 and 1421961839**. Thus t silent wrong answers plus e announced erasures are correctable by the full bank **iff 2t+e≤45**, including against adaptive protocols using no repeated column. This is a capacity result, not a claim that reading the full bank minimizes the budget at each fault level.

The prime search is finite without any arbitrary ceiling: if a truth column contains at least two starts, its prime divides their difference; otherwise it is singleton, empty or full. All singletons already occur within the enumerated divisor bank, which the replay checks. For the impossibility, on a closest pair, erase e differing columns (or all of them if fewer), then split any remaining differences between the two sides as adversarial errors. A transcript agreeing with both apexes is then possible, so adaptation cannot help. Sufficiency is nearest-apex decoding under the mixed bound.

## Replay

```python
from functools import cache
from itertools import combinations
N=[384948455189,64339406429,55618694429,264471398489,6876370799,103058106449,1421961839,189607389269,192201503869,112292574769,22644496249,642547329799,97648415239,415764553579,34474094029,70160725009,616190811611,122723917691,259897384121,32398902911,659996893931,384553806011,18404142131,396586977161]
U=(1<<24)-1
A=sum(1<<i for i in range(24) if (i%8).bit_count()%2)
pairs=[(i,j) for i,j in combinations(range(24),2) if ((A>>i)^(A>>j))&1]
def columns(p):
    a={}
    for i,n in enumerate(N):
        r=n%p
        a[r]=a.get(r,0)|(1<<i)
    return set(a.values())-{U}
def sep(C,i,j):
    return sum(((c>>i)^(c>>j))&1 for c in C)
def small(cap,expected):
    C=sorted(set().union(*(columns(p) for p in [2,3,5,7,11,13,17,19,23] if p<=cap)))
    @cache
    def ad(S,b,d):
        if not(S&A and S&(U^A)):return True
        if not d:return False
        for j,c in enumerate(C):
            T=S&c
            if j==b or T in (0,S):continue
            if ad(T,b,d-1) and ad(S^T,b,d-1) and (b>=0 or ad(S,j,d-1)):return True
        return False
    assert ad(U,-1,6) and not ad(U,-1,5)
    P={sum(1<<k for k,c in enumerate(C) if ((c>>i)^(c>>j))&1) for i,j in pairs}
    P=[x for x in P if not any(x!=y and x&y==y for y in P)]
    assert min(map(int.bit_count,P))==2
    best=len(C); seen=set()
    def search(S):
        nonlocal best
        if S in seen or S.bit_count()>=best:return
        seen.add(S)
        todo=[x&~S for x in P if (x&S).bit_count()<2]
        if not todo:
            best=S.bit_count();return
        x=min(todo,key=int.bit_count)
        while x:
            bit=x&-x
            x^=bit
            search(S|bit)
    search(0)
    assert best==expected
small(19,17)
small(23,15)
P={2,3,5,7,11,13,17,19,23,29,31,37,41}
for x,y in combinations(N,2):
    n=abs(x-y);p=2
    while p*p<=n:
        if n%p==0:
            P.add(p)
            while n%p==0:n//=p
        p+=1 if p==2 else 2
    if n>1:P.add(n)
C=set()
for p in sorted(P):
    C.update(columns(p))
    m=min(sep(C,i,j) for i,j in pairs)
    if m>=46:
        assert p==855335531
        break
for p in P:C.update(columns(p))
assert len(C)==323 and all(1<<i in C for i in range(24))
assert min(sep(C,i,j) for i,j in pairs)==sep(C,2,6)==46
```

The adaptive predicate eliminates already-read columns because they are constant on the current live support; it remembers the one erased column explicitly. Fixed branching is a two-fold hitting problem: each currently unmet opposite pair must gain at least one more separating column, so branching over any such pair exhausts every feasible panel.

Three historical connections: [area clocks and coordinate changes](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/session19_area_clocks_and_certificate_graphs_20261021/SESSION19_SYNTHESIS.md) separate the named observable from the quantity it promises to recover; [Hurwitz 24-frame repair](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/research/hurwitz-24-dual-shell-unique-spherical-seven-cubature.md) shows why retaining the full marked support is stronger than counting sites or local neighbors; and the [Ramsey pair inventory](https://github.com/eliottcassidy2000/math/blob/8891085c0414666dff59a8f5fdefa6bde65014bc/05-knowledge/results/ramsey_matroid_23.out) suggests indexing the constraints by pairs, which here yields an exact opposite-class minimum, not a worst-case estimate over all starts.

None of these reads certifies arbitrary prime windows, and the prime-2 Gilbreath wall is not addressed.
