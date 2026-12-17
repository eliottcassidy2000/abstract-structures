# The first integer carry between two Pascal lanes is an exact tent

The [moving-seam decoder](https://github.com/eliottcassidy2000/math/blob/main/research/weil-gilbreath-reserve-fixed-untransformed-tail-weight.md) splits a binary two-step inverse into even and odd lanes. There is an exact integer extension for two successive zero-driven cumulative absolute-difference folds, but the lanes are coupled. The missing carry is the distance to the nearer end of one named interval.

Let x_i be a nonnegative integer tape. Let f_i=|f_(i−1)−x_i| and g_i=|g_(i−1)−f_i| for the two passes with zero initial states f_(-1)=g_(-1)=0. For each i≥1 put a=g_(i−2), c=x_i, and t=f_(i−1). Then

    g_i = |a−c| − 2 max(0,min(t−min(a,c),max(a,c)−t)).

Indeed g_(i−1)=|t−a| and f_i=|t−c|, so g_i=||t−a|−|t−c||. If t lies outside the open interval between a and c, both distances have the same sign branch and subtract to |a−c|. Inside, they subtract to |2t−a−c|. Subtracting this value from |a−c| gives the displayed twice-distance correction.

In particular the parity lanes are always exact, since the correction is even. Modulo four, an additional bit is **precisely the parity of this distance** when the interval is crossed. It is not a bit of the even lane alone. To replay the full integer map, carry the single first-pass boundary value f_(i−1) alongside the two staggered second-pass states: the formula computes g_i, and f_i=|f_(i−1)−x_i| supplies the next carry. No past interior needs to be retained in this two-pass model. Computing a carry residue without a bound or comparison certificate generally does not suffice to tell whether the interval was crossed.

## Short witnesses

The tapes (2,0,0) and (2,1,0) agree on their even source lane. Their second passes are (2,0,2) and (2,1,0), respectively. At the last step the interval is (0,2), and the intermediate t is respectively 2 and 1. The first integer carry thus changes the even lane by two.

Even the full input parity tape need not determine the mod-four result: (3,0,0) and (3,2,0) have identical parities and the same even source lane, but the second passes end at 3 and 1. To see the arithmetic in general, (a,b,0) with 0≤b≤a gives third output |a−2b|. In that example the intermediate t values are 3 and 1. They share parity but land on different sides of the midpoint 1.5, changing the parity of the nearer-end distance. Even a full mod-four tape can fail: (5,0,0) and (5,4,0) agree modulo four but their second passes end at 5 and 3. This explicitly separates comparison information from a modular carry code.

When the original tape and the two boundary states are binary, the open interval cannot contain an integer and the two lanes decouple, recovering the ordinary Pascal identity. The formula is for literal integer folds with specified boundary states; it is not a forward cap on prime gaps.
