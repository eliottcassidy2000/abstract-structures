# Sharp precision for a split packet against one repeated root

Compare [the geometric matching threshold for two moving packets](https://github.com/eliottcassidy2000/abstract-structures/blob/b5a6d1e3bbee2d8c9e90d46cf1ae550f99a49d77/abstract-concepts/witt-two-moving-packets-exact-root-matching-precision.md) and [the finite moment menu for first visible shift](https://github.com/eliottcassidy2000/abstract-structures/blob/474b2a68687442faa6f7ca7b0ec690b42d8014a5/abstract-concepts/witt-collision-prime-field-delay-staircase.md).

Let F be monic of degree s and split over F_p[[t]], and take reference (Z-c)^s with c in F_p[[t]]. Let D_p(s) be the sharp delay multiplier in the moment menu. For an integer h>=1, the least integer precision P such that coefficient agreement modulo t^P forces **all** the roots to agree with c modulo t^h is

    P = (h-1) D_p(s) + 1.

Indeed if any root fails to agree at order h, the least finite valuation v of the differences is between 0 and h-1. For v>=1, the moment menu bounds the first coefficient signal by v*D_p(s). If v=0, reduction modulo t already distinguishes the split multisets from the repeated root, by uniqueness of factorization. Thus the displayed P suffices. For h>=2, choose pure displacements at valuation h-1 from an extremizing finite-field packet. They have the longest possible delay, while at least one root still fails the requested congruence. For h=1, a single unit displacement proves sharpness.

This is a ground-field improvement when the geometric delay s cannot be reached. For example over F5 three roots have D_5(3)=2, so agreement mod t^9 forces matching mod t^5; agreement mod t^8 does not. Over an algebraically closed coefficient field the sharp budget in that example is 13, attained by using the third roots of unity. This uses equal-characteristic power-series coefficients and split competitors; no claim about mixed-characteristic cancellation or nontrivial collisions among different reference roots.
