# A six-gap first-zero collision at every modulus, conditional only on prime tuples

This extends the [mod-8 and mod-12 actual-prime collisions](https://github.com/eliottcassidy2000/math/blob/5dfdeb02cd1acda4cf42b22d13eb54527762200c/research/gilbreath-prime-half-gap-edit-full-residue-collision.md). It gives unconditional consecutive-prime witnesses at mod 21 and mod 23, and an exact parametric family whose prime realization at every modulus follows from the prime 14-tuple conjecture. It is not a statement about the boundary from prime 2 or about the Hardy–Littlewood triangle deficit bound.

Let q be a positive integer. Set A=(3,4,2,3,3,4+q) and B=(3,4+q,2,3,3,4). Repeated unsigned adjacent differences give:

```
depth    A                         B
0        3 4 2 3 3 4+q            3 4+q 2 3 3 4
1        1 2 1 0 1+q              1+q 2+q 1 0 1
2        1 1 1 1+q                1 1+q 1 1
3        0 0 q                    q q 0
4        0 q                      0 q
5        q                        q
```

All corresponding entries agree modulo q; q is the gcd of their differences since the early edited gap differs by exactly q. They have the same multiset, prime span 38+2q, and *exactly the same final two rows*, but first left-zero depths 3 and 4. Thus for a given modulus m they give a collision whenever m divides q. Neither a final-row improvement nor any additional unsigned modular read dividing q can distinguish them. An actual depth-3 first-hit bit distinguishes the pair.

## Unconditional actual-prime cases

At q=23, the two seven-prime lists are:

```
2284673, 2284679, 2284687, 2284691, 2284697, 2284703, 2284757
12087007, 12087013, 12087067, 12087071, 12087077, 12087083, 12087091
```

At q=21 they start at 172853 and 1338581, respectively. The following independent trial-division replay checks that all listed primes occur and none is skipped:

```python
from math import isqrt
def prime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n)+1))
for q, p, r in [(21,172853,1338581),(23,2284673,12087007)]:
    for start,g in [(p,[3,4,2,3,3,4+q]),(r,[3,4+q,2,3,3,4])]:
        a=[start]
        for d in g: a.append(a[-1]+2*d)
        assert a == [n for n in range(a[0],a[-1]+1) if prime(n)]
```

## One conditional 14-consecutive-prime block for each modulus

Given m choose q>0 divisible by both m and 30030. The cumulative doubled gaps define offset sets A' and B'. Put the B' block at shift D>38+2q, where 30030 divides D. The union of A' and D+B' has 14 distinct entries. Modulo every prime up to 13 both blocks reduce to the offsets {0,6,14,18,24,30,38}. They miss a class at 2,3,5,7 by inspection (respectively 1,1,2,1), and at 11,13 by cardinality. Larger primes cannot be covered by 14 sites. The union is admissible.

For each unlisted integer offset h between first and last, assign a distinct prime r_h larger than the entire span. Require x≡−h mod r_h. This makes the intervening sites composite for all large x while none of the 14 desired linear forms is obstructed at r_h. By CRT write x=x₀+Mn for the product M of these primes. The 14 linear forms in n are still admissible: at r_h none vanishes, and away from M multiplication by M permutes classes. The [prime tuple conjecture for admissible forms](https://arxiv.org/abs/1311.7003) therefore gives infinitely many simultaneous prime realizations. This uses only its infinitude assertion for this family, not a uniform asymptotic. It exhibits a limitation of fixed-modulus first-hit observations, not a failure of Gilbreath.

## Three archive transfers

- [Signed runner folds](https://github.com/eliottcassidy2000/math/blob/bfc94d55b38064ceba06bba171cc7f19cd6a949c/07-reflections/signed-lrc-fold-collisions-and-the-order-3-silent-flip-s703.md): unfolded versus folded reads motivated comparing *both* first hit and exact terminal rows. Here the Boolean disagreement is certified at a single marked depth, whereas the runner result concerns folded pair clocks.
- [Frieze marked returns](https://github.com/eliottcassidy2000/math/blob/bfc94d55b38064ceba06bba171cc7f19cd6a949c/research/frieze-tournament-simplex-marked-return-multiplicity.md): use an explicitly marked interface, as in the shared-pivot test. The first three left-column layers agree mod q but the first-hit test requires the integral mark at layer 3; the two tapes already share a common exact terminal state.
- [Dyadic Ferrers contacts](https://github.com/eliottcassidy2000/math/blob/bfc94d55b38064ceba06bba171cc7f19cd6a949c/research/heraclitus_mondrian_ferrers_dyadic_threshold_contact_gap.md): separate the contact predicate from a coarse read. Zero at depth 3 is a contact; leftover residues and even exact terminal rows do not measure it.
