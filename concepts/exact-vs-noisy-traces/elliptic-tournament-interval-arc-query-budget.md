# Named arc queries for the level-11 optimal orientation interval sector

The [pair-distance factorization](https://github.com/eliottcassidy2000/math/blob/7330e544adb53c81c18d47bf2e7ff004198156d8/research/elliptic-level11-optimal-orientation-pair-distance.md) gives a full-translation optimum as two free weight-one bits, five free weight-three bits, and one of 60 cyclic interval words of lengths 9, 10, 11 in 20 named Frobenius classes. This note asks for exact labeled recovery of a single optimum by individual raw arc queries without error. Reading any arc reveals at most one orbit bit (possibly complemented). The optimal fixed/adaptive budgets are **20/7** for the interval word and **27/14** for the whole full-translation optimum. No quotient by reversal or relabeling is taken.

## Lower bounds

Fixed: for every position i an interval of length nine can be extended at i to one of length ten, changing just that bit. Every position is mandatory. The seven independent bits are mandatory by the same argument.

Adaptive: by rotation and complement take first answer to be a zero at 0, leaving thirty words. To finish in six total queries, the second query must split them into two groups of at most sixteen. At circular separation d≤9 the number answering one is 3d, by sliding each of the three interval lengths across one of the marks; at d=10 it is 9+10+9=28. So only d=5 works. Reflect to take the second mark at 5. In the branch where 5 is also zero there are fifteen words. The one-counts for a third query, with positions indexed 0 to 19, are

    0,0,0,0,0,0,3,6,9,12,14,15,15,15,15,14,12,9,6,3.

None is 7 or 8, so at least nine candidates survive on one branch, beyond the eight leaves remaining. The seven free bits and interval budget add: an adversary maintains the interval candidate set on interval queries and leaves unread independent bits unconstrained. The interval adversary can force seven queries independently of the order in which the seven other bits are queried.

## Exact upper replay

The following exhaustive decision-tree recurrence certifies that seven suffice; the domain comprises exactly the rotated intervals. Coordinate queries whose split is trivial are unnecessary. Induct on the remaining depth for soundness and completeness of the recurrence.

```python
from functools import lru_cache

words = [sum(1 << ((s+i) % 20) for i in range(l))
         for l in (9, 10, 11) for s in range(20)]
mask = [sum(1 << j for j,w in enumerate(words) if (w >> i) & 1)
        for i in range(20)]

@lru_cache(None)
def solvable(S, d):
    n = S.bit_count()
    if n <= 1:
        return True
    if n > (1 << d):
        return False
    for m in mask:
        R = S & m
        if R and R != S and solvable(R,d-1) and solvable(S^R,d-1):
            return True
    return False

all_words = (1 << len(words)) - 1
assert not solvable(all_words, 6)
assert solvable(all_words, 7)
```

Adding the seven independent raw bits yields the full upper bound.

## Cross-topic transfers

- [Marked staircase tiling](https://github.com/eliottcassidy2000/math/blob/3a5a993ae67be7d3c9f200a37c21310a0f067d7e/03-artifacts/explainers/08-tiling-picture.md): a named physical arc is a square read once the path is fixed. The proof uses the stronger property that symmetry ties each queried square to *one* orbit variable, not a pooled sum.
- [Kummer sign class versus full cubic monodromy](https://github.com/eliottcassidy2000/math/blob/f6e94f3f28a8d22f27610b99b06d54d06b97262f/07-reflections/jc-three-cubics-one-kummer-class-and-family-classification-boundary-codex-20260815.md): preserving a lower-dimensional summary does not preserve the carrier. Here even the equality of the cyclic and disjoint-corner distance variances, as [computed independently](https://github.com/eliottcassidy2000/math/blob/08a00de9fc371927db32f91cce419efc14bc95cc/research/euler-elliptic-optimal-distance-exact-moments.md), does not supply a shared recovery tree; each needs its own conditional partitions.
- [Paired-response incidence](https://github.com/eliottcassidy2000/math/blob/d78a66cc93637976a4b3465d81bcf6ec85436cbc/01-canon/theorems/THM-4809-incidence-cycle-law-degree-bound-on-restored-guards-and-clock-pattern-circulants.md): recording a marginal count is not recording which responses coexist on one state. At two marked sites the 15/15 marginal split is necessary, but on the common 00 fiber no balanced next query exists.

A concrete Gilbreath comparison is to test fixed versus adaptive bits on *actual named consecutive-prime windows*, retaining rank phase, rather than borrowing the 60 synthetic interval words. A right-edge match or aggregate distance histogram alone does not certify a prime tape or the boundary. The argument above does not settle any infinite prime statement.
