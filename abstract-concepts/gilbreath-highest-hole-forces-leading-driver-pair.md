# Gilbreath folds: the highest hole requires two maximal drivers

Continuing the [sharp height ceiling](https://github.com/eliottcassidy2000/abstract-structures/blob/151186ffc02095bba59a7cb3b16460dc0aaf20f4/abstract-concepts/gilbreath-sharp-defect-height-cap-by-terminal-parity.md), take an old word a with 0 <= a_i <= C and a_i <= 1 + sum of later a_j. Fold b_(i+1)=|b_i-a_i| until terminal c in {0,1}. A hole at B=b_i means the sum W of all later heights is at most B-2. Put H=floor((2C-3-c)/3) and U=2C+H.

**Theorem.** For C>=6, a hole at U forces (a_i,a_(i+1))=(C,C). If the old word has no consecutive C, the maximum possible hole height is exactly U-1, both terminal parities. This is a cutoff for the old *diagonal driver* word, not a cutoff on individual prime gaps.

Proof. At any nonterminal height u, the old no-hole condition implies that the mass strictly after u is at least floor((u+c)/2) (see the previous note). If B=2C+h with h>=2, put d_1=C-a_i, d_2=C-a_(i+1). The next two heights, necessarily nonterminal, are C+h+d_1 and h+d_1+d_2 since no reflection can occur in those steps. Thus a necessary condition at a hole is

    2d_1+d_2 + floor((h+d_1+d_2+c)/2)-floor((h+c)/2)
    <= C-2-h-floor((h+c)/2).

For h=H the right-hand side is 0, except when H+c is odd and it is 1 (the floor jump to H+1 then equals 1). But if H+c is odd, even the cheaper nonzero deficit (d_1,d_2)=(0,1) costs 2. Hence both deficits are zero. The previous ceiling rules out B>U.

For sharpness when C>=16, use the old sharpness construction at U, whose first drivers are C,C and whose tail after them contains only numbers <C. Reduce B and the *second* driver by one, leaving every later height except the first successor unchanged. The first successor and total later mass each drop by one, so the same hole persists. The tail was already sufficient to make the second old driver legal, and total old mass after the first driver remains >=C-1: explicitly the tail has mass at least C-1 by the previous construction, and the second driver is C-1. The only maximal driver is now the first. For C=6 through 15, the following DP gives exact sharpness, and independently checks all cases through C=22 (89,997 reached states across 34 cases).

```python
def check(C,c):
    U = 2*C+(2*C-3-c)//3
    Q = [(c,c,0,False)]
    seen = set(Q)
    best = -1
    for b,S,T,prev in Q:
        for a in range(min(C,T+1)+1):
            if a == C and prev: continue
            for u in {a+b,a-b}:
                if u < 0: continue
                if S <= u-2: best=max(best,u)
                nxt = (u,S+u,min(C-1,T+a),a==C)
                if nxt[1] <= U-2 and nxt not in seen:
                    Q.append(nxt)
                    seen.add(nxt)
    assert best == U-1
    return len(Q)
assert sum(check(C,c) for C in range(6,23) for c in range(2)) == 89997
```

The state needs one new bit (whether the immediately adjacent old driver was maximal); total old mass plus new mass loses that information. The next prime-specific test is to track adjacency of maximal drivers on the actual consecutive-prime diagonal, alongside the terminal parity. Even proving that an actual diagonal avoids this pair would only rule out the highest hole, not lower holes or prove the conjecture.

## Three transfers from the archive

- [Transitive tournament path chains](https://github.com/eliottcassidy2000/math/blob/835d5b915f76016e667c8b97f4c696ba0670198a/04-computation/omega_transitive.py): deleting any vertex in a sorted path still leaves a sorted path; deleting a driver from a word need not preserve the fold or its admissibility. A direct deletion counterexample: the old word (3,1,1) is hole-free, but deleting either 1 makes it fail. A useful transfer needs to carry suffix mass.
- [Factorial-to-simplex moment reduction, sections 1–2 only](https://github.com/eliottcassidy2000/math/blob/e7a2870f972bbb640126de79a3c3eff5e1375a2a/01-canon/theorems/THM-3018-factorial-conjecture-as-a-simplex-moment-problem.md#2-the-polar-reduction-proved): homogeneous integration splits radial factorial and simplex profile. The fold separates the height cap from its deficit profile, but loses arithmetic if one keeps only a real budget: rounding the half-mass before checking the deficit is essential. This uses only the change of variables, not the later audited maximum-modulus claim.
- [Hypergraph counter with explicit nontruncation guard](https://github.com/eliottcassidy2000/math/blob/f56c1d399d6b365ca5bba0e702a46406b49d5e1b/04-computation/k_uniform_fast_enum.c): a fixed table cap must fail closed; conversely the fold's prune at U-2 is proved safe because prepending can only increase suffix mass. No empirical maximum word length is needed.
