# Two skipped sites invert a parity contraction, sharply on large wheels

The [endpoint-preserving repair](https://github.com/eliottcassidy2000/abstract-structures/blob/6815dfddd89c26d37d52da1b187b521b133c9353/concepts/exact-vs-noisy-traces/weighted-four-phase-wheel-matcher.md) gives an upper bound of one extra pair per defect at fixed span. Here is a local inverse on the recurrent greedy trace. It proves the initial slope is actually attained for every sufficiently large prime wheel and exhibits an initial interval of equality through the 23-wheel. It does not assert that the interval ends at the exhibited point.

The greedy endpoint residue word is 0011 cyclically, with 0 and 1 denoting the two odd classes mod 4. In any greedy gap whose endpoint class changes, all skipped survivors have the source class. If there are s skipped survivors, insert any 2r of them in order, 0≤r≤floor(s/2). The new gap-bit word is 0 repeated 2r times followed by 1; its target word is the alternating word beginning with 1. Exactly r mismatches occur. The endpoints and the subsequent phase are unchanged. Thus insertions in different greedy gaps are independent.

If a recurrent lap of spatial length 2W (W the primorial) has L greedy pairs, and H is the sum of floor(s/2) over its change-of-class gaps, then every 0≤j≤H gives a one-lap witness with L+j pairs and j defects. Mixing repeated laps yields every intermediate asymptotic defect fraction between 0 and H/(L+H). The line S/n=(2W/L)(1−E/n) is optimal there by the repair theorem and the zero-defect asymptotic slope. This certifies *part of* the first face without solving the rest of the weighted problem. For instance, at wheel 2310 the general weighted frontier reaches 46 defects per lap on the same line, while this operation by itself constructs 14. Compare the [weighted four-state table](https://github.com/eliottcassidy2000/abstract-structures/blob/4edc52fc179ef55b1db82f6c8edfe275195b29e2/abstract-concepts/half-gap-wheel-defect-frontier-four-state-lap-transfer.md).

## Every sufficiently large wheel has an insertion
Put the desired nine-bit pattern 0011|00001 on increasing even offsets, choosing all nine offsets divisible by 3·5·7, with the required mod-4 bits relative to a starting residue 1 mod 4. The pattern is admissible: a single residue is used at 3,5,7, and at most nine at any larger odd prime. Assign a distinct prime exceeding the diameter and 9 to each unwanted even offset between the first and last desired offsets. Set the start to make those unwanted offsets zero at their assigned primes. A desired offset cannot also be zero there because no nonzero offset difference reaches the prime. At every other wheel prime pick a start residue avoiding the desired offsets. CRT gives a block of consecutive wheel survivors, on every wheel containing the finite bank of assigned primes. The first four bits reset the clean greedy state to request bit 0; from the second 0 of the remaining block it crosses to the final 1, skipping two zeros. This yields at least one insertion on every such recurrent wheel.

## Through prime 23: exact certified intervals
Rows give last wheel prime, W, L, H, and the number of eligible gaps with at least two skipped survivors. Spatial lap is 2W.
```
7 210 30 2 2
11 2310 314 14 14
13 30030 3578 232 228
17 510510 55774 4920 4692
19 9699690 988242 102096 96130
23 223092870 21542138 2425000 2267694
```
In particular the first linear face through 23 extends at least to 2,425,000 defects in one lap, about 10.12% of the resulting paired gaps. Use [the clean reset and 23-wheel recurrence](https://github.com/eliottcassidy2000/math/blob/a7cd04c6ea0e5e9df79cbb755cae60e1b5a72306/research/hardy-gilbreath-alternating-half-gap-wheel-through-23-streaming.md) to certify that a scan of the second lap reads only the recurrent trace. Minimal replay (j indexes x=2j+1):
```python
from math import prod
P = [2,3,5,7,11,13,17,19,23]
def scan(y):
    pp = [p for p in P if p <= y]
    W = prod(pp)
    base = W if y < 23 else W//23
    keep = bytearray(b'\x01')*base
    for p in pp[1:]:
        if y == 23 and p == 23: continue
        i = (p-1)//2
        keep[i::p] = bytes(1+(base-1-i)//p)
    unit = [i for i,b in enumerate(keep) if b]
    phase = skipped = L = H = spots = 0
    for t in range(2*(W//base)):
        for i in unit:
            j = t*base+i
            if y == 23 and (2*j+1)%23 == 0: continue
            if (j&1) != phase//2:
                skipped += 1
                continue
            if j >= W and phase%2 == 0:
                L += 1
                H += skipped//2
                spots += skipped >= 2
            phase = (phase+1)%4
            skipped = 0
    return W,L,H,spots
expected = [[210,30,2,2],[2310,314,14,14],[30030,3578,232,228],[510510,55774,4920,4692],[9699690,988242,102096,96130],[223092870,21542138,2425000,2267694]]
for y,e in zip(P[3:],expected):
    assert list(scan(y)) == e
```

## Archive draws
- [Tournament anti-evaluation](https://github.com/eliottcassidy2000/math/blob/a9ff543d5627cf22ef4e29dd49bbe0badc7d866f/01-canon/theorems/THM-061-anti-evaluation.md): reversing the entire path gives a genuine bijection at the paired signed specialization. Similarly the opposite starting phase for our finite lower bound is obtained by reversing and negating the whole strip, not by silently swapping isolated signs.
- [Logistic bifurcation notebook](https://github.com/eliottcassidy2000/math/blob/68d2c085f67b6edc82e342765402b9922f3b2baa/05-knowledge/results/dynamics_chaos_23.out): a phase cycle can change as a parameter moves; here the insertions do not bifurcate the old greedy period, because they advance the phase by exactly two gap positions.
- [Beatty–Pell crossover](https://github.com/eliottcassidy2000/math/blob/57d1d8e6b6ef1501bc5a09d23d9e41095c846e8a/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): a visible token forgets the address and carry. Our endpoint token says which shore a gap crosses but the number of skipped sites is the extra datum that prices invertibility.

The interval of equality is a wheel theorem. Neither it nor the local inverse reconstructs integer Gilbreath heights or proves the Hardy–Littlewood cancellation estimate.
