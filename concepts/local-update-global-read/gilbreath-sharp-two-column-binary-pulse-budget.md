# Sharp two-column cooling with a binary right-hand driver

This sharpens [the polynomial pulse budget](https://github.com/eliottcassidy2000/math/blob/12d624a2810b5c2ec4f76a0d9bd2d9fdf4f6c1fb/research/gauss-gilbreath-polynomial-leftward-cooling-pulse-budget.md) in width two. Use the simultaneous update (a,b) → (|a−b|, |b−d|), where d∈{0,1}. A pulse means d=1.

**The sharp worst-case pulse count is 2(H−1)** for nonnegative integer starting heights at most H, independently of the number and placement of d=0. Let M≥2 be the current maximum. No update increases it. If M survives a pulse, it survives only at the left site: the right site immediately falls below M. The input pair was then either (0,M) or (M,0), so the output pair is either (M,M−1) or (M,1). In both cases one more update, whether zero or one, reduces the maximum below M, since the right site is strictly between 0 and M. Thus at most two pulses are charged per lost height. Starting at (H,0) with all-one drive attains the bound: the right site alternates 0,1 and the left site loses one on every second pulse until binary.

**A lower bound at every width:** start the far left site at H and the other k−1 sites at zero, with the right driver fixed to one. The binary neighbor of the far left site at time t is C(t,k−1) modulo 2, by the Pascal recurrence (including k=1, where it is the driver). Thus the far left first cools at one plus the time of the (H−1)-th t whose binary digits contain all 1-bits of k−1. In particular for dyadic k this lower bound is exactly k(H−1) pulses. This does not prove the matching upper bound at larger dyadic widths. H=1 is already binary.

**Finite check.** To measure an exact pulse budget at bounded heights, close the surviving states under any number of zero steps before applying the next one step. Discard binary states, an absorbing set. Widths 1–10 at H=2 give k, widths 1–7 at H=3 give 2k. At H=4 and widths 1–6 the budgets are 3,6,7,12,13,14. The following checks the bounded claims, not a formula for larger k.

```python
from itertools import product
def budget(H,k):
    S={a for a in product(range(H+1),repeat=k) if max(a)>1}
    def f(a,b): return tuple(abs(x-y) for x,y in zip(a,a[1:]+(b,)))
    n=0
    while S:
        Q=list(S)
        for a in Q:
            b=f(a,0)
            if max(b)>1 and b not in S:
                S.add(b)
                Q.append(b)
        S={b for a in S if max(b:=f(a,1))>1}
        n+=1
    return n
assert [budget(2,k) for k in range(1,11)]==list(range(1,11))
assert [budget(3,k) for k in range(1,8)]==list(range(2,15,2))
assert [budget(4,k) for k in range(1,7)]==[3,6,7,12,13,14]
```

This is a finite control and transfer theorem. The driver must actually stay integer-binary over the window. Full Euler coverage, or having a binary parity shadow, does not supply that condition on prime gaps.

- [Tournament vertex link](https://github.com/eliottcassidy2000/math/blob/3ab225f2b051f55b41ed389088c20fb6ae5b6cd7/01-canon/theorems/THM-290-beta1-beta3-seesaw-proof.md): use the link construction to keep the marked incidence, not the speculative topological conclusion of that note; in the present problem the location of the rightmost high value changes the pulse effect.
- [Lonely Runner beat puncture](https://github.com/eliottcassidy2000/math/blob/5267f9a8281e5bedcc49c42ce3940bbb75b8169d/01-canon/theorems/THM-1192-all-pairs-beat-puncture-law.md): replace a loose aggregate allowance by a forced local event.
- [Singleton–triangle return grammar](https://github.com/eliottcassidy2000/math/blob/fe463f2d252e60d8995dfb4d5ad279f2cd89c820/05-knowledge/results/session184_proof_frontiers_20261104/spectrum/PROOF.md): certify finite-state exhaustion without claiming a proof at unbounded width.
