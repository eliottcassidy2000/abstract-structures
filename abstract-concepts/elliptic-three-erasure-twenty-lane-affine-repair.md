# Twenty elliptic trace lanes withstand three erasures

Euler's [cut-space construction](https://github.com/eliottcassidy2000/math/blob/53a29aa43054a9b918a53cf03a2319315203f3fc/research/euler-elliptic-nine-cm-three-erasure-cut-bank.md) gives the unconditional interval 18–25 for the full nine-CM multiquadratic trace bank. A different construction lowers the upper endpoint to **20**. No rearranged bank of size 18 or 19 is excluded here.

Start with the exact lane masks from the [sixteen-point affine plane](https://github.com/eliottcassidy2000/abstract-structures/blob/00442b3743b511ba772476ad5cc694ecd4676622/abstract-concepts/elliptic-affine-plane-two-erasure-and-third-failures.md):
```
401,33,65,1,34,18,258,194,68,132,20,292,8,328,168,24
```
Adjoin **128, 256, 112, 15**, using the same CM coordinate convention. Direct elimination verifies all 1,140 triple deletions: the survivors span nine dimensions and the split survivors for each named CM character span eight. The following full proof by finite replay also shows that **four additions are necessary if those original sixteen lanes are retained**.

An erasure that touches any new lane removes at most two old lanes and is automatically handled. For erasures of three original lanes, the only obstructions are the 144 pairs of a named CM hyperplane and a failing deletion inside it. For each pair, the surviving split rank is seven, so take a functional eta vanishing on the remaining split lanes and independent of the named chi. A new lane v repairs the obstruction exactly when chi(v)=0 and eta(v)=1. The repair problem is therefore an ordinary set cover on 144 requirements. The replay below generates all requirements from the actual rank defects, tests that no three additions cover them, and independently verifies the four additions by rank. This concerns cofinite Frobenius traces and rational isogeny, not BSD or finite local samples.

```python
from itertools import combinations
from functools import lru_cache

old = [401,33,65,1,34,18,258,194,68,132,20,292,8,328,168,24]
extra = [128,256,112,15]
forms = [1 << i for i in range(9)]
def dot(x, y): return (x & y).bit_count() % 2
def rank(xs):
    piv = {}
    for x in xs:
        while x and x.bit_length() in piv:
            x ^= piv[x.bit_length()]
        if x:
            piv[x.bit_length()] = x
    return len(piv)

requirements = []
for chi in forms:
    T = [v for v in old if not dot(v, chi)]
    for deleted in combinations(T, 3):
        remaining = [v for v in T if v not in deleted]
        if rank(remaining) == 8:
            continue
        assert rank(remaining) == 7
        eta = next(e for e in range(1,512) if e != chi and
                   not any(dot(e, v) for v in remaining))
        requirements.append((chi, eta))
assert len(requirements) == 144
masks = {v: sum(1 << i for i,(c,e) in enumerate(requirements)
                if not dot(v,c) and dot(v,e))
         for v in range(1,512) if v not in old}
by_bit = [[m for m in masks.values() if m >> i & 1]
          for i in range(len(requirements))]
@lru_cache(None)
def cover(need, budget):
    if not need: return True
    if not budget: return False
    i = min((i for i in range(len(by_bit)) if need >> i & 1),
            key=lambda i: len(by_bit[i]))
    if budget == 1: return any(m & need == need for m in by_bit[i])
    return any(cover(need & ~m, budget-1) for m in by_bit[i])

assert not cover((1 << len(requirements))-1, 3)
bank = old + extra
for dead in combinations(bank, 3):
    stay = [v for v in bank if v not in dead]
    assert rank(stay) == 9
    assert all(rank(v for v in stay if not dot(v,c)) == 8 for c in forms)
```
