# One-defect modules resolve a fair carry coincidence

Start from [Gauss's shared-edge carry observer](https://github.com/eliottcassidy2000/math/commit/4a4510893fe16ee13612658ee5dceda5492802c6) and [the six-vertex 29/31 Hamilton-path pair](https://github.com/eliottcassidy2000/abstract-structures/blob/563283c35698a4f6c29db836863c979d88bf0d8b/abstract-concepts/tournament-outcut-carry-prime-tournament-blindness.md). That pair agrees even on arbitrarily many independent fair vertex masks on the same *fair* edge panel. Here the vertex masks stay fair; only the common mean t of the private edge signs changes.

For tournament T write D_T(t)=Σ_(S,U⊆V) t^|δ⁺(S)△δ⁺(U)|, where the sum counts ordered pairs. The two-view signed mean is D_T(t)/4^n. Its constant counts exact cut collisions. Its linear term has a local description.

Call a subset W of size at least two *one-defect* if exactly one outside vertex sees W nonuniformly, and that vertex has exactly one arc in its minority direction. Let a_k count these k-sets and m₂ count two-element modules. Then

    [t]D_T(t) = 2[n(n−1) + 2a₂ + Σ_(k≥3) a_k + m₂].

For nested masks S⊂U let W=U\S. For each outside vertex, exactly one of its incoming/outgoing counts to W contributes to the symmetric difference, depending on whether it belongs to S. If |W|=1, choose exactly one of the n−1 outside vertices to take the wrong side; the contribution is n(n−1) unordered mask pairs. For |W|≥2, every uniform outside vertex must take the zero-cost side, and there must be exactly one nonuniform vertex with minority size one. This costs one in two ways when |W|=2 (its counts are 1,1), and in one way otherwise.

For incomparable masks the product |S\U|·|U\S| is a lower bound on the distance because each arc between the two difference sets changes membership in exactly one cut. Thus distance one requires swapping singletons x and y. Every common inside vertex must be beaten by both, and every common outside vertex must beat both, or another arc changes. So {x,y} is a module; conversely each such module supplies exactly one unordered incomparable pair. The other arcs do not change. Doubling each count gives the formula.

## The 29/31 pair separates at every strictly biased common setting

For outgoing-neighbor row masks A=(52,17,2,7,12,30), B=(42,16,3,6,13,30), the one-defect set counts by sizes 2,3,4,5 are A:(2,0,0,2), B:(2,1,1,2). Both are prime, so m₂=0. Their linear coefficients are respectively 72 and 76.

Enumerating the 64 cuts of each board gives distance histograms (entries d=0,…,11):

    A: 78,72,250,376,476,636,648,616,534,316,94,0
    B: 78,76,244,374,492,612,636,660,534,288,96,6

The exact difference factors as

    D_B(t)−D_A(t) = t(1−t)^4(4+10t+14t²+28t³+40t⁴+26t⁵+6t⁶).

Thus every common edge-sign mean 0<t<1, however small, distinguishes the boards with only two views, no marked vertices or chosen mask sizes. It does not say that this read determines the Hamilton-path count in general. Replay: encode the outgoing cut for each mask as a 15-bit arc signature; XOR and popcount every ordered pair of signatures. Independently for each W list every outside vertex splitting its incident directions and check that just one does so with minority one.
