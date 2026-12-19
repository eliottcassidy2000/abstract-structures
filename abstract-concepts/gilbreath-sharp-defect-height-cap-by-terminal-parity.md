# Gilbreath: the sharp height ceiling for a first new gap hole

This follows the [cap-three terminal language](https://github.com/eliottcassidy2000/abstract-structures/blob/6f95f6559bbfa160f1652e3e065702cd3141b658/abstract-concepts/gilbreath-cap-three-even-sheet-terminal-language.md). It concerns the height at a negative slack, not the number of bad launches (a different statistic in the [cap-four through six work](https://github.com/eliottcassidy2000/math/blob/57a0f8107659284b97606c7dffbbf178df49d304/research/gilbreath-cap-four-five-six-sharp-bad-launch-slopes.md)).

Let the old driver word be hole-free: each a_i is at most 1 plus the sum of the drivers to its right. Suppose a_i<=C, and the new fold b_(i+1)=|b_i-a_i| ends at c in {0,1}. If B=b_i has negative new slack, then for C>=2

    B <= U(C,c) = 2C + floor((2C-3-c)/3).

Equality occurs for every C>=6 on both sheets, and for C=4,5 on the zero sheet. The small exceptions have maxima (c=0,c=1): C=2 gives (3, none); C=3 gives (6,5); C=4 gives (9,8); C=5 gives (12,11). In particular, the danger starts no higher than about (8/3)C even though a launch can initially have size proportional to the entire old word.

Proof. At any nonterminal height u let W be the sum of the later heights. Write v for the immediate next height. The old driver at u is at least u-v. The sum of subsequent old drivers is at most 2W-v-c, by bounding each by the sum of its two adjacent heights. Apply old hole-freeness to get u <= 2W+1-c. Now if B>2C put B=2C+h with h>=1. The next two heights are at least C+h and h. At the second height the same inequality forces subsequent mass at least floor((h+c)/2); if it is already terminal then h=c=1 and B<=2C+1, which is not a defect because the final old driver would equal C>=2. Hence the total mass to the right of B is at least C+2h+floor((h+c)/2). Negative slack demands that this is <=B-2. Equivalently h+floor((h+c)/2)<=C-2, which is precisely the claimed ceiling. For B<=2C the ceiling is automatic.

Sharpness for C>=16. Take h=U-2C, begin at B=2C+h and first subtract C twice. If c=0 put r=floor(h/2), and continue from h through r copies of 1 to terminal 0, using old tail (h-1, 2 repeated r-1 times, 1). If c=1 put r=ceil(h/2), and continue from h through r-1 copies of 1, then 0, then terminal 1. The old tail is (h-1, 2 repeated r-2 times, 1, 1). The tails have masses h+2r-2 and h+2r-3, respectively. Both are at least C-1: check C=16,17,18 and increasing C by 3 increases each mass by 4. This certifies the two prepended C drivers. The first tail driver is also hole-free (its right mass is 2r-1 or 2r-2, respectively), as are the others. All drivers are at most C. The new suffix attains the lower mass in the proof and hence is a genuine defect.

For the remaining caps the following complete finite verification needs no word-length limit. Read backward from the terminal and store (height b, total new suffix mass S, old suffix mass T clipped at C-1). Prepend any allowed driver a<=min(C,T+1), and recover the only possible new preceding heights a+b and a-b>=0. Mark a defect at height u when S<=u-2. A state with new suffix mass >U-2 cannot produce any later defect and can be dropped.

```python
def maximum(C,c):
    U=2*C+(2*C-3-c)//3
    Q=[(c,c,0)]
    seen=set(Q)
    hi=None
    for b,S,T in Q:
        for a in range(min(C,T+1)+1):
            for u in {a+b,a-b}:
                if u<0: continue
                if S<=u-2:
                    assert u<=U
                    hi=max(hi or 0,u)
                nxt=(u,S+u,min(C-1,T+a))
                if nxt[1]<=U-2 and nxt not in seen:
                    seen.add(nxt)
                    Q.append(nxt)
    return hi

assert [(maximum(C,0),maximum(C,1)) for C in range(2,6)] == [
    (3,None),(6,5),(9,8),(12,11)]
assert all(maximum(C,c)==2*C+(2*C-3-c)//3
           for C in range(6,16) for c in range(2))
```

Archive inputs:
- [April tournament H-landscape](https://github.com/eliottcassidy2000/math/blob/60df94cd4130c6106a2b8072ff4113ece75669da/00-navigation/SESSION-LOG.md): a ceiling on a marked local obstruction is distinct from a global ascent theorem. Here the location of a new hole does not certify all later launches.
- [July reciprocal-monic small roots](https://github.com/eliottcassidy2000/math/blob/a72805b45b8d35efd93136fba238c8b384e87691/05-knowledge/hypotheses/INDEX.md): reverse the local problem with a specified terminal object; ours is an exact integer reachability update, not Hensel lifting.
- [November physical tournament slot lattice](https://github.com/eliottcassidy2000/math/blob/3de9f4cb9a16356cf9a5d5eb1ebbe9a2619735e0/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/PHYSICAL_LATTICE.md): a bound for an abstract state is not a realizability statement. We build explicit bounded integer witnesses at the ceiling, without asserting they're consecutive-prime edges.

The [shared-source Smith defect comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7a8d4b6ad138a7ffb11263899479a59ae9fbf0f3/research/heraclitus-source-block-defect-diagonal-matching-smith-spectrum.md) prompted a related calibration: use the same suffix for the height and mass bounds rather than optimize them independently. This is a methodological parallel, not a Frobenius gluing or a theorem about primes.
