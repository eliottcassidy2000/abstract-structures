# At height five, a second Gilbreath boundary fiber meets the mod-three wheel

**Status:** exact count for one family and an all-width mod-three obstruction; not a global extremum and not a prime-realization result.

Start with the [cap-four observer card](https://github.com/eliottcassidy2000/abstract-structures/blob/f0b26a3be3cff32715f4a2d3a2f427de9ade96e1/abstract-concepts/gilbreath-two-boundary-exact-small-height-fibers.md), [Ramanujan’s global cap-four theorem](https://github.com/eliottcassidy2000/math/blob/91406342d9c4cf27837d5caabf2f0147dd1fb5c6/research/ramanujan-gilbreath-cap-four-exact-largest-boundary-fiber.md), and the [raw prime-gap wheel](https://github.com/eliottcassidy2000/math/blob/1825367966e3a21b8a658934d7d5b22f6d049ea6/research/littlewood-gilbreath-raw-small-gap-sharp-wheel-runs.md). The [six-vertex polygonal observation](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/kepler_lrc_20261020_polygon_reformulation_polygonal_order.md) is a neighboring carrier idea: work with a small marked transition graph rather than treat each larger board separately. It is not used in the proof.

## The exact fiber

Let D take consecutive absolute differences. At width k ≥ 4 and cap five, prescribe endpoints (2,2) if k is odd and (3,2) if k is even. The boundary entries of D are both 2, those of every subsequent row of length ≥2 are both 1, and the apex is zero. Write n=k−2. Then the fiber size has the all-width asymptotic
```
N_k = ((19/39)^2 + o(1)) 3^n.
```
In particular its fraction is not 1/4. Its counts at widths 6,…,12 are 24,66,189,549,1615,4781,14224. It beats the largest cap-four fiber at widths 6–8, but the cap-four record re-overtakes at width 9 (551 > 549) and is asymptotically larger. This does not identify the global cap-five maximizers beyond width eight.

Modulo two, the Pascal edge invertibly fixes the row parity. Equivalently, the parity of each of the two boundaries in this particular record forces the two end differences of D to be even and its interior entries to be odd. Consequently the n interior positions of the original row alternate parity; the first and last match the parity of their prescribed endpoint. Each interior position has three equally available heights.

The ends of D must be 2. The interior of D is a word w on {1,3,5}. The next outer edges equal 1 exactly when the first and last letters of w are 1 or 3. The remaining even interior in the next row is 2a, where a is the height word of first differences on (w−1)/2. By the cap-four lemma, both outer edges stay 1 iff the first and last nonzero letters of a are 1, or a is zero. In the word w this says: its first and last changes, if any, cannot be 1↔5. This is a finite transfer with state (last raw height, last edge color, previous distinct edge color, first color if no change yet). Initial raw heights are L±2, and the terminal raw height must be at distance 2 from R.

Why the fraction is 19²/39²: sample each interior height independently and uniformly within its parity. At a left endpoint 2 the next height is in {0,4} with each choice of probability 1/3; the other choice fails. If the first interior edge has color 3, it passes forever; color 5 fails; for color 1 continue until the first changed color. The chance g(x) of first seeing 3 rather than 5 from current height x during that color-1 run is determined by
```
3 g(x) = 1 + sum_{|y−x|=1, 0≤y≤5} g(y).
g = (8,11,12,12,11,8)/13.
```
There is exactly one available opposite-parity height at distance 3 from each x, and the rest of the non-1 choices are at distance 5. For first height 0 the continuation probability is (1+g(1))/3; for first height 4 it is (1+g(3)+g(5))/3. Thus the one-edge probability is (2+g(1)+g(3)+g(5))/9=19/39. Reflection x↦5−x gives the same probability for endpoint 3. The probability either side has not resolved after j color-1 steps is at most (2/3)^j; look at disjoint halves to get asymptotic independence (indeed exponentially small remainder).

## The real-prime wheel removes an exponential factor

Translate the entire strip by an arbitrary integer c, to model positive consecutive-prime half-gaps: translation does not affect any row after the first. Count underlying tapes that have at least one translate admissible modulo 3. The upper bound is 6·2^n, even before imposing the boundary record. For fixed c mod 3, each interior position’s three heights of prescribed parity visit all three residues. Counting modulo 3 in half-gap units (multiply actual prime residues by 2 inverse), fix the forbidden residue 0. There are at most two possible initial residues in {1,2}; after every interior step there are precisely two choices that land again in {1,2}. Endpoints can only cut down the count. Union bound over the three translations. This applies to every actual prime-gap tape once the primes exceed 3.

For odd k ≥ 9, the base 2 is sharp *for this wheel alone*. Take c=1, prefix (2,4,5,2), and the reversed suffix. Both ends pass permanently: the interior edge colors begin 1,3 on either end. The four prefix half-gap residues are (0,2,0,0), sending scaled initial residue 2 to 1 without hitting 0. The four reversed suffix residues take 2 to 1 as well. At the k−8 free interior steps choose either safe landing except that the last must land at residue 2. Alternating parity remains available and gives exactly 2^(k−9) distinct tapes. No conclusion is made about the other prime wheels or about consecutiveness.

The exact open obligation is no longer to reproduce a large cap-five boundary fiber. It is to use the true prime constraints *after differentiation*, or prove renewal of a binary-tail certificate on actual prime inputs. This wheel statement is about raw half-gaps and does not transfer unchanged after the first fold.
