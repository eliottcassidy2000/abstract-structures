# The cutoff and count shortfalls first separate at span 16

[The cap-seven census](https://github.com/eliottcassidy2000/math/blob/6c41959d7034bc4866cb5c302afe999c58206029/research/nemenyi-gilbreath-cap-seven-all-47-one-erasure-exact-optima.md) found the same shortfall from independent capacities for minimizing the largest guard prime and for minimizing the number of guards, on all 47 long words. That equality is not a general property of admissible prime windows, even ones with an actual consecutive-prime witness.

Take marked even offsets **0,4,6,10,12,16** and holes **2,8,14**, realized by the consecutive primes 97,101,103,107,109,113. In the twofold-coverage CRT problem (one erased odd-prime report), the entire small-prime head is:

| Prime | Usable maximal residue | Holes |
|--:|--:|:--|
| 3 | 2 | 2,8,14 |
| 5 | 3 | 8 |
| 7 | 1 | 8 |

An offset residue r is guarded by choosing start residue −r. Both 5 and 7 spend their unit on the same hole already covered by 3. The independent cutoff capacity is 5, but the best capped coverage is **4**, so the cutoff shortfall is **one**. The ideal count saving is `(3−1)+(1−1)+(1−1)=2`, and 3 alone already saves two, so the count shortfall is **zero**. In absolute terms, the least cutoff is 13 and the least bank size is four. One such bank guards via 3 at all three holes, 5 at +8, 11 at +2, and 13 at +14. This uses a freely chosen start phase. It is not the twofold factorization certificate of the witness at 97, and its half-gap word does not have a positive third-difference run.

## Minimality and uniqueness

Take any admissible set of at least three even marks including the endpoints 0 and H. For H≤12 at most two odd primes lie at or below H/2, so selecting each prime's largest safe class never exceeds load two. Both shortfalls are zero.

At H=14, the only collision of two even offsets modulo 7 is the endpoint pair {0,14}, both marked. Thus every hole is a separate safe one-hole class at 7. There are at least two holes because admissibility modulo 3 requires deleting a full residue of the even grid. Any fixed choices of maximum classes at 3 and 5 overlap at at most one offset: two distinct even offsets in both classes would differ by a positive multiple of 30. Pick a 7-hole outside that overlap. This attains all maxima at load two.

At H=16 the only two even-offset collisions modulo 7 are {0,14} and {2,16}; only the holes +2 and +14 can be unavailable to 7. Admissibility modulo 3 forces the whole class {2,8,14} to be holes, since the other two residue classes contain marked endpoints. If there is any further hole, 7 has at least two choices and can again avoid the overlap of 3 and 5. With exactly the three forced holes there is only the board above. Thus span 16 is the first separation, with a unique marked shape.

## General inequality

Let C be the sum of individual nonzero head capacities and n the number of those primes. For a phase using a subset J of the head primes, let f(J) count useful hole incidences capped at the required multiplicity. The optimized cutoff head credit is F=max f(J); the optimized count saving is G=max(f(J)−|J|). Then G≥F−n, since a solution realizing F uses at most n primes. Hence the two shortfalls always satisfy
```
0 ≤ (C−n)−G ≤ C−F.
```
The first bound is the independent count-capacity bound; the second says the cutoff shortfall can exceed the count shortfall, but not conversely. A small-prime singleton that competes with another singleton can consume cutoff capacity without affecting the count objective. The six-prime board above realizes strictness with just three holes.
