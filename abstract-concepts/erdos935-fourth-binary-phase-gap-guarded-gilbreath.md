# Fourth binary recurring phase gap and two-fold prime switches with guards

## The next recurring binary label disagreement is 212/257

Extend [the eight-state third-gap proof](https://github.com/eliottcassidy2000/abstract-structures/blob/7f4c071bce44dd5416d04812d7460684ba623732/abstract-concepts/erdos935-diamond-phase-third-gap.md) and [the all-radix third gap](https://github.com/eliottcassidy2000/math/blob/05e7922abb4a9ce9dc78411279fe787cbb2259e3/research/lagrange-erdos935-diamond-grid-phase-third-gap-any-base.md). The fourth positive value of the limsup of 2||2^n x|| is 212/257. This is a binary statement; no fourth gap in other radices is asserted.

The endpoint orbit, written as numerators mod 257, is
```
106,212,167,77,154,51,102,204,151,45,90,180,103,206,155,53.
```
Its largest centered magnitude is 106/257. To exclude any intervening smaller value, cut at the forward orbit of this endpoint, its reflection (already in the orbit), and zero. In units 1/514 the open survivor cells indexed 0 through 15 are
```
(0,90) (90,102) (102,106) (106,154) (154,180) (180,204)
(204,206) (206,212) (302,308) (308,310) (310,334)
(334,360) (360,408) (408,412) (412,424) (424,514)
```
The doubled endpoints map to endpoints, so an allowed edge means the doubled open cell covers the whole target cell, reducing mod 514:
```
0: 0,1,2,3,4     1: 5      2: 6,7       3: 8
4: 9,10,11       5: 12     6: 13         7: 14
8: 1             9: 2      10: 3         11: 4,5,6
12: 7            13: 8,9   14: 10        15: 11,12,13,14,15
```
The recurrent components are the two endpoint loops, the cycle (4,11), the cycle (2,6,13,9), and the cycle (1,5,12,7,14,10,3,8). Each component is a simple cycle, not a branching graph; an infinite allowed itinerary eventually follows one cycle. Two starting points with the same full itinerary coincide by expansion by 2 at every step within their labeled cells. The nontrivial cycles are realized by the thirds, fifths and the earlier seventeenths, respectively. Neither endpoint loop has an interior fixed point. Hitting a nonzero boundary point forces the new endpoint orbit; hitting zero is eventually zero. Thus all limsups strictly below 106/257 are the previous three positive values or zero. Multiply by two to get the label disagreement.

## A prime-gap swap can vanish after two folds even inside a larger tape

The [unbuffered two-fold construction](erdos935-inner-half-cell-gilbreath-two-fold-swap.md) can leak when extra gaps are attached. Let D denote the absolute adjacent-difference fold. Consider
```
(g, m, s-d, s+d, m, h) versus (g, m, s+d, s-d, m, h).
```
For positive gaps, d>0, and |m-s|=2d, their first folds differ exactly by swapping d with 3d at the two outer positions of the middle triple. The central entry is 2d. Hence the second folds agree, with an arbitrary identical tape on either side, **if and only if** |g-m|=|h-m|=2d. This follows from |c-d|=|c-3d| iff c=2d, applied to the two guards; all other second-fold cells ignore the swapped positions or compare them to 2d. Switches with disjoint interiors may share one guard gap and are still independently invisible after two folds.

For m=6,s=10,d=2,g=h=10 the actual consecutive-prime windows are
```
754057,754067,754073,754081,754093,754099,754109
4725631,4725641,4725647,4725659,4725667,4725673,4725683.
```
Trial division of every integer in each span certifies the lists. Their first folds are (4,2,4,6,4) and (4,6,4,2,4); their shared second fold is (2,2,2,2). This verifies both choices in actual prime windows, unlike the unrestricted combinatorial gluing.

**A prime obstruction to repeating this particular guarded pair.** Its common anchors are 0,10,16,36,42,52. A second identical block sharing the last guard starts 42 units later. The first anchor pattern occupies residues {0,1,2} mod 5, the second {2,3,4}. Thus some anchor is divisible by 5. If the first prime exceeds 5 it is impossible. Starts below 5 fail because the second anchor at start+10 is not prime if the start is 2, or because from start 3 a multiple of 5 among the anchors cannot equal 5 (there is no offset 2). Starting at 5 gives the composite second anchor 15. So two copies do not coexist in an actual consecutive-prime window. This does not forbid mixing different guards or scaling them, and it says nothing about the prime-2 wall.

## Historical comparisons

- [Eight Gilbreath fronts and period doubling](https://github.com/eliottcassidy2000/math/blob/36eae186900685d75c1b21c78b041ee1a1fa74f0/research/gilbreath-many-moving-fronts-dyadic-periods.md): its period-16 front is a finite exact fixture, like the new boundary orbit; the proof mechanism differs (nonexpansive return versus expanding itinerary).
- [Authenticated binary source fibres](https://github.com/eliottcassidy2000/math/blob/36eae186900685d75c1b21c78b041ee1a1fa74f0/05-knowledge/results/sixslot570_20261024/FIBRES.md): conservation of the whole named charge is stronger than matching aggregate margins; matching the two guard charges is likewise stronger than matching the isolated apex.
- [Icosahedral Kakeya needles](https://github.com/eliottcassidy2000/math/blob/36eae186900685d75c1b21c78b041ee1a1fa74f0/01-canon/theorems/THM-870-kakeya-numbers-icosahedral.md): the six 5-fold axes already force its covering price. The residue-5 calculation here is a different, exact coverage obstruction, and no group equivalence is claimed.
