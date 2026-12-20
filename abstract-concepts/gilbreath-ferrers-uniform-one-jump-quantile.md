# A single moving ternary cut gives a uniform next-order Ferrers formula

[Euler's jump-layer calculation](https://github.com/eliottcassidy2000/math/blob/3fe3525cfa7b377a67e633103be3e1ed82ea0be0/research/euler-ferrers-quantile-next-order-jump-layer.md) takes limits at fixed phases or near one fixed jump. The same correction has a uniform formula over **all** phases: retain a ternary prefix just coarse enough that the active integration strip crosses at most one of its cuts. Unlike selecting a jump in advance, this also handles jumps whose denominators grow with the scale.

Write s=3^(-n)v with 1/3<=v<1, δ=(3/8)^n and β=log_3(8). Let R be Euler's excess after the quadratic and J(s)/6 terms, and a=1/[2(1+s)]. Use the right-continuous extension Q*(u)=8Q(u/3) on [0,3); it agrees a.e. with Q below 1 and includes the jump at 1. Set q=Q*/8. For all large n, uniformly in v,

    8^(2n) R = 4 integral_0^1 [q(v+3δw)-aw]_+ dw.

Indeed Euler's original linear bound first forces y=O(s), then the power bound Q(t)=O(t^β) forces y=O(s^β), uniformly. After w=8^n y the scaled argument lies near [1/3,1], and the height q is at most (2/9)/1=2/9 there from Q*<=8(2/9). Since a→1/2, nothing remains beyond w=1. Conversely all w≤1 are within the original integration range for large n. The scale identity follows by applying Q(u/3)=Q(u)/8 n−1 times.

Choose m with 3δ < 3^(-m) <= 9δ. Replace Q(u/3) by the first m+1 digits of its base-8 expansion obtained from ternary u/3: explicitly, if u/3 has ternary digits d_i in {0,1,2}, then Q(u/3)=(7/9) sum_i d_i 8^(-i). The resulting q_m has mesh 3^(-m) in u. Its discarded tail lies in [0,(2/9)8^(-(m+1))]. The interval [v,v+3δ] crosses at most one mesh cut. Call the prefix values q_- and q_+ with the cut at w=b, 0<=b<=1. If there is no cut, use q_+=q_-. Then

    A = (2/a) [q_-^2 - (q_- - ab)_+^2 + (q_+ - ab)_+^2],
    0 <= 8^(2n) R - A <= (8/9)8^(-(m+1)) = O(δ^β).

The expression is the elementary integral for the two constant prefix heights, since both are below a. The one-sided error follows because positive part is monotone and 1-Lipschitz. The selected cut may vary with v and n. Refining by h additional ternary digits retains the same one-sided certificate, improves its width by 8^(-h), and requires only O(3^h) cut positions independent of n. Keeping a exact matters: replacing it by 1/2 before applying the error bound introduces a larger O(3^(-n)) scaled error in general.

This is an all-phase quantitative statement about the synthetic Ferrers transport model, not a result about the prime-2 wall.
