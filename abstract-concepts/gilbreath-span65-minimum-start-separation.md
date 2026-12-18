# The span-65 prime tapes have a sharp local separation of 150

Use half-offset tapes
```
A = (0,2,15,18,29,32,54,65)
B = (0,2,14,20,27,33,54,65).
```
These are the [least jointly wheel-admissible tied cubic-moment templates](https://github.com/eliottcassidy2000/abstract-structures/blob/0ba179908232e9306a0e0a45f38888f60a5b1b1f/abstract-concepts/gilbreath-cubic-moment-tied-joint-wheel-minimum-65.md). They now have actual consecutive realizations [in the displayed orientation](https://github.com/eliottcassidy2000/math/blob/e33f8d1becf71f6bf8416aa365b67ebc67c70393/research/heraclitus-gilbreath-actual-width-seven-cubic-moment-collision.md) and [in reflection](https://github.com/eliottcassidy2000/abstract-structures/blob/467eaf5c3009c87902387247f2f78c7d624521e2/abstract-concepts/gilbreath-actual-prime-cubic-moment-collision-span65.md). The proof below asks a different question: how close could the actual starts possibly be?

## The nearest locally possible starts

Let d be half of the start of B minus the start of A. Above the small primes, both tapes occupy all residues except 1 in half-offset units, separately modulo 3 and modulo 5. The two omitted residues must match at each prime after displacement, so 15 divides d.

For d of absolute value at most 65 the intervals intersect. A mark of A lying inside the B interval must be marked by B as well, or it would be an intervening prime. This excludes every overlap: in increasing order of d from −60 to 60 in steps of 15, witnesses from A are
```
0, 0, 0, 0, 15, 18, 54, 54, 65.
```
Each is inside the shifted B interval but missing from its mark set. Thus the minimum possible absolute start difference is at least 2·75=150. At d=±75 the windows have no overlap and their combined marks pass the prime wheels 2,3,5,7,11,13; there are only 16 marks, so larger primes cannot fill a wheel. This is a sharp **local** bound. As in the [span-150 separation argument](https://github.com/eliottcassidy2000/math/blob/8593dbc7bf4abbc1d96d219020652bdb835e6256/research/weil-gilbreath-span-150-joint-prime-wheel-and-density.md), separate CRT guards for all unmarked sites followed by Dickson's conjecture would realize this exact spacing. No consecutive realizations at this spacing are asserted unconditionally.

## The two orientations have unequal local densities

Write ν_p(d) for the number of residues occupied by A∪(B+d) at odd p. The ratio of the marked-prime singular series at d=−75 versus d=+75 is

```
∏ [p−ν_p(−75)]/[p−ν_p(+75)] = 50943587499/12334617776 ≈ 4.130131.
```

This is an exact finite rational product: at p=2 the factors agree, and for p>140 neither half-offset tuple has any new residue identifications. The unequal local primes are 7, 11, 13, 17, 19, 29, 37, 41, 43, 59, 89, 97, 107, 109 and 113. The ratio prices marked-site occupancy only, not the probability of avoiding all intervening primes.

## Targeted exact prime replay

For the four tapes A, B, reflection(A), reflection(B), a wheel skip with trial division on survivors independently recovers [Hardy's billion cutoff](https://github.com/eliottcassidy2000/math/blob/223b107273d51802993ad8888ceab8fd8f5e3161/research/hardy-gilbreath-shortest-prime-wheel-tapes-through-billion.md): 61,104,71,92 placements respectively with all marks prime, and only the reflected B placement at 38,952,037 has no intervening prime. The two published actual pairs were independently verified by trial division of their entire intervals.
