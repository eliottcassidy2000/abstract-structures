# The cap-six odd wall needs two informative taps

This extends the [cap-four first forced reset](https://github.com/eliottcassidy2000/math/blob/449d1f2769dfd4410faec4918ea37ab25f6ea51a/research/gilbreath-cap-four-maximal-colour-and-odd-wall-reset.md) and uses the [cap-three first-turn kernel](https://github.com/eliottcassidy2000/math/blob/da1746111fdf65659b9ef683b8d210bde0ade93e/research/gilbreath-cap-three-first-turn-pascal-kernel.md). Here reset means all allowed initial wall heights have merged, not that a particular one has happened to return to 1.

Write the top tape as (W,2u_0,2u_1,...) with W in {1,3,5}, u in {0,1,2,3}, and evolve by adjacent absolute differences. Let g_i be the edge value at depth i of **the tape u alone**. Its true contribution to the odd wall is the sibling at height 2g_i. Encode an odd wall value as 2w+1; the update for w is

    g       0          1          2          3
    f_g     identity   (0,0,1)    (1,0,0)    (2,1,0),

where the triple is the image of (0,1,2). More generally f_g(w)=w−g for w≥g and g−w−1 for w<g.

## Exact first hit

The first tap in {1,2} sends the full three-element bank to {0,1} in w coordinates, or {1,3} on the wall. Once this happens no g=3 can ever appear on the tape-u edge again. Indeed that tap proves the nested top prefix contains an intermediate 1 or 2: the entire pure {0,3} cone would stay pure. The [maximal-color lemma](https://github.com/eliottcassidy2000/math/blob/449d1f2769dfd4410faec4918ea37ab25f6ea51a/research/gilbreath-cap-four-maximal-colour-and-odd-wall-reset.md) then forbids cap color 3 in all later nested prefixes. Thus on the reduced bank g=0 copies, g=2 flips, and g=1 erases to 0.

Consequently the first forced merger is *the first g=1 strictly after the first tap in {1,2}*. In physical units, first see a 2 or a 4, then see a later 2. At that instant the wall is exactly 1. Thereafter the exact wall on the already merged route is 1 plus twice the parity of the height-four siblings since the last height-two sibling. It is different to see a wall value 1 on one particular route: that route could already have hit 1 while the two states were still running separately.

If every u_i is strictly positive, a first forced merger is **permanent at height 1**. The first row of the u-only array has cap two, since its inputs are in {1,2,3}. At merger there has been a g=1 at some depth i≥1; the corresponding nested prefix in that first row must contain a 1, since a pure {0,2} cone could not produce an odd value. From then on its cap-two maximal color cannot reach the edge. Hence all later g belong to {0,1} and the wall stays at 1. If zeros are allowed, the statement fails at the smallest possible width: u=(2,3,0) yields taps (2,1,2), so the odd wall merges to 1 and then moves to 3. Three taps are necessary for reducing size, merging, and then moving.

The positive-tail permanence is not a uniform reset deadline. For the even tail (2,6,6,6,...) the scaled taps are (1,2,2,2,...): two possible wall states flip forever. Truncate the string of 6s and put a 4 last; on that last tap the 4-originated difference travels to the left edge and gives g=1. This prescribes arbitrarily late first forced resets even though the first 2 is at the first input. Explicitly, the u-only row one is (2,0,...,0,1) when the last 4 is preceded by at least one 6. This is a synthetic obstruction to extending the cap-four deadline directly. It is not a consecutive-prime family.

## General even cap

For wall options indexed by the interval [l,h] in w coordinates, any tap has an interval image. For g≤l translate to [l−g,h−g]; for g>h reflect to [g−h−1,g−l−1]. For l<g≤h, the image is [0,max(g−l−1,h−g)], strictly shorter. Thus the complete information about all possible wall states is two endpoints, and the interval can strictly shrink at most C−1 times at physical cap 2C. This counts compressions, not elapsed depth. The cap-six improvement comes from using the *realizable* tap constraint, not from arbitrary words in the four symbols.

Verified first forced merger against every one of 4^8 finite cap-six even-tail inputs, at all eight depths (524288 wall comparisons). This regime begins with an odd boundary followed by an even tail. Neither the height-six cap nor a suitable even tail is asserted on the actual prime array; using a local verified collar to find these hypotheses remains separate.
