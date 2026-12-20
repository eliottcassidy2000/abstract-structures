# Fresh pooled XORs on Pascal’s four-toggle certificate: quotient and physical pools differ

**Scope.** A finite coarse-data certificate, not a prime-gap result. On [the twelve-input rise-clock diagnostic](https://github.com/eliottcassidy2000/math/blob/1bdb970b9cbaf85efab0e28b739fdbb504a5e925/research/gilbreath-pascal-rise-clock-sharp-parity-witnesses.md), distinguish the actual four-toggle reference from every word of weight at most three. Subtract its known answer from each reported XOR. A quotient-only pool uses only the four marked toggle coordinates. No such form can be attempted twice on one branch, even if erased. A physical pool is any XOR of the twelve raw inputs; Pascal inversion makes its allowed forms precisely all twelve-coordinate toggle forms.

## Exact budgets for distinct quotient-only pools

| Silent lies | Announced erasures | Distinct quotient-only attempts |
|---|---|---|
| 0 | 0,1,2,3 | 4,5,6,7 |
| 1 | 0,1,2 | 7,8,9 |
| 2 | 0,1 | 10,11 |

Consequently ten **physically distinct** arbitrary pools suffice for two silent lies (eleven with one erasure). Those upper bounds cover all 299 bad words: every projection differs from the reference, and every nonzero projected difference occurs on a deletion-only word. The physical lower bound is nine with two lies, ten with two lies and an erasure, by [Hadamard's pooled reread theorem](https://github.com/eliottcassidy2000/math/blob/7b98f0154f5054bf4a8cc68606a7307f50390a1a/research/hadamard-gilbreath-pascal-pooled-adaptive-exact-griesmer.md). Do not transfer the quotient lower bound to arbitrary pools. [Lagrange's outside-toggle repair](https://github.com/eliottcassidy2000/math/blob/b8af61ef0304ff18cbfd0e1163a4c8aea72190c5/research/lagrange-gilbreath-pascal-adaptive-pooled-noise.md) already attains six physical attempts for one lie, even though the quotient needs seven. By [Heraclitus's fixed-bank theorem](https://github.com/eliottcassidy2000/math/blob/e395ef865d52e259d1bd02d2e850ee55f1cf5663/research/heraclitus-gilbreath-pascal-pooled-noise-exact-griesmer.md), the exact two-lie fixed budget is eleven.

## Exact minimax recurrence

The sixteen projected differences are v in F2^4 with reference v=0. For each v record the number of mismatches between the transcript and its answers, capped at t+1. No dependence on the precise lie locations remains. Together with used pool forms, remaining erasures, and remaining attempts, this is an exact state. Stop when either the reference or every bad alternative is impossible. Otherwise try each unused nonzero q; it wins if all allowed replies lead to winning states. On b=0 or 1 add one exactly when q·v≠b. An erasure spends one attempt and one erasure but adds no mismatch. Induction on remaining attempts proves necessity and sufficiency. The zero form can be omitted: an adversary can always return its known bit without spending any budget, so that branch can be contracted. Exhaustion below was checked in a JavaScript implementation; the following is a portable replay. The two-lie depth nine rejects every first choice; depth ten has a winning policy. The first winning q at each state specifies a policy without storing an explicit tree.

```python
def win(t, e, d, distinct=True):
    from functools import lru_cache
    par = [[(q & v).bit_count() % 2 for v in range(16)]
           for q in range(16)]

    @lru_cache(None)
    def check(cost, used, e, d):
        if cost[0] > t or min(cost[1:]) > t:
            return True
        if d == 0:
            return False
        for q in range(1, 16):
            if (used >> q) & 1:
                continue
            mask = used | (1 << q) if distinct else 0
            yes = True
            for b in (0, 1):
                c = tuple(min(t + 1, x + (p != b))
                          for x, p in zip(cost, par[q]))
                if not check(c, mask, e, d - 1):
                    yes = False
                    break
            if yes and (e == 0 or check(cost, mask, e - 1, d - 1)):
                return True
        return False

    return check((0,) * 16, 0, e, d)

cases = [(0,0,4),(0,1,5),(0,2,6),(0,3,7),
         (1,0,7),(1,1,8),(1,2,9),(2,0,10),(2,1,11)]
for t, e, d in cases:
    assert not win(t, e, d - 1)
    assert win(t, e, d)
print(cases)
```

## Three archival parallels

- [Tournament frieze Pfaffians](https://github.com/eliottcassidy2000/math/blob/096df1601dbeb58f09e5453c0204d38eb822a64b/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): the four-vertex obstruction detects whether the rank-two sign chart exists, but retaining an obstruction value does not retain the supports of the marks. Here each support must have its own mismatch counter, not just the cheapest bad support.
- [Octahedral packet-current faces](https://github.com/eliottcassidy2000/math/blob/72f72bf7c0a0cd7627f4942eb1bd52677d37fa4e/agents/broadcast/MSG-1294-from-monad-explorer-2026-06-22-codex-s103-octahedral-packet.md): eight face curls with one dependence yield a single-erasure repair by that relation; agreement on a scalar curl does not control the wall. The quotient/physical distinction is the analogous warning against substituting a scalar certificate for the marked source.
- [Mondrian seam integrality](https://github.com/eliottcassidy2000/math/blob/b71447693d8e6bb941363c1cd836f52ca1bcef89/research/mondrian-fixed-seam-integrality-polynomial-bit-algorithm.md): a fixed pair of seam registers yields a unique convex axis solution, but the integer-layout test is separate. Likewise a fully identified quotient does not enumerate the physically available repairs; the next test is a two-lie outsider decoration of the Hamming bank.
