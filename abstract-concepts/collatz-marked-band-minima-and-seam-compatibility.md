# A fixed Collatz band itinerary has one componentwise minimum gap vector, but minima do not glue

This extends the [marked-band compiler](https://github.com/eliottcassidy2000/math/blob/07ee0f9dd0d2168a3dcc6de84f00ad740ada97e8/research/collatz-marked-multiband-mechanical-halving-compiler.md) and the [named-endpoint suffix charge](./collatz-gap-chain-in-band-suffix-charge.md). There are two distinct questions: minimization inside one itinerary and compatibility across a seam.

## One word is simultaneous best for every band

Keep the compiler's notation: H_q is the number of halvings in the last q moves, b_i the named band of position i, and beta=log₂3. In its sufficiently-large-minimum regime a terminal phase theta gives

    H_q(theta)=b_(L−q)−b_L+ceil(q beta−theta).

Every H_q is nonincreasing in theta. Even if the positive-halving restriction discards entire intervals, among the remaining open intervals the last one simultaneously minimizes every H_q. Each primitive gap g_i=2·3^i·2^H_(L−i) is therefore minimized by this same word. Consequently no Pareto search is needed for one fixed named itinerary: one vector minimizes every nonnegative site-weighted or band-weighted sum. Take the last admissible interval and use the compiler's realization statement, subject to its sufficiently-large threshold; this is not a realization of adjacent sites in a whole cycle.

## Smallest actual backtracking seam

Consider the bands (0,1,1,0), split into (0,1,1) and (1,0). Their separate optimal words are (1,1) and (2). The concatenation (1,1,2) is impossible. The ascent to band 1 reaches at least 2m; a second one-halving step then reaches above 3m, so a following two-halving step lands above 9m/4, not in band 0. At two moves, the only possible band word returning to 0 while both sides of the split cross is (0,1,0); its two local minima do glue. Thus three moves is the first obstruction of this backtracking type.

For (0,1,1,0) the only actual words are (1,1,3) and (1,2,2). To see this, the ascent takes one halving, the second move has exponent 1 or 2, and return from band 1 has exponent 2 or 3 (when m≥3). With exponent 2 at the middle, its output is at most (18m+5)/8<8m/3−1/3 for m≥3, ruling out a three-halving return. The feasible minimum vector is (64,96,72,54) on (1,2,2); the other is (64,96,144,54). The concatenation of local optimal words would incorrectly charge (32,48,72,54). In particular the low-band charge rises 86→118 and the high-band charge rises 120→168. This is not a volatility or independence analogy: it is an exact failure to glue minimum words even after correctly normalizing the primitive terminal gap.

## Threshold for the minimum pair to exist

For (1,2,2) the lower starts compatible with both seeds prime to 3 are exactly x=43 mod 192, with upper start x+64. The affine iterates are x, (3x+1)/2, (9x+5)/8 and (27x+23)/32. Substituting both endpoints into the four marked bands gives just

    ceil((16m−5)/9) ≤ x ≤ 2m−65       (m≥3).

The first m with a solution is 342, at x=619 and x+64=683. Their images are (619,929,697,523) and (683,1025,769,577). The last failure is m=1109, and every m≥1110 admits the pair. For m≥1150 the integer interval contains at least 192 consecutive integers, so only m=3 through 1149 need checking:

```python
def witness(m):
    lo = (16*m+3)//9
    hi = 2*m-65
    x = lo+(43-lo)%192
    return x if x<=hi else None
assert next((m,witness(m)) for m in range(3,1150) if witness(m) is not None)==(342,619)
assert max(m for m in range(3,1150) if witness(m) is None)==1109
```

The explicit residue is stronger than a count of allowed words. The next step is to store a shared terminal-phase interval beside each multiband budget, rather than passing independently minimized weights across a seam. The [Gilbreath marked lift](./gilbreath-odd-smaller-rule90-forced-second-bit.md) makes the same distinction between a residue-correct local read and an integer-height certificate at the first crossing; it does not identify the two dynamical systems.
